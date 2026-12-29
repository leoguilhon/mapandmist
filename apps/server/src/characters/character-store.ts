import { Inject, Injectable } from '@nestjs/common';
import { addCoins, CharacterState, Sheet, splitCoins, withoutCoins, type Purse } from '@app/dnd5e';
import {
  Crop,
  heroOf,
  type CampaignRole,
  type Character,
  type CoinShare,
  type ErrorCode,
  type Hero,
  type PartyMember,
  type Portrait,
} from '@app/shared';
import type { Character as CharacterRow, Prisma } from '../generated/prisma/client.js';
import { DATABASE, type Database } from '../store/database.js';

export interface Viewer {
  readonly userId: string;
  readonly role: CampaignRole;
}

/** Players open their own characters; the game master opens all of them. */
export function mayOpen(
  { userId, role }: Viewer,
  { ownerId }: Pick<Character, 'ownerId'>,
): boolean {
  return role === 'gm' || ownerId === userId;
}

export function characterOf(row: CharacterRow): Character {
  return {
    id: row.id,
    name: row.name,
    ownerId: row.ownerId,
    offered: row.offered,
    sheet: Sheet.parse(row.sheet),
    state: CharacterState.parse(row.state),
    portrait: portraitOf(row),
  };
}

function portraitOf({ portraitId, faceId, faceCrop }: CharacterRow): Portrait | null {
  if (!portraitId || !faceId) return null;
  return { imageId: portraitId, faceId, crop: Crop.parse(faceCrop) };
}

/** What a change does to a character, or why it cannot be made. */
export type NextCharacter = (
  character: Character,
) => Partial<Omit<Character, 'id' | 'portrait'>> | ErrorCode;

/** What happened when a character got coins, or shared the ones they had. */
export interface Receipt {
  /** As they were before. */
  readonly character: Character;
  /** Everyone else who got some. */
  readonly sharers: readonly PartyMember[];
  /** Undefined when nobody else did. */
  readonly share?: CoinShare;
}

/** Reads characters for the live tables, and changes them one at a time. */
@Injectable()
export class CharacterStore {
  constructor(@Inject(DATABASE) private readonly db: Database) {}

  /** Every character this person may open, by name. */
  async list(campaignId: string, { userId, role }: Viewer): Promise<Character[]> {
    const rows = await this.db.character.findMany({
      where: { campaignId, ...(role === 'gm' ? {} : { ownerId: userId }) },
      orderBy: [{ name: 'asc' }, { id: 'asc' }],
    });
    return rows.map(characterOf);
  }

  async find(campaignId: string, id: string): Promise<Character | undefined> {
    return this.findIn(this.db, campaignId, id);
  }

  private async findIn(
    db: Prisma.TransactionClient,
    campaignId: string,
    id: string,
  ): Promise<Character | undefined> {
    const row = await db.character.findFirst({ where: { id, campaignId } });
    return row ? characterOf(row) : undefined;
  }

  /** The characters players may choose from, taken or not, which everyone knows about. */
  async heroes(campaignId: string): Promise<Hero[]> {
    const rows = await this.db.character.findMany({
      where: { campaignId, offered: true },
      orderBy: [{ createdAt: 'asc' }, { name: 'asc' }, { id: 'asc' }],
    });
    return rows.map((row) => heroOf(characterOf(row)));
  }

  /** The characters of the players, which everyone knows about. */
  async party(campaignId: string): Promise<PartyMember[]> {
    return this.db.character.findMany({
      where: { campaignId, ownerId: { not: null } },
      select: { id: true, name: true },
    });
  }

  /**
   * Reads and writes in one step, so two people changing the same character both
   * count. Returns the character as it was before, or why nothing changed; someone
   * who may not open it gets "not-found".
   */
  async change(
    campaignId: string,
    viewer: Viewer,
    id: string,
    next: NextCharacter,
  ): Promise<Character | ErrorCode> {
    return this.db.$transaction((db) => this.changeIn(db, campaignId, viewer, id, next));
  }

  /** The same, as a part of something larger that happens as a whole or not at all. */
  async changeIn(
    db: Prisma.TransactionClient,
    campaignId: string,
    viewer: Viewer,
    id: string,
    next: NextCharacter,
  ): Promise<Character | ErrorCode> {
    await db.$queryRaw`SELECT 1 FROM "Character" WHERE "id" = ${id}::uuid FOR UPDATE`;
    const row = await db.character.findFirst({ where: { id, campaignId } });
    if (!row || !mayOpen(viewer, row)) return 'not-found';
    const character = characterOf(row);
    const data = next(character);
    if (typeof data === 'string') return data;
    await db.character.update({ where: { id }, data });
    return character;
  }

  /**
   * Changes a character and another one who gets something from them. Players give to the
   * characters of players, whom they need not be able to open. Returns the one who gave.
   */
  async passIn(
    db: Prisma.TransactionClient,
    campaignId: string,
    viewer: Viewer,
    [id, receiverId]: readonly [string, string],
    next: (
      giver: Character,
      receiver: Character,
    ) => { readonly giver: CharacterState; readonly receiver: CharacterState } | ErrorCode,
  ): Promise<Character | ErrorCode> {
    // Both at once and in the same order, so two who give to each other never both wait.
    await db.$queryRaw`
      SELECT 1 FROM "Character" WHERE "id" = ANY(${[id, receiverId]}::uuid[])
      ORDER BY "id" FOR UPDATE`;
    const [giver, receiver] = await Promise.all([
      this.findIn(db, campaignId, id),
      this.findIn(db, campaignId, receiverId),
    ]);
    if (!giver || !receiver || id === receiverId || !mayOpen(viewer, giver)) return 'not-found';
    if (viewer.role !== 'gm' && receiver.ownerId === null) return 'not-found';
    const states = next(giver, receiver);
    if (typeof states === 'string') return states;
    await db.character.update({ where: { id }, data: { state: states.giver } });
    await db.character.update({ where: { id: receiverId }, data: { state: states.receiver } });
    return giver;
  }

  /** A character shares coins they have, and keeps their part. */
  async shareCoins(
    campaignId: string,
    viewer: Viewer,
    id: string,
    coins: Purse,
    among: readonly string[],
  ): Promise<Receipt | ErrorCode> {
    return this.db.$transaction((db) =>
      this.receiveIn(db, campaignId, viewer, id, coins, among, ({ state }) => {
        const rest = withoutCoins(state.coins, coins);
        return rest ? { ...state, coins: rest } : 'invalid-request';
      }),
    );
  }

  /**
   * Changes the state of a character who gets coins, and shares these with others. Players
   * share with the characters of players, whom they need not be able to open.
   */
  async receiveIn(
    db: Prisma.TransactionClient,
    campaignId: string,
    viewer: Viewer,
    id: string,
    coins: Purse,
    among: readonly string[],
    next: (character: Character) => CharacterState | ErrorCode,
  ): Promise<Receipt | ErrorCode> {
    const others = [...new Set(among)].filter((other) => other !== id);
    // All at once and in the same order, so two who share with each other never both wait.
    await db.$queryRaw`
      SELECT 1 FROM "Character" WHERE "id" = ANY(${[id, ...others]}::uuid[])
      ORDER BY "id" FOR UPDATE`;
    const sharers = await db.character.findMany({
      where: {
        ...{ campaignId, id: { in: others } },
        ...(viewer.role !== 'gm' && { ownerId: { not: null } }),
      },
      orderBy: [{ name: 'asc' }, { id: 'asc' }],
    });
    if (sharers.length !== others.length) return 'not-found';
    const { each, left } = splitCoins(coins, sharers.length + 1);
    // Whether this one can is known before anything changes for the others.
    const character = await this.changeIn(db, campaignId, viewer, id, (current) => {
      const state = next(current);
      if (typeof state === 'string') return state;
      return { state: { ...state, coins: addCoins(state.coins, addCoins(each, left)) } };
    });
    if (typeof character === 'string') return character;
    for (const sharer of sharers) {
      const state = CharacterState.parse(sharer.state);
      await db.character.update({
        where: { id: sharer.id },
        data: { state: { ...state, coins: addCoins(state.coins, each) } },
      });
    }
    const names = [character, ...sharers].map(({ name }) => name);
    return {
      ...{ character, sharers },
      ...(sharers.length > 0 && { share: { among: names, each, left } }),
    };
  }
}

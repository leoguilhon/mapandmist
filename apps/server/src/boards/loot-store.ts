import { randomUUID } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import {
  addCoins,
  changeState,
  DEFAULT_LANGUAGE,
  emptyPurse,
  hasCoins,
  withoutItem,
  type CharacterState,
  type Item,
  type ItemStack,
  type Language,
  type Purse,
} from '@app/dnd5e';
import { SRD_CATALOG } from '@app/dnd5e/compendium';
import type { Character, DropMessage, ErrorCode } from '@app/shared';
import { CharacterStore, type Receipt, type Viewer } from '../characters/character-store.js';
import { Prisma } from '../generated/prisma/client.js';
import { ImagesService } from '../images/images.service.js';
import { PictureStore } from '../pictures/picture-store.js';
import { DATABASE, type Database } from '../store/database.js';
import { tokenOf } from './board-store.js';
import { itemColumns, stackName } from './token-columns.js';

/** What someone takes from the map at once. */
export interface Loot {
  /** The tokens that go away, with the coins that lie with them. */
  readonly tokenIds: readonly string[];
  /** The token that stays and only loses its coins. */
  readonly purseId?: string;
}

/** Where something someone drops lands. */
export interface Landing {
  readonly sceneId: string;
  readonly x: number;
  readonly y: number;
  /** What it goes into. */
  readonly insideId: string | null;
  readonly hidden: boolean;
}

/** Whose something was that they let go of, and what it is called. */
export interface Handover {
  readonly speaker: string;
  readonly name: string;
}

/** Moves what lies on the map to whoever takes it, and back to the map what they drop. */
@Injectable()
export class LootStore {
  constructor(
    @Inject(DATABASE) private readonly db: Database,
    @Inject(CharacterStore) private readonly characters: CharacterStore,
    @Inject(ImagesService) private readonly images: ImagesService,
    @Inject(PictureStore) private readonly pictures: PictureStore,
  ) {}

  /**
   * The items leave the map and are on the sheet, and their coins in the purses of all who
   * share them, or nothing changes, so two people who reach for something do not both get
   * it. Returns who got what, or why it stayed there.
   */
  async take(
    campaignId: string,
    viewer: Viewer,
    { tokenIds, purseId }: Loot,
    characterId: string,
    among: readonly string[],
  ): Promise<(Receipt & { readonly coins: Purse }) | ErrorCode> {
    const ids = [...tokenIds, ...(purseId ? [purseId] : [])];
    const taken = await this.db.$transaction(async (db) => {
      await db.$queryRaw`
        SELECT 1 FROM "Token" WHERE "id" = ANY(${ids}::uuid[]) ORDER BY "id" FOR UPDATE`;
      const rows = await db.token.findMany({
        where: { id: { in: ids }, scene: { campaignId }, item: { not: Prisma.DbNull } },
        orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
      });
      const tokens = rows.map(tokenOf);
      const coins = tokens.flatMap((token) => token.coins ?? []).reduce(addCoins, emptyPurse());
      const isGone = tokens.length < ids.length || (tokenIds.length === 0 && !hasCoins(coins));
      if (isGone) return 'not-found';
      // What it holds would go away with it.
      if (await db.token.count({ where: { insideId: { in: [...tokenIds] } } })) {
        return 'invalid-request';
      }
      const stacks = tokens.flatMap(({ id, item }) => (item && id !== purseId ? [item] : []));
      const receipt = await this.characters.receiveIn(
        ...([db, campaignId, viewer, characterId, coins, among] as const),
        ({ sheet, state }) => {
          let next = state;
          for (const stack of stacks) {
            const changed = withStack({ sheet, state: next }, stack);
            if (typeof changed === 'string') return changed;
            next = changed;
          }
          return next;
        },
      );
      if (typeof receipt === 'string') return receipt;
      await db.token.deleteMany({ where: { id: { in: [...tokenIds] } } });
      if (purseId) {
        await db.token.update({ where: { id: purseId }, data: { coins: Prisma.DbNull } });
      }
      return { ...receipt, coins };
    });
    // The tokens may have had pictures of their own.
    if (typeof taken !== 'string') await this.images.removeUnused(campaignId);
    return taken;
  }

  /**
   * The other way around: some of what a character carries leaves the sheet and lies on the
   * map, or in something there, or nothing changes.
   */
  async drop(
    campaignId: string,
    viewer: Viewer,
    { characterId, itemId, quantity }: DropMessage,
    { sceneId, ...place }: Landing,
    language: Language,
  ): Promise<Handover | ErrorCode> {
    return this.db.$transaction(async (db) => {
      const taken: ItemStack[] = [];
      const character = await this.characters.changeIn(
        ...([db, campaignId, viewer, characterId] as const),
        ({ state }) => {
          const rest = withoutItem(state, itemId, quantity);
          if (!rest) return 'not-found';
          taken.push(rest.stack);
          return { state: rest.state };
        },
      );
      if (typeof character === 'string') return character;
      const stack = taken[0]!;
      const picture = await this.pictures.ofStack(campaignId, stack);
      const data = {
        ...itemColumns(itemOf(stack, language), quantity, picture),
        ...{ ...place, sceneId, item: stack },
      };
      await db.token.create({ data });
      return { speaker: character.name, name: data.name };
    });
  }

  /** Some of what a character carries goes to the sheet of another, or nothing changes. */
  async give(
    campaignId: string,
    viewer: Viewer,
    { characterId, itemId, quantity }: DropMessage,
    receiverId: string,
    language: Language,
  ): Promise<Handover | ErrorCode> {
    return this.db.$transaction(async (db) => {
      const given: ItemStack[] = [];
      const giver = await this.characters.passIn(
        ...([db, campaignId, viewer, [characterId, receiverId]] as const),
        ({ state }, receiver) => {
          const rest = withoutItem(state, itemId, quantity);
          if (!rest) return 'not-found';
          given.push(rest.stack);
          const received = withStack(receiver, rest.stack);
          return typeof received === 'string'
            ? received
            : { giver: rest.state, receiver: received };
        },
      );
      if (typeof giver === 'string') return giver;
      return { speaker: giver.name, name: stackName(itemOf(given[0]!, language), quantity) };
    });
  }
}

/** The state of a character with something more to carry, or why there is no room for it. */
function withStack(
  { sheet, state }: Pick<Character, 'sheet' | 'state'>,
  stack: ItemStack,
): CharacterState | ErrorCode {
  const change = { kind: 'add-item', id: randomUUID(), ...stack } as const;
  return changeState(sheet, state, change, SRD_CATALOG[DEFAULT_LANGUAGE]);
}

function itemOf({ item }: ItemStack, language: Language): Item {
  const known = typeof item === 'string' ? SRD_CATALOG[language].item(item) : item;
  if (!known) throw new Error(`Nobody knows the item "${String(item)}".`);
  return known;
}

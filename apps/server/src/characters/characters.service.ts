import { Inject, Injectable } from '@nestjs/common';
import {
  arrive,
  Belongings,
  changeHitPoints,
  changeState,
  DEFAULT_LANGUAGE,
  fitState,
  newState,
  Sheet,
  type CharacterChange,
  type CharacterState,
  type HitPointChange,
  type Language,
  type LevelUp,
} from '@app/dnd5e';
import { SRD_CATALOG } from '@app/dnd5e/compendium';
import {
  CHARACTERS_MAX,
  TOKEN_COLORS,
  TOKEN_NAME_MAX,
  type CampaignRole,
  type Character,
  type CharacterInput,
  type CreatedItem,
  type LevelGain,
  type NewCharacterInput,
  type PlayInput,
  type SavedCharacterInput,
} from '@app/shared';
import { isInGroup } from '../campaigns/access.js';
import { Prisma } from '../generated/prisma/client.js';
import { refuse } from '../http/errors.js';
import { ImagesService } from '../images/images.service.js';
import { PictureStore } from '../pictures/picture-store.js';
import { itemPicturesOf, withPictures } from '../profiles/item-pictures.js';
import { DATABASE, type Database } from '../store/database.js';
import { TableRooms } from '../tables/table-rooms.js';
import { created } from './create.js';
import { grow, pictureIn } from './grow.js';
import { CharacterStore, type NextCharacter, type Viewer } from './character-store.js';

/**
 * Changes to the characters of a campaign, by their owner or the game master.
 * Someone else gets "not-found", so nobody learns which characters exist.
 */
@Injectable()
export class CharactersService {
  constructor(
    @Inject(DATABASE) private readonly db: Database,
    @Inject(CharacterStore) private readonly characters: CharacterStore,
    @Inject(PictureStore) private readonly pictures: PictureStore,
    @Inject(ImagesService) private readonly images: ImagesService,
    @Inject(TableRooms) private readonly tables: TableRooms,
  ) {}

  async create(
    campaignId: string,
    viewer: Viewer,
    { name, ownerId, sheet, offered = false }: CharacterInput,
    state: CharacterState = newState(sheet),
  ): Promise<CreatedItem> {
    if (offered && viewer.role !== 'gm') throw refuse('game-master-only');
    await this.checkOwner(campaignId, viewer, ownerId);
    await this.checkRoom(campaignId);
    const { id } = await this.db.character.create({
      data: { campaignId, name, ownerId, sheet, offered, state },
    });
    this.tables.refreshCharacter(campaignId, id);
    return { id };
  }

  /** The same for one made step by step, who comes with what they carry and know. */
  async createGuided(
    campaignId: string,
    viewer: Viewer,
    language: Language,
    { creation, ...input }: NewCharacterInput,
  ): Promise<CreatedItem> {
    const { sheet, belongings } = created(creation, language);
    return this.create(campaignId, viewer, { ...input, sheet }, arrive(sheet, belongings, true));
  }

  /**
   * Copies a character of the person's profile into the campaign. Players can when the
   * campaign accepts it; the game master always can, and may hand it to someone later.
   */
  async bring(
    campaignId: string,
    { userId, role }: Viewer,
    { savedId, withItems }: SavedCharacterInput,
  ): Promise<CreatedItem> {
    const isGameMaster = role === 'gm';
    const accepting = await this.db.campaign.count({
      where: { id: campaignId, acceptsSaved: true },
    });
    if (!isGameMaster && accepting === 0) throw refuse('saved-not-accepted');
    const saved = await this.db.savedCharacter.findFirst({ where: { id: savedId, userId } });
    if (!saved) throw refuse('not-found');
    await this.checkRoom(campaignId);

    const { name, portraitId, faceId, faceCrop } = saved;
    const sheet = Sheet.parse(saved.sheet);
    const state = arrive(sheet, Belongings.parse(saved.belongings), withItems);
    const originals = [
      ...(portraitId && faceId ? [portraitId, faceId] : []),
      ...itemPicturesOf(state),
    ];
    const pictures = await this.images.adopt(originals);
    const copies = new Map(originals.map((id, index) => [id, pictures[index]!.id]));
    const copyOf = (id: string | null) => (id && copies.get(id)) ?? null;
    try {
      const [, { id }] = await this.db.$transaction([
        this.db.image.createMany({ data: pictures.map((row) => ({ ...row, campaignId })) }),
        this.db.character.create({
          data: {
            ...{ campaignId, name, sheet, ownerId: isGameMaster ? null : userId },
            state: withPictures(state, copies),
            portraitId: copyOf(portraitId),
            faceId: copyOf(faceId),
            faceCrop: faceCrop ?? Prisma.DbNull,
          },
        }),
      ]);
      this.tables.refreshCharacter(campaignId, id);
      return { id };
    } catch (error) {
      await this.images.removeFiles(pictures.map(({ id }) => id));
      throw error;
    }
  }

  async update(
    campaignId: string,
    viewer: Viewer,
    id: string,
    { name, ownerId, sheet, offered }: CharacterInput,
  ): Promise<void> {
    await this.checkOwner(campaignId, viewer, ownerId);
    const before = await this.apply(campaignId, viewer, id, ({ state, offered: was }) => ({
      // Only the game master decides who may choose it.
      offered: viewer.role === 'gm' ? (offered ?? was) : was,
      name,
      ownerId,
      sheet,
      state: fitState(sheet, state),
    }));
    if (before.ownerId === ownerId) return;
    // Its tokens change hands with it, except those the game master gave to someone else.
    await this.db.token.updateMany({
      where: { characterId: id, ownerId: before.ownerId },
      data: { ownerId },
    });
    this.tables.refreshBoard(campaignId);
  }

  /**
   * Someone takes a character that nobody plays: players one they are offered, the game
   * master any. The offered one they had until now is free again, as they left it.
   */
  async play(
    campaignId: string,
    { userId, role }: Viewer,
    id: string,
    { alone }: PlayInput,
  ): Promise<void> {
    const isGameMaster = role === 'gm';
    if (alone && !isGameMaster) throw refuse('game-master-only');
    await this.db.$transaction(async (db) => {
      // All of them, in the same order: two people may want the same one at once.
      await db.$queryRaw`
        SELECT 1 FROM "Character" WHERE "campaignId" = ${campaignId}::uuid
        ORDER BY "id" FOR UPDATE`;
      const row = await db.character.findFirst({ where: { id, campaignId } });
      if (!row || (!isGameMaster && !row.offered && row.ownerId !== userId)) {
        throw refuse('not-found');
      }
      if (row.ownerId !== null && row.ownerId !== userId) throw refuse('character-taken');
      const left = await db.character.findMany({
        where: { campaignId, ownerId: userId, offered: true, id: { not: id } },
        select: { id: true },
      });
      const leftIds = left.map((other) => other.id);
      await db.character.updateMany({ where: { id: { in: leftIds } }, data: { ownerId: null } });
      await db.token.updateMany({
        where: { characterId: { in: leftIds }, ownerId: userId },
        data: { ownerId: null },
      });
      await db.character.update({
        where: { id },
        // One that was free can be free again when whoever plays alone chooses another.
        data: { ownerId: userId, ...(alone && row.ownerId === null && { offered: true }) },
      });
      await db.token.updateMany({
        where: { characterId: id, ownerId: null },
        data: { ownerId: userId },
      });
      if (alone) await enterAlone(db, campaignId, userId, row);
    });
    this.tables.refreshCharacters(campaignId);
    this.tables.refreshBoard(campaignId);
  }

  /** One level more, with what the person chose; the server rolls the hit die. */
  async levelUp(
    campaignId: string,
    viewer: Viewer,
    id: string,
    choice: LevelUp,
  ): Promise<LevelGain> {
    let gain: LevelGain | undefined;
    await this.apply(campaignId, viewer, id, (character) => {
      const grown = grow(character, choice);
      if (typeof grown === 'string') return grown;
      gain = grown.gain;
      return { sheet: grown.sheet, state: grown.state };
    });
    return gain!;
  }

  async changeHitPoints(
    campaignId: string,
    viewer: Viewer,
    id: string,
    change: HitPointChange,
  ): Promise<void> {
    await this.apply(campaignId, viewer, id, ({ sheet, state }) => ({
      state: { ...state, ...changeHitPoints(sheet, state, change) },
    }));
  }

  /** What they carry, the spells they know and what they spent of them. */
  async change(
    campaignId: string,
    viewer: Viewer,
    id: string,
    change: CharacterChange,
  ): Promise<void> {
    const pictureId = pictureIn(change);
    // A copy brings along the picture of an item, and no other image of the campaign.
    if (pictureId && !(await this.pictures.showsItem(campaignId, pictureId))) {
      throw refuse('invalid-request');
    }
    const before = await this.apply(campaignId, viewer, id, ({ sheet, state }) => {
      const changed = changeState(sheet, state, change, SRD_CATALOG[DEFAULT_LANGUAGE]);
      return typeof changed === 'string' ? changed : { state: changed };
    });
    if (change.kind !== 'remove-item' && change.kind !== 'change-item') return;
    if (before.state.items.find((held) => held.id === change.id)?.pictureId) {
      await this.images.removeUnused(campaignId);
    }
  }

  async remove(campaignId: string, viewer: Viewer, id: string): Promise<void> {
    const { count } = await this.db.character.deleteMany({
      where: { id, campaignId, ...onlyOwn(viewer) },
    });
    if (count === 0) throw refuse('not-found');
    await this.images.removeUnused(campaignId);
    this.tables.refreshCharacter(campaignId, id);
    // Its tokens no longer have a sheet.
    this.tables.refreshBoard(campaignId);
  }

  /** Returns the character as it was before. */
  private async apply(
    campaignId: string,
    viewer: Viewer,
    id: string,
    next: NextCharacter,
  ): Promise<Character> {
    const before = await this.characters.change(campaignId, viewer, id, next);
    if (typeof before === 'string') throw refuse(before);
    this.tables.refreshCharacter(campaignId, id);
    return before;
  }

  private async checkRoom(campaignId: string): Promise<void> {
    const count = await this.db.character.count({ where: { campaignId } });
    if (count >= CHARACTERS_MAX) throw refuse('limit-reached');
  }

  /** Players keep their characters; only the game master hands them to someone else. */
  private async checkOwner(
    campaignId: string,
    { userId, role }: Viewer,
    ownerId: string | null,
  ): Promise<void> {
    if (role !== 'gm') {
      if (ownerId !== userId) throw refuse('game-master-only');
      return;
    }
    if (ownerId === null) return;
    if (!(await isInGroup(this.db, ownerId, campaignId))) throw refuse('invalid-request');
  }
}

/**
 * Puts one character on every map where the characters of the campaign are, and hides the
 * others there, to be shown again if they are chosen.
 */
async function enterAlone(
  db: Prisma.TransactionClient,
  campaignId: string,
  ownerId: string,
  { id, name, faceId }: { id: string; name: string; faceId: string | null },
): Promise<void> {
  const tokens = await db.token.findMany({
    where: { scene: { campaignId }, characterId: { not: null } },
    orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
  });
  const own = new Set(
    tokens.flatMap(({ characterId, sceneId }) => (characterId === id ? [sceneId] : [])),
  );
  for (const { sceneId, x, y } of tokens) {
    if (own.has(sceneId)) continue;
    own.add(sceneId);
    await db.token.create({
      data: {
        ...{ sceneId, x, y, ownerId, characterId: id, size: 1, color: TOKEN_COLORS[1] },
        ...{ name: name.slice(0, TOKEN_NAME_MAX), imageId: faceId },
      },
    });
  }
  const there = { scene: { campaignId } };
  await db.token.updateMany({
    where: { ...there, AND: [{ characterId: { not: null } }, { characterId: { not: id } }] },
    data: { hidden: true },
  });
  await db.token.updateMany({ where: { ...there, characterId: id }, data: { hidden: false } });
}

const onlyOwn = ({ userId, role }: { userId: string; role: CampaignRole }) =>
  role === 'gm' ? {} : { ownerId: userId };

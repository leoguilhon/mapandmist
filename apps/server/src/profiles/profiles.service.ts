import { isDeepStrictEqual } from 'node:util';
import { Inject, Injectable } from '@nestjs/common';
import { HERO_ARTWORK, HERO_FACE } from '@app/artwork/heroes';
import { Belongings, Sheet } from '@app/dnd5e';
import {
  PLAY_STYLES,
  SAVED_CHARACTERS_MAX,
  type AvatarLook,
  type OwnProfile,
  type PlayStyle,
  type PreferencesInput,
  type Profile,
  type ProfileInput,
  type SavedCharacter,
  type Stats,
  type UnsavedCharacter,
} from '@app/shared';
import { z } from 'zod';
import { knownTo, openTo, runBy } from '../campaigns/access.js';
import { Prisma, type User } from '../generated/prisma/client.js';
import { refuse } from '../http/errors.js';
import { ImagesService, type ImageShape } from '../images/images.service.js';
import { DATABASE, type Database } from '../store/database.js';
import { TableRooms } from '../tables/table-rooms.js';
import { itemPicturesOf, withPictures } from './item-pictures.js';
import { looksOf } from './looks.js';
import { RecordStore } from './record-store.js';

/** What a profile tells of a sheet; the rest of it stays between its owner and the server. */
const Calling = z.object(Sheet.pick({ race: true, className: true, level: true }).shape);

const WITH_ORIGIN = {
  character: { include: { campaign: { select: { name: true } } } },
} satisfies Prisma.SavedCharacterInclude;
type SavedRow = Prisma.SavedCharacterGetPayload<{ include: typeof WITH_ORIGIN }>;

/** Those someone may keep: their own and, in the campaigns they run, those of nobody. */
const keepableBy = (userId: string) =>
  ({
    OR: [{ ownerId: userId }, { ownerId: null, campaign: runBy(userId) }],
  }) satisfies Prisma.CharacterWhereInput;

/**
 * Who people are away from a table. Only the person and, if they allow it, the people
 * of their tables, or who decides whether they join one, can open a profile; anybody else gets "not-found".
 */
@Injectable()
export class ProfilesService {
  constructor(
    @Inject(DATABASE) private readonly db: Database,
    @Inject(RecordStore) private readonly records: RecordStore,
    @Inject(ImagesService) private readonly images: ImagesService,
    @Inject(TableRooms) private readonly tables: TableRooms,
  ) {}

  async own(userId: string): Promise<OwnProfile> {
    const stats = await this.records.stats(userId, { secrets: true });
    await this.records.award(userId, stats);
    const user = await this.db.user.findUniqueOrThrow({ where: { id: userId } });
    const saved = await this.savedBy(userId);
    const originals = await this.db.character.findMany({
      where: { saved: { some: { userId } }, ...keepableBy(userId) },
      select: { id: true },
    });
    const kept = new Set(originals.map(({ id }) => id));
    return {
      ...(await this.profileOf(user, stats)),
      characters: saved.map((row) => savedCharacterOf(row, kept)),
      chosenStyle: chosenStyleOf(user),
      profileShared: user.profileShared,
      unsaved: await this.unsavedOf(userId),
    };
  }

  async get(viewerId: string, userId: string): Promise<Profile> {
    const user = await this.db.user.findFirst({
      where: {
        id: userId,
        profileShared: true,
        ...knownTo(viewerId),
      },
    });
    if (!user) throw refuse('not-found');
    return this.profileOf(user, await this.records.stats(userId, { secrets: false }));
  }

  async update(userId: string, input: ProfileInput): Promise<void> {
    await this.change(userId, input);
  }

  async prefer(userId: string, input: PreferencesInput): Promise<void> {
    await this.change(userId, input);
  }

  /** The client cuts the picture; what is not square is cut around what matters in it. */
  setAvatar(userId: string, upload: Buffer): Promise<void> {
    return this.replaceAvatar(userId, upload, 'token');
  }

  /** A copy of one of the portraits that come with the platform. */
  async suggestAvatar(userId: string, { look }: AvatarLook): Promise<void> {
    const picture = Object.hasOwn(HERO_ARTWORK, look) ? HERO_ARTWORK[look] : undefined;
    if (!picture) throw refuse('not-found');
    await this.replaceAvatar(userId, await this.images.read(picture), HERO_FACE);
  }

  async removeAvatar(userId: string): Promise<void> {
    await this.showAvatar(userId, null);
  }

  /**
   * Copies a character of theirs to the profile, or copies it again. A game master can also
   * keep one that nobody plays; it stays as it is in the campaign.
   */
  async save(userId: string, characterId: string): Promise<void> {
    const character = await this.db.character.findFirst({
      where: { id: characterId, ...keepableBy(userId) },
      include: { campaign: { select: { name: true } } },
    });
    if (!character) throw refuse('not-found');
    const { portraitId, faceId, faceCrop } = character;
    const belongings = Belongings.parse(character.state);
    const originals = [
      ...(portraitId && faceId ? [portraitId, faceId] : []),
      ...itemPicturesOf(belongings),
    ];
    const pictures = await this.images.duplicate(originals);
    const copies = new Map(originals.map((id, index) => [id, pictures[index]!]));
    const copyOf = (id: string | null) => (id && copies.get(id)) ?? null;
    const copy = {
      campaignName: character.campaign.name,
      name: character.name,
      sheet: character.sheet as Prisma.InputJsonValue,
      belongings: withPictures(belongings, copies),
      portraitId: copyOf(portraitId),
      faceId: copyOf(faceId),
      faceCrop: faceCrop ?? Prisma.DbNull,
      faceOriginId: faceId,
      savedAt: new Date(),
    };
    try {
      const replaced = await this.db.$transaction(async (db) => {
        // One at a time for each person, so that the limit holds.
        await db.$queryRaw`SELECT 1 FROM "User" WHERE "id" = ${userId}::uuid FOR UPDATE`;
        const key = { userId_characterId: { userId, characterId } };
        const before = await db.savedCharacter.findUnique({ where: key });
        const count = await db.savedCharacter.count({ where: { userId } });
        if (!before && count >= SAVED_CHARACTERS_MAX) throw refuse('limit-reached');
        await db.savedCharacter.upsert({
          where: key,
          create: { ...copy, userId, characterId },
          update: copy,
        });
        return before;
      });
      await this.images.removeFiles(picturesOf(replaced));
    } catch (error) {
      await this.images.removeFiles(pictures);
      throw error;
    }
  }

  async removeSaved(userId: string, id: string): Promise<void> {
    const row = await this.db.savedCharacter.findFirst({ where: { id, userId } });
    if (!row) throw refuse('not-found');
    await this.db.savedCharacter.deleteMany({ where: { id, userId } });
    await this.images.removeFiles(picturesOf(row));
  }

  private async profileOf(user: User, stats: Stats): Promise<Profile> {
    const saved = await this.savedBy(user.id);
    return {
      id: user.id,
      displayName: user.displayName,
      ...looksOf(user),
      bio: user.bio,
      playStyle: chosenStyleOf(user) ?? usualStyleOf(stats),
      memberSince: user.createdAt.toISOString(),
      stats,
      achievements: await this.records.achievements(user.id),
      characters: saved.map((row) => savedCharacterOf(row)),
    };
  }

  private savedBy(userId: string): Promise<SavedRow[]> {
    return this.db.savedCharacter.findMany({
      where: { userId },
      include: WITH_ORIGIN,
      orderBy: [{ name: 'asc' }, { id: 'asc' }],
    });
  }

  private async unsavedOf(userId: string): Promise<UnsavedCharacter[]> {
    const rows = await this.db.character.findMany({
      where: { ownerId: userId, saved: { none: { userId } } },
      include: { campaign: { select: { name: true } } },
      orderBy: [{ updatedAt: 'desc' }, { id: 'asc' }],
    });
    return rows.map(({ id, campaignId, name, campaign, faceId, sheet }) => ({
      characterId: id,
      campaignId,
      name,
      campaignName: campaign.name,
      faceId,
      ...Calling.parse(sheet),
    }));
  }

  private async replaceAvatar(userId: string, upload: Buffer, shape: ImageShape): Promise<void> {
    await this.images.store(upload, shape, ({ row }) => this.showAvatar(userId, row.id));
  }

  private async showAvatar(userId: string, avatarId: string | null): Promise<void> {
    const before = await this.db.$transaction(async (db) => {
      await db.$queryRaw`SELECT 1 FROM "User" WHERE "id" = ${userId}::uuid FOR UPDATE`;
      const user = await db.user.findUniqueOrThrow({ where: { id: userId } });
      await db.user.update({ where: { id: userId }, data: { avatarId } });
      return user.avatarId;
    });
    if (before) await this.images.removeFiles([before]);
    await this.tellGroups(userId);
  }

  private async change(userId: string, data: Prisma.UserUpdateInput): Promise<void> {
    await this.db.user.update({ where: { id: userId }, data });
    await this.tellGroups(userId);
  }

  /** Whoever has a campaign of theirs open sees the new name and picture. */
  private async tellGroups(userId: string): Promise<void> {
    const campaigns = await this.db.campaign.findMany({
      where: openTo(userId),
      select: { id: true },
    });
    for (const { id } of campaigns) this.tables.announceChange(id);
  }
}

const picturesOf = (
  row: Pick<SavedRow, 'portraitId' | 'faceId' | 'belongings'> | null,
): string[] =>
  row
    ? [
        ...[row.portraitId, row.faceId].filter((id) => typeof id === 'string'),
        ...itemPicturesOf(Belongings.parse(row.belongings)),
      ]
    : [];

/** What tells whether they have something else by now: a copy has other pictures. */
const inventoryOf = (state: unknown) => {
  const { items, coins, spells } = Belongings.parse(state);
  return { items: items.map(({ pictureId: _, ...held }) => held), coins, spells };
};

const chosenStyleOf = ({ playStyle }: User): PlayStyle | null =>
  PLAY_STYLES.find((known) => known === playStyle) ?? null;

function usualStyleOf({ campaignsAsGm, campaignsAsPlayer }: Stats): PlayStyle | null {
  if (campaignsAsGm > 0) return campaignsAsPlayer > 0 ? 'both' : 'gm';
  return campaignsAsPlayer > 0 ? 'player' : null;
}

/** `kept` is given only to the person themself: the originals that are still theirs to copy. */
function savedCharacterOf(row: SavedRow, kept?: ReadonlySet<string>): SavedCharacter {
  const { id, name, campaignName, portraitId, faceId, faceOriginId, sheet, character } = row;
  // The game master may have given the character to someone else.
  const isOwner = kept !== undefined;
  const origin = character && kept?.has(character.id) ? character : null;
  const { items, coins } = Belongings.parse(row.belongings);
  return {
    id,
    name,
    campaignName,
    inGallery: kept ? row.inGallery : null,
    ...Calling.parse(sheet),
    portrait: portraitId && faceId ? { imageId: portraitId, faceId } : null,
    savedAt: row.savedAt.toISOString(),
    owns: isOwner ? { items: items.length, coins } : null,
    origin: origin && {
      characterId: origin.id,
      campaignId: origin.campaignId,
      changed:
        origin.name !== name ||
        origin.campaign.name !== campaignName ||
        origin.faceId !== faceOriginId ||
        !isDeepStrictEqual(origin.sheet, sheet) ||
        !isDeepStrictEqual(inventoryOf(origin.state), inventoryOf(row.belongings)),
    },
  };
}

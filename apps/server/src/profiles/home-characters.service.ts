import { Inject, Injectable } from '@nestjs/common';
import { readyCharacters } from '@app/adventures';
import { HERO_ARTWORK, HERO_FACE } from '@app/artwork/heroes';
import {
  arrive,
  Belongings,
  changeState,
  DEFAULT_LANGUAGE,
  emptyPurse,
  Sheet,
  type CharacterChange,
  type CharacterState,
  type Language,
  type LevelUp,
} from '@app/dnd5e';
import { SRD_CATALOG } from '@app/dnd5e/compendium';
import {
  Crop,
  GALLERY_PAGE,
  SAVED_CHARACTERS_MAX,
  type CreatedItem,
  type ErrorCode,
  type Gallery,
  type GalleryCharacter,
  type GalleryQuery,
  type GuidedCharacterInput,
  type HomeCharacter,
  type HomeCharacterInput,
  type LevelGain,
  type SuggestedPortrait,
} from '@app/shared';
import { created } from '../characters/create.js';
import { grow, pictureIn } from '../characters/grow.js';
import { Prisma, type SavedCharacter as Row } from '../generated/prisma/client.js';
import { refuse } from '../http/errors.js';
import { ImagesService } from '../images/images.service.js';
import { sheetAndState } from '../ready/ready-character.js';
import { DATABASE, type Database } from '../store/database.js';
import { itemPicturesOf, withPictures } from './item-pictures.js';
import { looksOf } from './looks.js';

type Changes = Prisma.SavedCharacterUncheckedUpdateInput;

/**
 * The characters of a person, away from any campaign: they make them, change them and may
 * put them in the gallery, where others copy them. Only their owner opens or changes one;
 * anybody else gets "not-found".
 */
@Injectable()
export class HomeCharactersService {
  constructor(
    @Inject(DATABASE) private readonly db: Database,
    @Inject(ImagesService) private readonly images: ImagesService,
  ) {}

  async create(userId: string, { name, sheet }: HomeCharacterInput): Promise<CreatedItem> {
    const belongings: Belongings = { items: [], coins: emptyPurse(), spells: [] };
    return this.add(userId, { name, sheet, belongings });
  }

  /** One made step by step, who comes with what they carry and know. */
  async createGuided(
    userId: string,
    language: Language,
    { name, creation }: GuidedCharacterInput,
  ): Promise<CreatedItem> {
    return this.add(userId, { name, ...created(creation, language) });
  }

  async get(userId: string, id: string): Promise<HomeCharacter> {
    const row = await this.db.savedCharacter.findFirst({ where: { id, userId } });
    if (!row) throw refuse('not-found');
    return homeCharacterOf(row);
  }

  async update(userId: string, id: string, { name, sheet }: HomeCharacterInput): Promise<void> {
    await this.change(userId, id, () => ({ name, sheet }));
  }

  async levelUp(userId: string, id: string, choice: LevelUp): Promise<LevelGain> {
    let gain: LevelGain | undefined;
    await this.change(userId, id, (character) => {
      const grown = grow(character, choice);
      if (typeof grown === 'string') return grown;
      gain = grown.gain;
      return { sheet: grown.sheet, belongings: belongingsOf(grown.state) };
    });
    return gain!;
  }

  /** What they carry and the spells they know. What is spent is not kept: nobody plays here. */
  async changeBelongings(userId: string, id: string, change: CharacterChange): Promise<void> {
    const pictureId = pictureIn(change);
    const before = await this.change(userId, id, ({ sheet, state }) => {
      // A picture only moves among their own things.
      if (pictureId && !itemPicturesOf(state).includes(pictureId)) return 'invalid-request';
      const next = changeState(sheet, state, change, SRD_CATALOG[DEFAULT_LANGUAGE]);
      return typeof next === 'string' ? next : { belongings: belongingsOf(next) };
    });
    if (itemPicturesOf(before.state).length === 0) return;
    const { state } = await this.get(userId, id);
    const kept = new Set(itemPicturesOf(state));
    await this.images.removeFiles(itemPicturesOf(before.state).filter((one) => !kept.has(one)));
  }

  async setPortrait(userId: string, id: string, upload: Buffer, crop: Crop): Promise<void> {
    await this.get(userId, id);
    const uploads = [
      { upload, shape: 'whole' },
      { upload, shape: crop },
    ] as const;
    const before = await this.images.storeAll(uploads, ([whole, face]) =>
      this.change(userId, id, () => ({
        ...{ portraitId: whole!.row.id, faceId: face!.row.id, faceCrop: crop },
      })),
    );
    await this.removePictures(before);
  }

  /** A copy of one that comes with the platform. */
  async suggestPortrait(
    userId: string,
    id: string,
    { look, crop }: SuggestedPortrait,
  ): Promise<void> {
    const picture = Object.hasOwn(HERO_ARTWORK, look) ? HERO_ARTWORK[look] : undefined;
    if (!picture) throw refuse('not-found');
    await this.setPortrait(userId, id, await this.images.read(picture), crop);
  }

  /** Cuts the face again out of the picture that is there. */
  async cropPortrait(userId: string, id: string, crop: Crop): Promise<void> {
    const { portrait } = await this.get(userId, id);
    if (!portrait) throw refuse('not-found');
    const whole = await this.images.read(portrait.imageId);
    const before = await this.images.store(whole, crop, ({ row }) =>
      this.change(userId, id, (character) =>
        // Someone may have changed the picture while the face was being cut.
        character.portrait?.imageId === portrait.imageId
          ? { faceId: row.id, faceCrop: crop }
          : 'not-found',
      ),
    );
    if (before.portrait) await this.images.removeFiles([before.portrait.faceId]);
  }

  async removePortrait(userId: string, id: string): Promise<void> {
    const before = await this.change(userId, id, () => ({
      ...{ portraitId: null, faceId: null, faceCrop: Prisma.DbNull },
    }));
    await this.removePictures(before);
  }

  async share(userId: string, id: string, inGallery: boolean): Promise<void> {
    const { count } = await this.db.savedCharacter.updateMany({
      where: { id, userId },
      data: { inGallery },
    });
    if (count === 0) throw refuse('not-found');
  }

  /** The newest first, by name, race or class, after those of the ready campaigns. */
  async gallery(
    viewerId: string,
    language: Language,
    { search, page }: GalleryQuery,
  ): Promise<Gallery> {
    const contains = { contains: search, mode: 'insensitive' } as const;
    const inSheet = (key: string) => ({
      sheet: { path: [key], string_contains: search, mode: 'insensitive' as const },
    });
    const rows = await this.db.savedCharacter.findMany({
      where: {
        inGallery: true,
        ...(search && { OR: [{ name: contains }, inSheet('race'), inSheet('className')] }),
      },
      include: { user: true },
      orderBy: [{ savedAt: 'desc' }, { id: 'asc' }],
      skip: page * GALLERY_PAGE,
      take: GALLERY_PAGE + 1,
    });
    return {
      ready: page === 0 ? readyInGallery(language, search) : [],
      characters: rows.slice(0, GALLERY_PAGE).map(({ user, ...row }) => {
        const { race, className, level, appearance } = Sheet.parse(row.sheet);
        const { id, name, portraitId, faceId } = row;
        return {
          ...{ id, name, race, className, level, appearance },
          portrait: portraitId && faceId ? { imageId: portraitId, faceId } : null,
          by: { displayName: user.displayName, ...looksOf(user) },
          isOwn: user.id === viewerId,
        };
      }),
      more: rows.length > GALLERY_PAGE,
    };
  }

  /** One of the ready campaigns, as it is when a campaign starts. */
  async copyReady(userId: string, language: Language, look: string): Promise<CreatedItem> {
    const ready = readyCharacters(language).find((character) => character.look === look);
    if (!ready) throw refuse('not-found');
    const { sheet, state } = sheetAndState(ready);
    const data = { name: ready.name, sheet, belongings: belongingsOf(state) };
    const picture = HERO_ARTWORK[look];
    if (!picture) return this.add(userId, data);
    const upload = await this.images.read(picture);
    const uploads = [
      { upload, shape: 'whole' },
      { upload, shape: HERO_FACE },
    ] as const;
    return this.images.storeAll(uploads, ([whole, face]) =>
      this.add(userId, {
        ...data,
        ...{ portraitId: whole!.row.id, faceId: face!.row.id, faceCrop: HERO_FACE },
      }),
    );
  }

  /** A copy of their own, which starts out private. The original never changes with it. */
  async copy(userId: string, id: string): Promise<CreatedItem> {
    const row = await this.db.savedCharacter.findFirst({ where: { id, inGallery: true } });
    if (!row) throw refuse('not-found');
    const { name, portraitId, faceId, faceCrop } = row;
    const belongings = Belongings.parse(row.belongings);
    const originals = [
      ...(portraitId && faceId ? [portraitId, faceId] : []),
      ...itemPicturesOf(belongings),
    ];
    const pictures = await this.images.duplicate(originals);
    const copies = new Map(originals.map((one, index) => [one, pictures[index]!]));
    const copyOf = (one: string | null) => (one && copies.get(one)) ?? null;
    try {
      return await this.add(userId, {
        name,
        sheet: Sheet.parse(row.sheet),
        belongings: withPictures(belongings, copies),
        portraitId: copyOf(portraitId),
        faceId: copyOf(faceId),
        faceCrop: faceCrop ?? Prisma.DbNull,
      });
    } catch (error) {
      await this.images.removeFiles(pictures);
      throw error;
    }
  }

  private async add(
    userId: string,
    data: Omit<Prisma.SavedCharacterUncheckedCreateInput, 'userId'>,
  ): Promise<CreatedItem> {
    return this.db.$transaction(async (db) => {
      // One at a time for each person, so that the limit holds.
      await db.$queryRaw`SELECT 1 FROM "User" WHERE "id" = ${userId}::uuid FOR UPDATE`;
      const count = await db.savedCharacter.count({ where: { userId } });
      if (count >= SAVED_CHARACTERS_MAX) throw refuse('limit-reached');
      const { id } = await db.savedCharacter.create({ data: { ...data, userId } });
      return { id };
    });
  }

  /**
   * One change after the other. From the first one on, the character goes its own way: a
   * new copy from the campaign must not undo what was done here. Returns what it was before.
   */
  private async change(
    userId: string,
    id: string,
    next: (character: HomeCharacter) => Changes | ErrorCode,
  ): Promise<HomeCharacter> {
    return this.db.$transaction(async (db) => {
      await db.$queryRaw`SELECT 1 FROM "SavedCharacter" WHERE "id" = ${id}::uuid FOR UPDATE`;
      const row = await db.savedCharacter.findFirst({ where: { id, userId } });
      if (!row) throw refuse('not-found');
      const before = homeCharacterOf(row);
      const data = next(before);
      if (typeof data === 'string') throw refuse(data);
      await db.savedCharacter.update({
        where: { id },
        data: { ...data, characterId: null, faceOriginId: null, savedAt: new Date() },
      });
      return before;
    });
  }

  private async removePictures({ portrait }: HomeCharacter): Promise<void> {
    if (portrait) await this.images.removeFiles([portrait.imageId, portrait.faceId]);
  }
}

function readyInGallery(language: Language, search: string): GalleryCharacter[] {
  const words = search.toLowerCase();
  return readyCharacters(language)
    .filter(({ name, sheet }) =>
      [name, sheet.race, sheet.className].some((one) => one.toLowerCase().includes(words)),
    )
    .map(({ look, name, sheet: { race, className, level, appearance } }) => {
      const picture = HERO_ARTWORK[look];
      return {
        ...{ id: look, name, race, className, level, appearance },
        portrait: picture ? { imageId: picture, faceId: picture } : null,
        by: null,
        isOwn: false,
      };
    });
}

const belongingsOf = ({ items, coins, spells }: CharacterState): Belongings => ({
  ...{ items, coins, spells },
});

function homeCharacterOf(row: Row): HomeCharacter {
  const { id, userId, name, campaignName, inGallery, portraitId, faceId } = row;
  const sheet = Sheet.parse(row.sheet);
  return {
    ...{ id, name, sheet, campaignName, inGallery, ownerId: userId, offered: false },
    state: arrive(sheet, Belongings.parse(row.belongings), true),
    portrait:
      portraitId && faceId ? { imageId: portraitId, faceId, crop: Crop.parse(row.faceCrop) } : null,
    linked: row.characterId !== null,
  };
}

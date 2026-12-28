import { Inject, Injectable } from '@nestjs/common';
import { HERO_ARTWORK } from '@app/artwork/heroes';
import type { Character, Crop, SuggestedPortrait } from '@app/shared';
import { Prisma } from '../generated/prisma/client.js';
import { refuse } from '../http/errors.js';
import { ImagesService, type StoredImage } from '../images/images.service.js';
import { DATABASE, type Database } from '../store/database.js';
import { TableRooms } from '../tables/table-rooms.js';
import { CharacterStore, mayOpen, type Viewer } from './character-store.js';

/**
 * What characters look like: a whole picture for the sheet, and a square of it for
 * lists and tokens. Tokens that show the character follow every change; those the game
 * master gave a picture of their own keep it.
 */
@Injectable()
export class PortraitsService {
  constructor(
    @Inject(DATABASE) private readonly db: Database,
    @Inject(CharacterStore) private readonly characters: CharacterStore,
    @Inject(ImagesService) private readonly images: ImagesService,
    @Inject(TableRooms) private readonly tables: TableRooms,
  ) {}

  /** Someone who may not open the character does not learn that it exists. */
  async require(campaignId: string, viewer: Viewer, id: string): Promise<Character> {
    const character = await this.characters.find(campaignId, id);
    if (!character || !mayOpen(viewer, character)) throw refuse('not-found');
    return character;
  }

  /** Callers check first that the person may open the character. */
  async set(campaignId: string, id: string, upload: Buffer, crop: Crop): Promise<void> {
    const uploads = [
      { upload, shape: 'whole' },
      { upload, shape: crop },
    ] as const;
    await this.images.storeAll(uploads, ([whole, face]) =>
      this.show(campaignId, id, { whole: whole!.row, face: face!.row, crop }),
    );
    await this.tell(campaignId, id);
  }

  /** A copy of one that comes with the platform, which from then on is like any other. */
  async suggest(campaignId: string, id: string, { look, crop }: SuggestedPortrait): Promise<void> {
    const picture = Object.hasOwn(HERO_ARTWORK, look) ? HERO_ARTWORK[look] : undefined;
    if (!picture) throw refuse('not-found');
    await this.set(campaignId, id, await this.images.read(picture), crop);
  }

  /** Cuts the face again out of the picture that is there. */
  async cut(campaignId: string, { id, portrait }: Character, crop: Crop): Promise<void> {
    if (!portrait) throw refuse('not-found');
    const { imageId } = portrait;
    const whole = await this.images.read(imageId);
    await this.images.store(whole, crop, ({ row }) =>
      this.show(campaignId, id, { whole: { id: imageId }, face: row, crop }),
    );
    await this.tell(campaignId, id);
  }

  async remove(campaignId: string, id: string): Promise<void> {
    await this.show(campaignId, id, null);
    await this.tell(campaignId, id);
  }

  private async show(
    campaignId: string,
    id: string,
    next: {
      /** With its size when it is a new one. */
      readonly whole: StoredImage['row'] | { readonly id: string };
      readonly face: StoredImage['row'];
      readonly crop: Crop;
    } | null,
  ): Promise<void> {
    await this.db.$transaction(async (db) => {
      await db.$queryRaw`SELECT 1 FROM "Character" WHERE "id" = ${id}::uuid FOR UPDATE`;
      const before = await db.character.findFirst({ where: { id, campaignId } });
      if (!before) throw refuse('not-found');
      if (next) {
        const { whole, face } = next;
        const added = 'width' in whole ? [whole, face] : [face];
        // Someone may have changed the picture while the face was being cut.
        if (added.length === 1 && before.portraitId !== whole.id) throw refuse('not-found');
        await db.image.createMany({ data: added.map((row) => ({ ...row, campaignId })) });
      }
      const faceId = next?.face.id ?? null;
      await db.character.update({
        where: { id },
        data: {
          portraitId: next?.whole.id ?? null,
          faceId,
          faceCrop: next ? next.crop : Prisma.DbNull,
        },
      });
      await db.token.updateMany({
        where: {
          characterId: id,
          OR: [{ imageId: null, artwork: null }, { imageId: before.faceId }],
        },
        data: { imageId: faceId },
      });
    });
  }

  private async tell(campaignId: string, id: string): Promise<void> {
    await this.images.removeUnused(campaignId);
    this.tables.refreshCharacter(campaignId, id);
    this.tables.refreshBoard(campaignId);
  }
}

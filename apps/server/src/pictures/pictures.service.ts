import { Inject, Injectable } from '@nestjs/common';
import { ITEM_ARTWORK } from '@app/artwork/items';
import { DEFAULT_LANGUAGE } from '@app/dnd5e';
import { SRD_CATALOG } from '@app/dnd5e/compendium';
import { PictureSubject, type PictureKind } from '@app/shared';
import { z } from 'zod';
import { creatureColumns, pictureColumns } from '../boards/token-columns.js';
import { CreatureStore } from '../creatures/creature-store.js';
import { refuse } from '../http/errors.js';
import { ImagesService } from '../images/images.service.js';
import { ItemStore } from '../items/item-store.js';
import { DATABASE, type Database } from '../store/database.js';
import { TableRooms } from '../tables/table-rooms.js';
import { isOpenToPlayers, PictureStore } from './picture-store.js';

/**
 * The pictures a game master gives to creatures and items, also to those of the SRD,
 * for this campaign alone. Callers check that the person is the game master.
 */
@Injectable()
export class PicturesService {
  constructor(
    @Inject(DATABASE) private readonly db: Database,
    @Inject(ImagesService) private readonly images: ImagesService,
    @Inject(PictureStore) private readonly pictures: PictureStore,
    @Inject(CreatureStore) private readonly creatures: CreatureStore,
    @Inject(ItemStore) private readonly items: ItemStore,
    @Inject(TableRooms) private readonly tables: TableRooms,
  ) {}

  /**
   * Tokens that show the picture from before get the new one. The others keep what they
   * show: one without a picture may be a creature nobody should recognize. Items of the
   * campaign are copies on the map, as they are on a sheet, and keep theirs.
   */
  async set(
    campaignId: string,
    kind: PictureKind,
    subjectId: string,
    upload: Buffer,
  ): Promise<void> {
    await this.requireKnown(campaignId, kind, subjectId);
    const before = await this.lookOnMap(campaignId, kind, subjectId);
    const key = { campaignId, kind, subjectId };
    await this.images.store(upload, kind === 'creatures' ? 'token' : 'whole', ({ row }) =>
      this.db.$transaction([
        this.db.image.create({ data: { ...row, campaignId } }),
        this.db.picture.upsert({
          where: { campaignId_kind_subjectId: key },
          create: { ...key, imageId: row.id },
          update: { imageId: row.id },
        }),
        ...(before ? [this.changeTokens(campaignId, kind, subjectId, before, row.id)] : []),
      ]),
    );
    await this.images.removeUnused(campaignId);
    this.tell(campaignId, kind, subjectId);
    if (before) this.tables.refreshBoard(campaignId);
  }

  /**
   * Back to the picture of the platform, with the tokens that showed the other one.
   * Without anything to go back to they keep it, as copies of an item do.
   */
  async remove(campaignId: string, kind: PictureKind, subjectId: string): Promise<void> {
    const before = await this.pictures.find(campaignId, kind, subjectId);
    if (!before) return kind === 'items' ? this.forgetOrigin(campaignId, subjectId) : undefined;
    await this.db.picture.deleteMany({ where: { campaignId, kind, subjectId } });
    const artwork =
      kind === 'creatures'
        ? await this.pictures.artworkOf(campaignId, subjectId)
        : ITEM_ARTWORK[subjectId];
    if (artwork) {
      await this.changeTokens(campaignId, kind, subjectId, before, artwork);
      this.tables.refreshBoard(campaignId);
    }
    await this.images.removeUnused(campaignId);
    this.tell(campaignId, kind, subjectId);
  }

  /** An item of the campaign stops looking like the one it was made from. */
  private async forgetOrigin(campaignId: string, id: string): Promise<void> {
    if (!z.uuid().safeParse(id).success) return;
    const where = { id, campaignId, basedOn: { not: null } };
    const { count } = await this.db.item.updateMany({ where, data: { basedOn: null } });
    if (count > 0) this.tables.refreshItem(campaignId, id);
  }

  /** What tokens of it show that follow every change; null when there are none. */
  private lookOnMap(campaignId: string, kind: PictureKind, id: string): Promise<string | null> {
    if (kind === 'creatures') return this.pictures.ofCreature(campaignId, id);
    if (!isOpenToPlayers(kind, id)) return Promise.resolve(null);
    return this.pictures.ofStack(campaignId, { item: id, quantity: 1, note: '' });
  }

  /** From one picture to another, for the tokens of a creature or an item of the SRD. */
  private changeTokens(
    campaignId: string,
    kind: PictureKind,
    id: string,
    before: string,
    after: string,
  ) {
    const subject =
      kind === 'creatures' ? creatureColumns(id) : { item: { path: ['item'], equals: id } };
    return this.db.token.updateMany({
      where: { ...subject, ...pictureColumns(before), scene: { campaignId } },
      data: pictureColumns(after),
    });
  }

  private tell(campaignId: string, kind: PictureKind, subjectId: string): void {
    this.tables.refreshPictures(campaignId, isOpenToPlayers(kind, subjectId));
  }

  private async requireKnown(
    campaignId: string,
    kind: PictureKind,
    subjectId: string,
  ): Promise<void> {
    if (!PictureSubject.safeParse(subjectId).success) throw refuse('not-found');
    const found =
      kind === 'creatures'
        ? await this.creatures.find(campaignId, subjectId)
        : z.uuid().safeParse(subjectId).success
          ? await this.items.find(campaignId, subjectId)
          : SRD_CATALOG[DEFAULT_LANGUAGE].item(subjectId);
    if (!found) throw refuse('not-found');
  }
}

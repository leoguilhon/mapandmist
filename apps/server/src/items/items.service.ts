import { randomUUID } from 'node:crypto';
import { Inject, Injectable } from '@nestjs/common';
import { DEFAULT_LANGUAGE, type Item } from '@app/dnd5e';
import { SRD_CATALOG } from '@app/dnd5e/compendium';
import { ITEMS_MAX, type CreatedItem, type NewItemInput } from '@app/shared';
import { z } from 'zod';
import { refuse } from '../http/errors.js';
import { PictureStore } from '../pictures/picture-store.js';
import { PicturesService } from '../pictures/pictures.service.js';
import { DATABASE, type Database } from '../store/database.js';
import { TableRooms } from '../tables/table-rooms.js';
import { ItemStore } from './item-store.js';

/**
 * The items a game master makes for a campaign. Callers check that the person is
 * the game master. Characters have copies, which no change here reaches.
 */
@Injectable()
export class ItemsService {
  constructor(
    @Inject(DATABASE) private readonly db: Database,
    @Inject(PicturesService) private readonly pictures: PicturesService,
    @Inject(PictureStore) private readonly looks: PictureStore,
    @Inject(ItemStore) private readonly items: ItemStore,
    @Inject(TableRooms) private readonly tables: TableRooms,
  ) {}

  /** A copy looks like the original until it gets a picture of its own. */
  async create(campaignId: string, { item, copyOf }: NewItemInput): Promise<CreatedItem> {
    if ((await this.db.item.count({ where: { campaignId } })) >= ITEMS_MAX) {
      throw refuse('limit-reached');
    }
    const basedOn = copyOf ? await this.srdOriginOf(campaignId, copyOf) : null;
    const imageId = copyOf && (await this.looks.find(campaignId, 'items', copyOf));
    const id = randomUUID();
    await this.db.$transaction([
      this.db.item.create({ data: { id, campaignId, name: item.name, item, basedOn } }),
      ...(imageId
        ? [this.db.picture.create({ data: { campaignId, kind: 'items', subjectId: id, imageId } })]
        : []),
    ]);
    this.tables.refreshItem(campaignId, id);
    if (imageId) this.tables.refreshPictures(campaignId, false);
    return { id };
  }

  /** The item of the SRD that something goes back to, if any. */
  private async srdOriginOf(campaignId: string, id: string): Promise<string | null> {
    if (SRD_CATALOG[DEFAULT_LANGUAGE].item(id)) return id;
    const own = z.uuid().safeParse(id).success && (await this.items.find(campaignId, id));
    if (!own) throw refuse('invalid-request');
    return own.basedOn;
  }

  async update(campaignId: string, id: string, item: Item): Promise<void> {
    const { count } = await this.db.item.updateMany({
      where: { id, campaignId },
      data: { name: item.name, item },
    });
    if (count === 0) throw refuse('not-found');
    this.tables.refreshItem(campaignId, id);
  }

  async remove(campaignId: string, id: string): Promise<void> {
    const { count } = await this.db.item.deleteMany({ where: { id, campaignId } });
    if (count === 0) throw refuse('not-found');
    await this.pictures.remove(campaignId, 'items', id);
    this.tables.refreshItem(campaignId, id);
  }
}

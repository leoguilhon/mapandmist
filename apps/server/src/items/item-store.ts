import { Inject, Injectable } from '@nestjs/common';
import { Item } from '@app/dnd5e';
import type { CampaignItem } from '@app/shared';
import type { Item as ItemRow } from '../generated/prisma/client.js';
import { DATABASE, type Database } from '../store/database.js';

function itemOf(row: ItemRow): CampaignItem {
  return { id: row.id, item: Item.parse(row.item), basedOn: row.basedOn };
}

/** Reads the items of a campaign for the live tables. */
@Injectable()
export class ItemStore {
  constructor(@Inject(DATABASE) private readonly db: Database) {}

  /** Every item made for the campaign, by name. */
  async list(campaignId: string): Promise<CampaignItem[]> {
    const rows = await this.db.item.findMany({
      where: { campaignId },
      orderBy: [{ name: 'asc' }, { id: 'asc' }],
    });
    return rows.map(itemOf);
  }

  async find(campaignId: string, id: string): Promise<CampaignItem | undefined> {
    const row = await this.db.item.findFirst({ where: { id, campaignId } });
    return row ? itemOf(row) : undefined;
  }
}

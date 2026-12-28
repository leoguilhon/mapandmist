import { Inject, Injectable } from '@nestjs/common';
import type { StoryPage } from '@app/shared';
import type { StoryPage as StoryPageRow } from '../generated/prisma/client.js';
import { DATABASE, type Database } from '../store/database.js';

export function pageOf({ id, chapter, title, text, sceneId, x, y }: StoryPageRow): StoryPage {
  return { id, chapter, title, text, place: sceneId === null ? null : { sceneId, x, y } };
}

/** Reads the story of a campaign for the live tables. */
@Injectable()
export class StoryStore {
  constructor(@Inject(DATABASE) private readonly db: Database) {}

  /** Every page, in the order of the story. */
  async list(campaignId: string): Promise<StoryPage[]> {
    const rows = await this.db.storyPage.findMany({
      where: { campaignId },
      orderBy: [{ position: 'asc' }, { createdAt: 'asc' }, { id: 'asc' }],
    });
    return rows.map(pageOf);
  }

  async find(campaignId: string, id: string): Promise<StoryPage | undefined> {
    const row = await this.db.storyPage.findFirst({ where: { id, campaignId } });
    return row ? pageOf(row) : undefined;
  }
}

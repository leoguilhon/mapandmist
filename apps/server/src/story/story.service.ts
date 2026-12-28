import { Inject, Injectable } from '@nestjs/common';
import {
  keepOnMap,
  PAGES_MAX,
  type CreatedItem,
  type StoryPageInput,
  type StoryPlace,
} from '@app/shared';
import { sceneOf } from '../boards/board-store.js';
import { refuse } from '../http/errors.js';
import { DATABASE, type Database } from '../store/database.js';
import { TableRooms } from '../tables/table-rooms.js';

/** Changes to the story of a campaign. Callers check that the person is the game master. */
@Injectable()
export class StoryService {
  constructor(
    @Inject(DATABASE) private readonly db: Database,
    @Inject(TableRooms) private readonly tables: TableRooms,
  ) {}

  /** A new page comes after the others of its chapter, or at the end. */
  async create(campaignId: string, input: StoryPageInput): Promise<CreatedItem> {
    const id = await this.db.$transaction(async (db) => {
      await db.$queryRaw`SELECT 1 FROM "Campaign" WHERE "id" = ${campaignId}::uuid FOR UPDATE`;
      const pages = await db.storyPage.findMany({
        where: { campaignId },
        orderBy: [{ position: 'asc' }, { createdAt: 'asc' }, { id: 'asc' }],
        select: { chapter: true, position: true },
      });
      if (pages.length >= PAGES_MAX) throw refuse('limit-reached');
      const last = pages.findLast(({ chapter }) => chapter === input.chapter) ?? pages.at(-1);
      const position = last ? last.position + 1 : 0;
      await db.storyPage.updateMany({
        where: { campaignId, position: { gte: position } },
        data: { position: { increment: 1 } },
      });
      return (await db.storyPage.create({ data: { ...input, campaignId, position } })).id;
    });
    this.tables.refreshStory(campaignId);
    return { id };
  }

  async update(campaignId: string, id: string, input: StoryPageInput): Promise<void> {
    const { count } = await this.db.storyPage.updateMany({
      where: { id, campaignId },
      data: input,
    });
    if (count === 0) throw refuse('not-found');
    this.tables.refreshPage(campaignId, id);
  }

  /** Puts the pin of a page on a map, or takes it away. */
  async setPlace(campaignId: string, id: string, place: StoryPlace | null): Promise<void> {
    const scene =
      place &&
      (await this.db.scene.findFirst({
        where: { id: place.sceneId, campaignId },
        include: { image: true },
      }));
    if (place && !scene) throw refuse('invalid-request');
    const { count } = await this.db.storyPage.updateMany({
      where: { id, campaignId },
      data:
        place && scene
          ? { sceneId: scene.id, ...middleOnMap(sceneOf(scene), place) }
          : { sceneId: null },
    });
    if (count === 0) throw refuse('not-found');
    this.tables.refreshPage(campaignId, id);
  }

  /** Refuses an order that misses a page, as when another one was added in the meantime. */
  async reorder(campaignId: string, pageIds: readonly string[]): Promise<void> {
    await this.db.$transaction(async (db) => {
      await db.$queryRaw`SELECT 1 FROM "Campaign" WHERE "id" = ${campaignId}::uuid FOR UPDATE`;
      const pages = await db.storyPage.findMany({ where: { campaignId }, select: { id: true } });
      const known = new Set(pages.map(({ id }) => id));
      const named = new Set(pageIds);
      if (named.size !== pageIds.length || named.size !== known.size) {
        throw refuse('invalid-request');
      }
      if (pageIds.some((id) => !known.has(id))) throw refuse('invalid-request');
      for (const [position, id] of pageIds.entries()) {
        await db.storyPage.update({ where: { id }, data: { position } });
      }
    });
    this.tables.refreshStory(campaignId);
  }

  async remove(campaignId: string, id: string): Promise<void> {
    const { count } = await this.db.storyPage.deleteMany({ where: { id, campaignId } });
    if (count === 0) throw refuse('not-found');
    this.tables.refreshStory(campaignId);
  }
}

/** Pins are placed by their middle, tokens by their corner. */
function middleOnMap(
  scene: Parameters<typeof keepOnMap>[0],
  { x, y }: { readonly x: number; readonly y: number },
) {
  const corner = keepOnMap(scene, 1, { x: x - 0.5, y: y - 0.5 });
  return { x: corner.x + 0.5, y: corner.y + 0.5 };
}

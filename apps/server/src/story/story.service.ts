import { Inject, Injectable } from '@nestjs/common';
import {
  PAGE_TEXT_MAX,
  PAGES_MAX,
  plain,
  relink,
  type ChapterNameInput,
  type CreatedItem,
  type StoryPageInput,
  type StoryPlace,
} from '@app/shared';
import { middleOnMap, sceneOf } from '../boards/board-store.js';
import type { Prisma } from '../generated/prisma/client.js';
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

  /** Links to the title it had follow it to the new one. */
  async update(campaignId: string, id: string, input: StoryPageInput): Promise<void> {
    const relinked = await this.db.$transaction(async (db) => {
      const before = await db.storyPage.findFirst({ where: { id, campaignId } });
      if (!before) throw refuse('not-found');
      await db.storyPage.update({ where: { id }, data: input });
      return relinkPages(db, campaignId, before.title, input.title);
    });
    if (relinked > 0) this.tables.refreshStory(campaignId);
    else this.tables.refreshPage(campaignId, id);
  }

  /** Into the name of another chapter, the two become one. */
  async renameChapter(campaignId: string, { chapter, name }: ChapterNameInput): Promise<void> {
    await this.db.$transaction(async (db) => {
      const { count } = await db.storyPage.updateMany({
        where: { campaignId, chapter },
        data: { chapter: name },
      });
      if (count === 0) throw refuse('not-found');
      await relinkPages(db, campaignId, chapter, name);
    });
    this.tables.refreshStory(campaignId);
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

/**
 * Leads the links of every page from a name that is gone to the new one, and says how many
 * pages that changed. While something else in the story has the old name, they stay with that.
 */
async function relinkPages(
  db: Prisma.TransactionClient,
  campaignId: string,
  before: string,
  now: string,
): Promise<number> {
  const old = plain(before);
  if (old === plain(now)) return 0;
  const pages = await db.storyPage.findMany({ where: { campaignId } });
  if (pages.some(({ title, chapter }) => [title, chapter].map(plain).includes(old))) return 0;
  let changed = 0;
  for (const { id, text } of pages) {
    const next = relink(text, before, now);
    if (next === text || next.length > PAGE_TEXT_MAX) continue;
    await db.storyPage.update({ where: { id }, data: { text: next } });
    changed += 1;
  }
  return changed;
}

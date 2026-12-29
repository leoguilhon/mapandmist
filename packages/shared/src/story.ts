import { z } from 'zod';

/**
 * The story of a campaign: what the game master reads while running it, in pages
 * grouped by chapter. The text has a small markup of its own, which the client
 * reads. Only the game master receives any of it.
 */

export const CHAPTER_NAME_MAX = 60;
export const PAGE_TITLE_MAX = 80;
export const PAGE_TEXT_MAX = 12_000;
export const PAGES_MAX = 200;

export const StoryPageInput = z.strictObject({
  /** Pages that share a chapter are listed under it; empty for none. */
  chapter: z.string().trim().max(CHAPTER_NAME_MAX),
  title: z.string().trim().min(1).max(PAGE_TITLE_MAX),
  text: z.string().trim().max(PAGE_TEXT_MAX),
});
export type StoryPageInput = z.infer<typeof StoryPageInput>;

/** Where on a map a page happens, in squares from the grid's origin, like the middle of a pin. */
export const StoryPlace = z.strictObject({ sceneId: z.uuid(), x: z.number(), y: z.number() });
export type StoryPlace = z.infer<typeof StoryPlace>;

export const StoryPlaceInput = z.strictObject({ place: StoryPlace.nullable() });
export type StoryPlaceInput = z.infer<typeof StoryPlaceInput>;

/** Every page of the campaign, in their new order. */
export const StoryOrderInput = z.strictObject({ pageIds: z.array(z.uuid()).max(PAGES_MAX) });
export type StoryOrderInput = z.infer<typeof StoryOrderInput>;

/** Gives a chapter another name, on every page that has it; the ones without one may get one. */
export const ChapterNameInput = z.strictObject({
  chapter: StoryPageInput.shape.chapter,
  name: z.string().trim().min(1).max(CHAPTER_NAME_MAX),
});
export type ChapterNameInput = z.infer<typeof ChapterNameInput>;

/** Without accents and capitals, so "dragao" finds "Dragão". */
export function plain(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

/** Whether a text can link to something by this name: [[name]] or [[name|other words]]. */
export const isLinkable = (name: string) => name !== '' && !/[[\]|]/.test(name);

/** The text with the links to a name leading to its new one, for whatever was renamed. */
export function relink(text: string, before: string, now: string): string {
  if (!isLinkable(before) || !isLinkable(now)) return text;
  const old = plain(before);
  return text.replace(/\[\[([^[\]|]+)(?=\||\]\])/g, (link, name: string) =>
    plain(name.trim()) === old ? `[[${now}` : link,
  );
}

export interface StoryPage extends StoryPageInput {
  readonly id: string;
  readonly place: StoryPlace | null;
}

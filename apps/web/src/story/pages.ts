import type { StoryPage } from '@app/shared';
import type { Pin } from '../board/board-view.js';

export interface Chapter {
  /** Empty for pages without one. */
  readonly name: string;
  readonly pages: readonly StoryPage[];
}

/** The pages under their chapters, in the order of the story. */
export function chaptersOf(pages: readonly StoryPage[]): Chapter[] {
  const chapters = new Map<string, StoryPage[]>();
  for (const page of pages) {
    const known = chapters.get(page.chapter);
    if (known) known.push(page);
    else chapters.set(page.chapter, [page]);
  }
  return [...chapters].map(([name, inside]) => ({ name, pages: inside }));
}

/** What is written on the pin of a page: "3" for "3. A cripta", "T" for "Taverna". */
export function pinLabel(title: string): string {
  return /^\d{1,3}(?!\d)/.exec(title)?.[0] ?? [...title][0]?.toUpperCase() ?? '';
}

export function pinsOf(pages: readonly StoryPage[], openId: string | undefined): Pin[] {
  return pages.flatMap(({ id, title, place }) =>
    place ? [{ id, title, label: pinLabel(title), ...place, isOpen: id === openId }] : [],
  );
}

type Step = -1 | 1;

/** The ids in their new order; undefined at the end of the way. */
export function movePage(
  pages: readonly StoryPage[],
  id: string,
  step: Step,
): string[] | undefined {
  const chapters = chaptersOf(pages);
  const moved = chapters.map((chapter) => swap(chapter.pages, (page) => page.id === id, step));
  if (!moved.some(Boolean)) return undefined;
  return chapters.flatMap((chapter, index) => moved[index] ?? chapter.pages).map((page) => page.id);
}

export function moveChapter(
  pages: readonly StoryPage[],
  name: string,
  step: Step,
): string[] | undefined {
  return swap(chaptersOf(pages), (chapter) => chapter.name === name, step)?.flatMap((chapter) =>
    chapter.pages.map((page) => page.id),
  );
}

/** The list with one item in the place of the next or the one before. */
function swap<Item>(
  items: readonly Item[],
  isIt: (item: Item) => boolean,
  step: Step,
): readonly Item[] | undefined {
  const from = items.findIndex(isIt);
  const [item, other] = [items[from], items[from + step]];
  if (!item || !other) return undefined;
  return items.with(from, other).with(from + step, item);
}

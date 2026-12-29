import { plain, type StoryPage } from '@app/shared';
import type { Bestiary } from '../bestiary/use-bestiary.js';
import type { Entry } from '../compendium/use-browsing.js';
import type { Compendium } from '../compendium/use-compendium.js';

interface Named {
  readonly id: string;
  readonly name: string;
  /** What the rules call it in the other language. */
  readonly otherName?: string;
}

interface Library {
  /** Only game masters have these. */
  readonly pages: readonly StoryPage[];
  readonly bestiary: Pick<Bestiary, 'creatures' | 'monsters'>;
  readonly compendium: Pick<Compendium, 'own' | 'srd'>;
}

interface Opens {
  readonly onPage: (pageId: string) => void;
  readonly onEntry: (entry: Entry) => void;
}

/**
 * Finds what a link in a text opens: a page of the story with that title, the first page of
 * a chapter with that name, or else a creature, an item or a spell with that name, the ones of the campaign before those
 * of the rules, and last the names in the other language, for texts written in it. What
 * a player may not see has no opener, and stays plain text.
 */
export function openerFor(
  { pages, bestiary, compendium: { own, srd } }: Library,
  { onPage, onEntry }: Opens,
): (name: string) => (() => void) | undefined {
  const read = () => {
    const openers = new Map<string, () => void>();
    const add = (name: string, open: () => void) => {
      const key = plain(name);
      if (!openers.has(key)) openers.set(key, open);
    };
    for (const { id, title } of pages) add(title, () => onPage(id));
    for (const { id, chapter } of pages) if (chapter) add(chapter, () => onPage(id));
    const shelves: readonly (readonly [Entry['shelf'], readonly Named[]])[] = [
      ['creatures', [...bestiary.creatures, ...(bestiary.monsters ?? [])]],
      ['items', [...own, ...(srd?.items ?? [])]],
      ['spells', srd?.spells ?? []],
    ];
    for (const [shelf, entries] of shelves) {
      for (const { id, name } of entries) add(name, () => onEntry({ shelf, id }));
    }
    for (const [shelf, entries] of shelves) {
      for (const { id, otherName } of entries) {
        if (otherName) add(otherName, () => onEntry({ shelf, id }));
      }
    }
    return openers;
  };
  // Over a thousand names, read only for a text that has links.
  let openers: ReturnType<typeof read> | undefined;
  return (name) => (openers ??= read()).get(plain(name));
}

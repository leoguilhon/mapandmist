import { useState } from 'react';
import type { BestiaryFilter } from '../bestiary/search.js';
import type { ItemFilter, SpellFilter } from './search.js';

export const SHELVES = ['creatures', 'items', 'spells'] as const;
export type Shelf = (typeof SHELVES)[number];

/** A creature, item or spell with a page of its own. */
export interface Entry {
  readonly shelf: Shelf;
  readonly id: string;
}

export interface Filters {
  readonly creatures: BestiaryFilter;
  readonly items: ItemFilter;
  readonly spells: SpellFilter;
}

const EVERYTHING: Filters = {
  creatures: { query: '', challenge: null, type: null },
  items: { query: '', category: null, rarity: null },
  spells: { query: '', level: null, caster: null },
};

export interface Browsing {
  /** The list on screen when no entry is open. */
  readonly shelf: Shelf;
  readonly showShelf: (shelf: Shelf) => void;
  readonly entry: Entry | undefined;
  /** The entry that was open before the list, to go on from there. */
  readonly lastId: string | undefined;
  readonly filters: Filters;
  readonly setFilters: (changes: Partial<Filters>) => void;
  /** Opens an entry from its list. */
  readonly open: (entry: Entry) => void;
  /** Opens an entry from outside the compendium, without passing by its list. */
  readonly jump: (entry: Entry) => void;
  /** Opens an entry from a link in another one. */
  readonly follow: (entry: Entry) => void;
  /** Whether going back leaves the compendium, as the entry on screen came from outside. */
  readonly isBackOutside: boolean;
  /** Returns to the entry that was open before, or to the list. */
  readonly back: () => void;
}

/** Where someone is in the compendium; it stays that way while the panel is closed. */
export function useBrowsing(first: Shelf): Browsing {
  const [shelf, setShelf] = useState(first);
  const [trail, setTrail] = useState<readonly Entry[]>([]);
  const [isFromOutside, setIsFromOutside] = useState(false);
  const [lastId, setLastId] = useState<string>();
  const [filters, setFilters] = useState(EVERYTHING);
  const entry = trail.at(-1);
  const start = (next: Entry, fromOutside: boolean) => {
    setShelf(next.shelf);
    setTrail([next]);
    setIsFromOutside(fromOutside);
  };
  return {
    shelf,
    showShelf: (next) => {
      setShelf(next);
      setTrail([]);
      setLastId(undefined);
    },
    entry,
    lastId,
    filters,
    setFilters: (changes) => {
      setFilters({ ...filters, ...changes });
      // From here on the focus belongs to the search.
      setLastId(undefined);
    },
    open: (next) => start(next, false),
    jump: (next) => start(next, true),
    follow: (next) => setTrail([...trail, next]),
    isBackOutside: isFromOutside && trail.length === 1,
    back: () => {
      setTrail(trail.slice(0, -1));
      setLastId(entry?.id);
    },
  };
}

import type { Library, SrdItem, SrdSpell } from './library.js';
import items from './srd-items.en.json' with { type: 'json' };
import spells from './srd-spells.en.json' with { type: 'json' };

/** The items and spells of the SRD, as the SRD writes them. */
export const LIBRARY: Library = {
  items: items as unknown as readonly SrdItem[],
  spells: spells as unknown as readonly SrdSpell[],
};

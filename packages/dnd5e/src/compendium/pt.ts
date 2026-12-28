import type { Library, SrdItem, SrdSpell } from './library.js';
import items from './srd-items.pt.json' with { type: 'json' };
import spells from './srd-spells.pt.json' with { type: 'json' };

/** The items and spells of the SRD, translated for this project, with distances in metres. */
export const LIBRARY: Library = {
  items: items as unknown as readonly SrdItem[],
  spells: spells as unknown as readonly SrdSpell[],
};

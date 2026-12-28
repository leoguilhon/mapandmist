import type { Catalog } from '../character-state.js';
import type { Item, ItemChoices } from '../items.js';
import type { Spell } from '../spells.js';

/** What every entry of the SRD 5.1 has, whatever its language (see SRD_ATTRIBUTION). */
export interface SrdEntry {
  /** Its English name in lowercase with hyphens, such as "acid-arrow". */
  readonly id: string;
  /** What it is called in the other language. */
  readonly otherName: string;
}

export type SrdSpell = Spell & SrdEntry;
/** A magic item may leave something open, such as which sword it is. */
export type SrdItem = Item & SrdEntry & { readonly choices?: ItemChoices };

/** The items and spells of the SRD in one language. */
export interface Library {
  /** First the ordinary ones, as in the tables of equipment, then the magic ones. */
  readonly items: readonly SrdItem[];
  readonly spells: readonly SrdSpell[];
}

/** Looks things up in a library by their ids. */
export function catalogOf({ items, spells }: Library): Catalog {
  const itemsById = new Map(items.map((item) => [item.id, item]));
  const spellsById = new Map(spells.map((spell) => [spell.id, spell]));
  return { item: (id) => itemsById.get(id), spell: (id) => spellsById.get(id) };
}

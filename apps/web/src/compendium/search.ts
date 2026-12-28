import type { Caster, Item, ItemCategory, ItemChoices, Rarity } from '@app/dnd5e';
import type { SrdSpell } from '@app/dnd5e/compendium';
import { matches } from '../text/plain.js';

/** An item of the campaign or of the SRD, of which only the last ones have more to say. */
export type ListedItem = Item & {
  readonly id: string;
  /** In the other language. */
  readonly otherName?: string;
  readonly choices?: ItemChoices;
};

export interface ItemFilter {
  readonly query: string;
  /** Null for any. */
  readonly category: ItemCategory | null;
  /** "none" for what is not magic. */
  readonly rarity: Rarity | 'none' | null;
}

export interface SpellFilter {
  readonly query: string;
  readonly level: number | null;
  readonly caster: Caster | null;
}

export function filterItems(
  items: readonly ListedItem[],
  { query, category, rarity }: ItemFilter,
): ListedItem[] {
  return items.filter((item) => {
    if (category !== null && item.category !== category) return false;
    if (rarity !== null && (item.rarity ?? 'none') !== rarity) return false;
    return matches(query, item.name, item.otherName ?? '');
  });
}

export function filterSpells(
  spells: readonly SrdSpell[],
  { query, level, caster }: SpellFilter,
): SrdSpell[] {
  return spells.filter((spell) => {
    if (level !== null && spell.level !== level) return false;
    if (caster !== null && !spell.classes.includes(caster)) return false;
    return matches(query, spell.name, spell.otherName);
  });
}

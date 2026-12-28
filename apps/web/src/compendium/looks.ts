import type { ListedItem } from './search.js';

/** Longsword, shortsword, greatsword, rapier and scimitar. */
const SWORDS = 5;

/**
 * Whose picture an item shows once what it is made of was chosen. A magic sword or axe
 * looks like itself, whichever kind it is; what can be any weapon or armor looks like
 * the one that was chosen.
 */
export function lookOf({ id, category, choices }: ListedItem, baseId: string | undefined): string {
  if (!choices || !baseId) return id;
  const { length } = choices.bases;
  const isItself = length === 1 || (category === 'weapon' && length <= SWORDS);
  return isItself ? id : baseId;
}

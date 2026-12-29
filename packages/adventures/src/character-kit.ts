import type { ReadyItem, ReadySpell } from './ready-campaign.js';

/** Short ways to write what a ready character has. */

export const worn = (...ids: string[]): ReadyItem[] => ids.map((id) => ({ id, equipped: true }));
export const carried = (...ids: string[]): ReadyItem[] => ids.map((id) => ({ id }));
export const spells = (prepared: boolean, ...ids: string[]): ReadySpell[] =>
  ids.map((id) => ({ id, prepared }));

/** Two slots of the first level, as every full spellcaster starts with. */
export const FIRST_SLOTS = [2, 0, 0, 0, 0, 0, 0, 0, 0];
export const NO_SLOTS = FIRST_SLOTS.map(() => 0);

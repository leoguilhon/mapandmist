import type { Say } from './in-each-language.js';
import type { ReadyLoot } from './ready-campaign.js';

/** The ordinary potion, noted as the compendium does so that they add up on a sheet. */
export const healing = (say: Say): Pick<ReadyLoot, 'item' | 'note'> => ({
  item: 'potion-of-healing',
  note: say('Healing: 2d4 + 2', 'Cura: 2d4 + 2'),
});

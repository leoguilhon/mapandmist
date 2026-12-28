import type { ReadyPage } from '../ready-campaign.js';

/** Where the pages with a pin are on the maps. */
export const PLACES = {
  river: { scene: 'mill', at: [22, 10.6] },
  house: { scene: 'mill', at: [6.6, 8.8] },
  mill: { scene: 'mill', at: [16, 10.7] },
  cellar: { scene: 'under-the-mill', at: [4.6, 5.6] },
  gallery: { scene: 'under-the-mill', at: [15.5, 5.2] },
  cell: { scene: 'under-the-mill', at: [24.5, 5.6] },
  dormitory: { scene: 'under-the-mill', at: [5.6, 12.4] },
  door: { scene: 'under-the-mill', at: [20.5, 15.4] },
} satisfies Record<string, ReadyPage['place']>;

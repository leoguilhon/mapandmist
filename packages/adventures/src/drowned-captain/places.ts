import type { ReadyPage } from '../ready-campaign.js';

/** Where the pages with a pin are on the maps. */
export const PLACES = {
  inn: { scene: 'crooked-octopus', at: [13.6, 6.7] },
  crabs: { scene: 'crooked-octopus', at: [7.2, 18.2] },
  barrel: { scene: 'crooked-octopus', at: [23, 7.4] },
  mouth: { scene: 'whistling-cave', at: [16.2, 5.4] },
  store: { scene: 'whistling-cave', at: [25.2, 5] },
  pool: { scene: 'whistling-cave', at: [22.6, 13.2] },
  office: { scene: 'whistling-cave', at: [29, 12.6] },
  boarding: { scene: 'side-by-side', at: [14, 10.1] },
  cabin: { scene: 'side-by-side', at: [8.4, 4.4] },
  beach: { scene: 'uncharted-island', at: [8.2, 9] },
  lizards: { scene: 'uncharted-island', at: [18.4, 7.6] },
  wick: { scene: 'uncharted-island', at: [18.6, 16.9] },
  dig: { scene: 'uncharted-island', at: [28.4, 14.4] },
  shells: { scene: 'uncharted-island', at: [27.6, 6] },
  reef: { scene: 'drowned-town', at: [6.6, 10.6] },
  square: { scene: 'drowned-town', at: [17, 9.4] },
  hall: { scene: 'drowned-town', at: [17.4, 5.3] },
  temple: { scene: 'drowned-town', at: [29.3, 8.4] },
  grave: { scene: 'drowned-town', at: [29.7, 18] },
  cavern: { scene: 'drowned-cavern', at: [6.4, 10.2] },
  hold: { scene: 'drowned-cavern', at: [23.2, 18.8] },
  deck: { scene: 'drowned-cavern', at: [15.6, 7.6] },
} satisfies Record<string, ReadyPage['place']>;

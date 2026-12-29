import type { ReadyPage } from '../ready-campaign.js';

/** Where the pages with a pin are on the maps. */
export const PLACES = {
  feast: { scene: 'copper-kettle', at: [7.4, 12.6] },
  stable: { scene: 'copper-kettle', at: [22.4, 11.9] },
  drumhouse: { scene: 'copper-kettle', at: [27.4, 2.6] },
  huts: { scene: 'frozen-lake', at: [14.9, 4.4] },
  den: { scene: 'frozen-lake', at: [15, 18.6] },
  barge: { scene: 'frozen-lake', at: [26.6, 10.4] },
  guests: { scene: 'barrow', at: [12.6, 11] },
  smithy: { scene: 'barrow', at: [14.4, 2.2] },
  bowls: { scene: 'barrow', at: [18.9, 19.4] },
  hilda: { scene: 'barrow', at: [28, 13.4] },
  customs: { scene: 'troll-bridge', at: [8.6, 8.4] },
  toll: { scene: 'troll-bridge', at: [17.4, 11] },
  goats: { scene: 'troll-bridge', at: [26.2, 5.4] },
  mumble: { scene: 'troll-bridge', at: [27.2, 15.6] },
  gate: { scene: 'glacier-caves', at: [4, 12.8] },
  kennel: { scene: 'glacier-caves', at: [14.8, 7.6] },
  kitchen: { scene: 'glacier-caves', at: [15.6, 14.2] },
  cells: { scene: 'glacier-caves', at: [25.2, 7.8] },
  mammoth: { scene: 'glacier-caves', at: [26.6, 16.6] },
  hall: { scene: 'jarls-hall', at: [7.4, 12] },
  terrace: { scene: 'jarls-hall', at: [28.8, 12] },
} satisfies Record<string, ReadyPage['place']>;

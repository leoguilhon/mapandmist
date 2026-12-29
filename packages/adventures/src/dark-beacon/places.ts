import type { ReadyPage } from '../ready-campaign.js';

/** Where the pages with a pin are on the map. */
export const PLACES = {
  yard: { scene: 'beacon', at: [11.5, 15.5] },
  stable: { scene: 'beacon', at: [6.6, 14.4] },
  hall: { scene: 'beacon', at: [8, 11.4] },
  cellar: { scene: 'beacon', at: [18.4, 14.3] },
  crypt: { scene: 'beacon', at: [22.9, 15] },
  lamp: { scene: 'beacon', at: [19.9, 6.6] },
} satisfies Record<string, ReadyPage['place']>;

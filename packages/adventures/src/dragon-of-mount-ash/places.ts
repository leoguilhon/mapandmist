import type { ReadyPage } from '../ready-campaign.js';

/** Where the pages with a pin are on the maps. */
export const PLACES = {
  tavern: { scene: 'tavern', at: [9.6, 8.9] },
  cellar: { scene: 'tavern', at: [25, 10.3] },
  mouth: { scene: 'goblin-cave', at: [10.4, 11.4] },
  camp: { scene: 'goblin-cave', at: [21.4, 6.2] },
  cages: { scene: 'goblin-cave', at: [19.6, 15.6] },
  grolk: { scene: 'goblin-cave', at: [27.6, 10] },
  dead: { scene: 'crypt', at: [14, 12.4] },
  kings: { scene: 'crypt', at: [14, 5.2] },
  charnel: { scene: 'crypt', at: [13.8, 20.4] },
  tomb: { scene: 'crypt', at: [24.4, 9.6] },
  gate: { scene: 'mountain-gate', at: [9.6, 10.6] },
  ogre: { scene: 'mountain-gate', at: [15.6, 19] },
  chief: { scene: 'mountain-gate', at: [26.6, 10.5] },
  kobolds: { scene: 'dragon-lair', at: [5.3, 7.8] },
  lair: { scene: 'dragon-lair', at: [22.8, 12.3] },
} satisfies Record<string, ReadyPage['place']>;

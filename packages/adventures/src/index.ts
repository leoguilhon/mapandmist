import type { Language } from '@app/dnd5e';
import { BURIED_SUN } from './buried-sun/index.js';
import { DARK_BEACON } from './dark-beacon/index.js';
import { DRAGON_OF_MOUNT_ASH } from './dragon-of-mount-ash/index.js';
import { DROWNED_CAPTAIN } from './drowned-captain/index.js';
import { EIGHTH_BRIDGE_WALTZ } from './eighth-bridge-waltz/index.js';
import { ENDLESS_WINTER } from './endless-winter/index.js';
import { HEART_OF_THE_OLDWOOD } from './heart-of-the-oldwood/index.js';
import type { ReadyCampaign, ReadyCharacter } from './ready-campaign.js';
import { WINDLESS_MILL } from './windless-mill/index.js';

export type * from './ready-campaign.js';

/** The campaigns to choose from, in the order they are offered. */
export const READY_CAMPAIGNS: Readonly<Record<Language, readonly ReadyCampaign[]>> = {
  en: [
    DARK_BEACON.en,
    EIGHTH_BRIDGE_WALTZ.en,
    WINDLESS_MILL.en,
    DRAGON_OF_MOUNT_ASH.en,
    ENDLESS_WINTER.en,
    HEART_OF_THE_OLDWOOD.en,
    BURIED_SUN.en,
    DROWNED_CAPTAIN.en,
  ],
  pt: [
    DARK_BEACON.pt,
    EIGHTH_BRIDGE_WALTZ.pt,
    WINDLESS_MILL.pt,
    DRAGON_OF_MOUNT_ASH.pt,
    ENDLESS_WINTER.pt,
    HEART_OF_THE_OLDWOOD.pt,
    BURIED_SUN.pt,
    DROWNED_CAPTAIN.pt,
  ],
};

/** Everyone they offer to play, once each. Their `look` tells them apart. */
export const readyCharacters = (language: Language): readonly ReadyCharacter[] => [
  ...new Set(READY_CAMPAIGNS[language].flatMap(({ characters }) => characters)),
];

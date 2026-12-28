import type { Language } from '@app/dnd5e';
import { DRAGON_OF_MOUNT_ASH } from './dragon-of-mount-ash/index.js';
import type { ReadyCampaign } from './ready-campaign.js';
import { WINDLESS_MILL } from './windless-mill/index.js';

export type * from './ready-campaign.js';

/** The campaigns to choose from, in the order they are offered. */
export const READY_CAMPAIGNS: Readonly<Record<Language, readonly ReadyCampaign[]>> = {
  en: [WINDLESS_MILL.en, DRAGON_OF_MOUNT_ASH.en],
  pt: [WINDLESS_MILL.pt, DRAGON_OF_MOUNT_ASH.pt],
};

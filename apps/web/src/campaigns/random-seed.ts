import { COVER_SEED_MAX } from '@app/shared';

/** Draws another map for the cover of a campaign. */
export const randomSeed = () => Math.floor(Math.random() * (COVER_SEED_MAX + 1));

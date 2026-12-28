import type { CoverBiome } from './campaign.js';

/** Campaigns that come with everything to be played: choosing one makes a copy of it. */

/** What a game master reads before choosing one. */
export interface ReadyCampaignSummary {
  readonly id: string;
  readonly name: string;
  /** What it is about, for the game master: it may tell what the players must not know. */
  readonly summary: string;
  readonly coverBiome: CoverBiome;
  readonly coverSeed: number;
  /** Character levels it starts and ends with. */
  readonly levels: readonly [first: number, last: number];
  readonly players: readonly [fewest: number, most: number];
  /** How many evenings it usually takes. */
  readonly sessions: readonly [fewest: number, most: number];
  readonly chapters: readonly string[];
  readonly maps: readonly { readonly id: string; readonly name: string }[];
  readonly pageCount: number;
  readonly characters: readonly string[];
}

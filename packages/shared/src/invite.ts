import type { CoverBiome, RuleSystem } from './campaign.js';

/** What anyone holding an invite link learns before joining. */
export interface InvitePreview {
  readonly campaignName: string;
  readonly gameMaster: string;
  readonly system: RuleSystem;
  readonly coverBiome: CoverBiome;
  readonly coverSeed: number;
}

export interface JoinedCampaign {
  readonly campaignId: string;
}

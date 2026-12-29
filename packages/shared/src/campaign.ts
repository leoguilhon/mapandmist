import { z } from 'zod';
import type { Looks } from './profile.js';

export const CAMPAIGN_NAME_MAX = 60;
export const CAMPAIGN_DESCRIPTION_MAX = 600;
export const COVER_SEED_MAX = 2_147_483_647;

/** Rule systems a campaign can use. Only D&D 5e for now; each campaign records its own. */
export const RULE_SYSTEMS = ['dnd5e'] as const;
export type RuleSystem = (typeof RULE_SYSTEMS)[number];

/** Terrain of the generated map that covers a campaign. */
export const COVER_BIOMES = ['forest', 'desert', 'ice', 'volcanic', 'coast', 'underdark'] as const;
export type CoverBiome = (typeof COVER_BIOMES)[number];

export const CampaignInput = z.strictObject({
  name: z.string().trim().min(1).max(CAMPAIGN_NAME_MAX),
  description: z.string().trim().max(CAMPAIGN_DESCRIPTION_MAX),
  coverBiome: z.enum(COVER_BIOMES),
  /** The same seed and biome always draw the same map. */
  coverSeed: z.int().min(0).max(COVER_SEED_MAX),
  /** Whether players may bring characters they keep on their profile. */
  acceptsSaved: z.boolean(),
});
export type CampaignInput = z.infer<typeof CampaignInput>;

export type CampaignRole = 'gm' | 'player';

export interface CampaignSummary {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly system: RuleSystem;
  readonly coverBiome: CoverBiome;
  readonly coverSeed: number;
  /** The picture in place of the generated cover, or null for that one. */
  readonly coverId: string | null;
  readonly acceptsSaved: boolean;
  /** The role of the person asking. */
  readonly role: CampaignRole;
  /** Everyone at its table, or only its author without one. */
  readonly memberCount: number;
  /** The table that plays it or keeps it for later. */
  readonly table: { readonly id: string; readonly name: string; readonly plays: boolean } | null;
  /** ISO 8601. */
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface CampaignMember extends Looks {
  readonly userId: string;
  readonly displayName: string;
  readonly role: CampaignRole;
}

export interface CampaignDetail extends CampaignSummary {
  /** The people of its table, who can have characters in it. */
  readonly members: readonly CampaignMember[];
}

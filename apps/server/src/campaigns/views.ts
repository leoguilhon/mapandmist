import type {
  CampaignCard,
  CampaignMember,
  CampaignRole,
  CampaignTeaser,
  CoverBiome,
  RuleSystem,
} from '@app/shared';
import type { Campaign, User } from '../generated/prisma/client.js';
import { looksOf } from '../profiles/looks.js';

export function cardOf(campaign: Campaign): CampaignCard {
  const { id, name, description, system, coverBiome, coverSeed, coverImageId } = campaign;
  return {
    ...{ id, name, description, coverSeed },
    system: system as RuleSystem,
    coverBiome: coverBiome as CoverBiome,
    coverId: coverImageId,
  };
}

/** What people outside its table may know of a campaign; its picture, only at a public one. */
export function teaserOf(campaign: Campaign, isPublic: boolean): CampaignTeaser {
  const { id: _id, description: _description, coverId, ...teaser } = cardOf(campaign);
  return { ...teaser, coverId: isPublic ? coverId : null };
}

/** Someone as the others of a table see them. */
export function memberOf({ user, role }: { user: User; role: CampaignRole }): CampaignMember {
  return { userId: user.id, displayName: user.displayName, role, ...looksOf(user) };
}

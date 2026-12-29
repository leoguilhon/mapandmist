import type { CampaignCard } from '@app/shared';
import { TABLE_ART } from '../brand/art.js';
import { CampaignCover } from '../campaigns/CampaignCover.js';

/** The cover of what a table plays, or an empty table. */
export function TableCover({
  campaign,
}: {
  readonly campaign: Pick<CampaignCard, 'coverBiome' | 'coverSeed' | 'coverId'> | null;
}) {
  if (!campaign) return <img className="cover-map" src={TABLE_ART} alt="" />;
  return <CampaignCover campaign={campaign} />;
}

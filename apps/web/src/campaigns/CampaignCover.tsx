import type { CampaignCard } from '@app/shared';
import { api } from '../api.js';
import { CoverMap } from '../map/CoverMap.js';

interface CampaignCoverProps {
  readonly campaign: Pick<CampaignCard, 'coverBiome' | 'coverSeed' | 'coverId'>;
}

/** The picture its game master chose, or the map drawn for it. */
export function CampaignCover({ campaign }: CampaignCoverProps) {
  const { coverBiome, coverSeed, coverId } = campaign;
  if (coverId) return <img className="cover-map" src={api.imageUrl(coverId)} alt="" />;
  return <CoverMap biome={coverBiome} seed={coverSeed} />;
}

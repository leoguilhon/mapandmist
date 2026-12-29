import { useRef } from 'react';
import { api } from '../api.js';
import { randomSeed } from '../campaigns/random-seed.js';

/** What a table is going to play, as chosen in a list. */
export interface CampaignPick {
  readonly value: '' | 'new' | `own:${string}` | `ready:${string}`;
  /** What a new campaign is called. */
  readonly newName: string;
}

async function campaignOf({ value, newName }: CampaignPick): Promise<string | null> {
  if (value === '') return null;
  if (value.startsWith('own:')) return value.slice('own:'.length);
  if (value.startsWith('ready:')) {
    return (await api.startReadyCampaign(value.slice('ready:'.length))).id;
  }
  const { id } = await api.createCampaign({
    ...{ name: newName, description: '', acceptsSaved: false },
    ...{ coverBiome: 'forest', coverSeed: randomSeed() },
  });
  return id;
}

/**
 * Gives the campaign of a choice, making it first when it is a new or a ready one. Trying
 * again after a failure does not make it twice.
 */
export function useMadeCampaign() {
  const made = useRef<CampaignPick & { readonly id: string | null }>(undefined);
  return async (pick: CampaignPick): Promise<string | null> => {
    const before = made.current;
    if (before?.value === pick.value && before.newName === pick.newName) return before.id;
    const id = await campaignOf(pick);
    made.current = { ...pick, id };
    return id;
  };
}

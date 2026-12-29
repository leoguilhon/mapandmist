import type { CharacterChange, LevelUp } from '@app/dnd5e';
import type { Crop, LevelGain } from '@app/shared';
import { api } from '../api.js';
import type { PortraitChoice } from './PortraitPicker.js';

/** What a sheet asks of the server, for a character of a campaign or one at home. */
export interface CharacterCalls {
  readonly levelUp: (choice: LevelUp) => Promise<LevelGain>;
  readonly setPortrait: (choice: PortraitChoice) => Promise<void>;
  readonly cropPortrait: (crop: Crop) => Promise<void>;
  readonly removePortrait: () => Promise<void>;
}

export const callsInCampaign = (campaignId: string, id: string): CharacterCalls => ({
  levelUp: (choice) => api.levelUp(campaignId, id, choice),
  setPortrait: (choice) => api.setPortrait(campaignId, id, choice),
  cropPortrait: (crop) => api.cropPortrait(campaignId, id, crop),
  removePortrait: () => api.removePortrait(campaignId, id),
});

/** Nobody tells the page about changes made at home, so it asks again after each one. */
export function callsAtHome(id: string, onChanged: () => Promise<void>) {
  const then = async <T>(work: Promise<T>): Promise<T> => {
    const done = await work;
    await onChanged();
    return done;
  };
  return {
    levelUp: (choice) => then(api.levelUpAtHome(id, choice)),
    setPortrait: (choice) => then(api.setHomePortrait(id, choice)),
    cropPortrait: (crop) => then(api.cropHomePortrait(id, crop)),
    removePortrait: () => then(api.removeHomePortrait(id)),
    change: (change: CharacterChange) => then(api.changeHomeCharacter(id, change)),
  } satisfies CharacterCalls & Record<string, unknown>;
}

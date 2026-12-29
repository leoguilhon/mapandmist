import { isInFog, type Scene, type Token } from '@app/shared';

/** The campaigns whose game master sees the map as a player does, to play it alone. */
const keyOf = (campaignId: string) => `player-view:${campaignId}`;

export function readPlayerView(campaignId: string): boolean {
  try {
    return localStorage.getItem(keyOf(campaignId)) !== null;
  } catch {
    // Storage may be turned off in the browser.
    return false;
  }
}

export function keepPlayerView(campaignId: string, on: boolean): void {
  try {
    if (on) localStorage.setItem(keyOf(campaignId), 'on');
    else localStorage.removeItem(keyOf(campaignId));
  } catch {
    // It lasts as long as the page, then.
  }
}

/**
 * What a player would not know of. Whoever plays alone never loses a character in the fog, but
 * those they did not choose stay hidden.
 */
export function isSurprise(scene: Pick<Scene, 'grid' | 'fog'>, token: Token): boolean {
  return token.hidden || (token.characterId === null && isInFog(scene, token));
}

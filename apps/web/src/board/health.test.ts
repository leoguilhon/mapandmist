import { fullHealth, newSheet, newState } from '@app/dnd5e';
import type { Character, Token } from '@app/shared';
import { describe, expect, it } from 'vitest';
import { healthOf, inputOf } from './health.js';

const sheet = { ...newSheet(), maxHitPoints: 12 };
const KIRA: Character = {
  id: 'kira',
  name: 'Kira',
  ownerId: null,
  offered: false,
  sheet,
  state: { ...newState(sheet), hitPoints: 5 },
  portrait: null,
};
const TOKEN: Token = {
  ...{ id: 'token', name: 'Goblin', x: 0, y: 0, size: 1, color: '#ff7d5c', imageId: null },
  ...{ ownerId: null, hidden: false, characterId: null, initiativeBonus: 2 },
  symbol: 'humanoid',
  creatureId: 'goblin',
  health: fullHealth(7),
  ...{ item: null, takeable: null, coins: null, open: null, insideId: null },
};

describe('hit points of a token', () => {
  it('are its own or the ones of its character', () => {
    expect(healthOf(TOKEN, [KIRA])?.maximum).toBe(7);
    const kira = { ...TOKEN, creatureId: null, health: null, characterId: 'kira' };
    expect(healthOf(kira, [KIRA])).toEqual({ hitPoints: 5, temporary: 0, maximum: 12 });
    expect(healthOf(kira, undefined)).toBeUndefined();
    expect(healthOf({ ...kira, characterId: null }, [KIRA])).toBeUndefined();
  });

  it('go back to the server as the maximum', () => {
    const input = inputOf(TOKEN);
    expect(input).toMatchObject({ creatureId: 'goblin', maxHitPoints: 7, initiativeBonus: 2 });
    expect(input).not.toHaveProperty('health');
    expect(input).not.toHaveProperty('id');
    expect(inputOf({ ...TOKEN, health: null }).maxHitPoints).toBeNull();
    // Open or closed, a chest is still one.
    expect(input.holds).toBe(false);
    expect(inputOf({ ...TOKEN, open: false }).holds).toBe(true);
  });
});

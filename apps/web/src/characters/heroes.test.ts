import { newSheet, newState } from '@app/dnd5e';
import { heroOf, type Character } from '@app/shared';
import { describe, expect, it } from 'vitest';
import { heroesFor, mustChoose } from './heroes.js';

const character = (id: string, changes: Partial<Character> = {}): Character => ({
  ...{ id, name: id, ownerId: null, offered: false, portrait: null },
  ...{ sheet: newSheet(), state: newState(newSheet()) },
  ...changes,
});

describe('choosing a character', () => {
  const offered = character('Dandara', { offered: true });
  const own = character('Kira', { ownerId: 'me' });
  const loose = character('Anselmo');

  it('shows a game master also those that are nobody’s', () => {
    const heroes = [heroOf(offered)];
    const everyone = [offered, own, loose];
    expect(heroesFor(heroes, [own], false).map(({ id }) => id)).toEqual(['Dandara']);
    expect(heroesFor(heroes, everyone, true).map(({ id }) => id)).toEqual(['Dandara', 'Anselmo']);
  });

  it('is asked of who has no character, once that is known', () => {
    expect(mustChoose('me', undefined, [])).toBe(false);
    expect(mustChoose('me', [], undefined)).toBe(false);
    expect(mustChoose('me', [offered], [])).toBe(true);
    expect(mustChoose('me', [own], [])).toBe(false);
  });
});

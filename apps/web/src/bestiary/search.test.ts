import type { Language } from '@app/dnd5e';
import { SRD_MONSTERS } from '@app/dnd5e/monsters';
import { describe, expect, it } from 'vitest';
import { filterCreatures, type BestiaryFilter } from './search.js';

const find = (filter: Partial<BestiaryFilter>, language: Language = 'en') =>
  filterCreatures(SRD_MONSTERS[language], {
    query: '',
    challenge: null,
    type: null,
    ...filter,
  }).map(({ id }) => id);

describe('search in the bestiary', () => {
  it('ignores accents, capitals and the order of the words', () => {
    expect(find({ query: 'red DRAGON adult' })).toEqual(['adult-red-dragon']);
    expect(find({ query: 'vermelho DRAGAO adulto' }, 'pt')).toEqual(['adult-red-dragon']);
  });

  it('finds the name in the other language too', () => {
    expect(find({ query: 'owlbear' }, 'pt')).toEqual(['owlbear']);
    expect(find({ query: 'carniçal' })).toContain('ghoul');
  });

  it('narrows by challenge and type', () => {
    const found = find({ challenge: '1/4', type: 'humanoid' });
    expect(found).toContain('goblin');
    expect(found).not.toContain('orc');
    expect(find({})).toHaveLength(SRD_MONSTERS.en.length);
    expect(find({ query: 'xyz' })).toEqual([]);
  });
});

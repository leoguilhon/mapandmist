import { HERO_ARTWORK } from '@app/artwork/heroes';
import { describe, expect, it } from 'vitest';
import { en } from '../copy/en.js';
import { pt } from '../copy/pt.js';

describe('the suggested portraits', () => {
  it.each([
    ['English', en],
    ['Portuguese', pt],
  ])('are all named in %s', (_, { portrait }) => {
    expect(Object.keys(portrait.looks).toSorted()).toEqual(Object.keys(HERO_ARTWORK).toSorted());
  });
});

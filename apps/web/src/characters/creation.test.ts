import { CLASS_IDS } from '@app/dnd5e';
import { SRD_CATALOG } from '@app/dnd5e/compendium';
import { mayCreate, RACE_IDS, suggest } from '@app/dnd5e/creation';
import { HERO_ARTWORK } from '@app/artwork/heroes';
import { describe, expect, it } from 'vitest';
import {
  lookOfClass,
  lookOfRace,
  mayMove,
  suggestedPortrait,
  withBackground,
  withClass,
  withRace,
  withScores,
} from './creation.js';

const isAllowed = (choice: Parameters<typeof mayCreate>[0]) => mayCreate(choice, SRD_CATALOG.en);

describe('the steps of a new character', () => {
  it('stay within the rules when someone goes back and changes their mind', () => {
    for (const race of RACE_IDS)
      for (const classId of CLASS_IDS) {
        const start = suggest('half-elf', 'wizard');
        expect(isAllowed(withRace(withClass(start, classId), race))).toBe(true);
        expect(isAllowed(withClass(withRace(start, race), classId))).toBe(true);
        expect(isAllowed(withBackground(withRace(start, race), 'hunter'))).toBe(true);
      }
  });

  it('prepare as many spells as the scores allow', () => {
    const cleric = suggest('human', 'cleric');
    expect(cleric.spells).toHaveLength(4);
    const lower = withScores(cleric, { scores: { ...cleric.scores, wisdom: 8 } });
    expect(lower.spells).toHaveLength(1);
    expect(withScores(lower, { scores: cleric.scores })).toEqual(cleric);
    const own = { ...cleric, spells: ['command', 'bane', 'sanctuary', 'detect-magic'] };
    const fewer = withScores(own, { scores: { ...cleric.scores, wisdom: 12 } });
    expect(fewer.spells).toEqual(['command', 'bane']);
    expect(isAllowed(fewer)).toBe(true);
  });

  it('spend no more points than there are', () => {
    const cleric = suggest('human', 'cleric');
    expect(mayMove(cleric, 'wisdom', 1)).toBe(false);
    expect(mayMove(cleric, 'strength', 1)).toBe(false);
    expect(mayMove(cleric, 'strength', -1)).toBe(true);
    expect(mayMove(cleric, 'intelligence', -1)).toBe(false);
  });

  it('have a picture for every race and class', () => {
    for (const race of RACE_IDS) expect(HERO_ARTWORK[lookOfRace(race)], race).toBeDefined();
    for (const id of CLASS_IDS) expect(HERO_ARTWORK[lookOfClass(id)], id).toBeDefined();
    expect(suggestedPortrait(suggest('hill-dwarf', 'cleric'))).toMatchObject({
      look: 'dwarf-cleric',
    });
    expect(suggestedPortrait(suggest('half-orc', 'wizard'))).toMatchObject({
      look: 'half-orc-barbarian',
    });
  });
});

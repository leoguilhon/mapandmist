import { describe, expect, it } from 'vitest';
import {
  CLASS_IDS,
  CLASSES,
  classOf,
  gainsExpertise,
  improvesAbilities,
  levelUp,
  mayLevelUp,
  pathSpellsAt,
  racialHitPoints,
  spellGains,
  withFeature,
  type ClassId,
  type LevelUp,
} from './classes.js';
import { featuresAt, pathTitles } from './class-features.js';
import { SRD_CATALOG } from './compendium/index.js';
import { LANGUAGES } from './language.js';
import { LEVEL_MAX, newSheet, NOTES_MAX, Sheet, SHORT_TEXT_MAX } from './sheet.js';
import { classSlots } from './spells.js';

const choice = (changes: Partial<LevelUp> = {}): LevelUp => ({
  ...{ from: 1, classId: 'cleric', hitDie: 8, rolls: false, bonus: 0, rests: false },
  ...{ increases: [], expertise: [], spells: [], notes: '' },
  ...changes,
});
const sheet = (changes: Partial<Sheet> = {}): Sheet => ({ ...newSheet(), ...changes });
const abilities = { ...newSheet().abilities };
const slots = (...counts: number[]) => [...counts, ...Array<number>(9 - counts.length).fill(0)];

describe('the class of a sheet', () => {
  it('is known by its name in both languages', () => {
    expect(classOf('Clérigo')).toBe('cleric');
    expect(classOf('Guerreira (Campeã)')).toBe('fighter');
    expect(classOf('wizard')).toBe('wizard');
    expect(classOf('Maga')).toBe('wizard');
    expect(classOf('Bárbaro')).toBe('barbarian');
    expect(classOf('Monge')).toBe('monk');
  });

  it('stays open for more than one or another', () => {
    expect(classOf('')).toBeUndefined();
    expect(classOf('Guerreiro / Mago')).toBeUndefined();
    expect(classOf('Artífice')).toBeUndefined();
  });

  it('knows who is tougher', () => {
    expect(racialHitPoints('Anão da colina')).toBe(1);
    expect(racialHitPoints('Anã da Colina')).toBe(1);
    expect(racialHitPoints('Hill dwarf')).toBe(1);
    expect(racialHitPoints('Anão da montanha')).toBe(0);
  });
});

describe('going up a level', () => {
  it('gives a cleric what the rules say', () => {
    const before = sheet({
      ...{ race: 'Anão da colina', maxHitPoints: 11 },
      abilities: { ...abilities, constitution: 15, wisdom: 16 },
      spellcasting: { ability: 'wisdom', slots: slots(2) },
    });
    const after = levelUp(before, choice({ bonus: 1, notes: 'New.' }), 5);
    expect(after).toMatchObject({ level: 2, maxHitPoints: 19, notes: 'New.' });
    expect(after.spellcasting.slots).toEqual(slots(3));
    expect(spellGains('cleric', after)).toEqual({ cantrips: 0, learned: 0, prepared: 5 });
  });

  it('counts a better constitution for every level', () => {
    const before = sheet({
      ...{ level: 3, maxHitPoints: 28 },
      abilities: { ...abilities, constitution: 15 },
    });
    const up = choice({ from: 3, classId: 'fighter', increases: ['constitution', 'dexterity'] });
    // 6 on average, 3 of constitution, and 1 for each of the 3 levels before.
    expect(levelUp(before, up, 6)).toMatchObject({ level: 4, maxHitPoints: 40 });
  });

  it('never takes hit points away', () => {
    const before = sheet({ maxHitPoints: 4, abilities: { ...abilities, constitution: 3 } });
    expect(levelUp(before, choice({ classId: 'wizard' }), 1).maxHitPoints).toBe(5);
  });

  it('raises the armor class that comes from the abilities', () => {
    const before = sheet({
      ...{ level: 3, armorClass: 15 },
      abilities: { ...abilities, dexterity: 17, wisdom: 15 },
    });
    const up = choice({ from: 3, increases: ['dexterity', 'wisdom'] });
    expect(levelUp(before, { ...up, classId: 'monk' }, 5).armorClass).toBe(17);
    expect(levelUp(before, { ...up, classId: 'rogue' }, 5).armorClass).toBe(16);
  });

  it('keeps the slots someone wrote', () => {
    const before = sheet({ spellcasting: { ability: 'charisma', slots: slots(3) } });
    expect(levelUp(before, choice(), 5).spellcasting).toEqual({
      ability: 'charisma',
      slots: slots(4),
    });
    expect(levelUp(before, choice({ classId: null }), 5).spellcasting).toEqual(before.spellcasting);
  });

  it('starts the spells of a paladin and moves the slots of a warlock', () => {
    const paladin = levelUp(sheet(), choice({ classId: 'paladin' }), 6);
    expect(paladin.spellcasting).toEqual({ ability: 'charisma', slots: slots(2) });
    const warlock = sheet({
      level: 2,
      spellcasting: { ability: 'charisma', slots: classSlots('pact', 2) },
    });
    const after = levelUp(warlock, choice({ from: 2, classId: 'warlock' }), 5);
    expect(after.spellcasting.slots).toEqual(slots(0, 2));
  });

  it('allows only what the level gives', () => {
    const before = sheet({ skills: { stealth: 'proficient' } });
    expect(mayLevelUp(before, choice())).toBe(true);
    expect(mayLevelUp(before, choice({ from: 2 }))).toBe(false);
    expect(mayLevelUp(before, choice({ increases: ['wisdom'] }))).toBe(false);
    const fifth = { ...before, level: 5 };
    const expert = choice({ from: 5, classId: 'rogue', expertise: ['stealth'] });
    expect(mayLevelUp(fifth, expert)).toBe(true);
    expect(mayLevelUp(fifth, { ...expert, expertise: ['arcana'] })).toBe(false);
    expect(mayLevelUp(fifth, { ...expert, classId: 'wizard' })).toBe(false);
    const third = sheet({ level: 3, abilities: { ...abilities, wisdom: 19 } });
    const twice = choice({ from: 3, increases: ['wisdom', 'wisdom'] });
    expect(mayLevelUp(third, twice)).toBe(false);
    expect(mayLevelUp(third, { ...twice, increases: ['wisdom'] })).toBe(true);
  });

  it('has the special levels of the classes', () => {
    expect(improvesAbilities('fighter', 6)).toBe(true);
    expect(improvesAbilities('rogue', 10)).toBe(true);
    expect(improvesAbilities('cleric', 6)).toBe(false);
    expect(gainsExpertise('bard', 3)).toBe(true);
    const monk = levelUp(sheet({ level: 13 }), choice({ from: 13, classId: 'monk' }), 5);
    expect(monk.saves).toHaveLength(6);
    expect(monk.speed).toBe(35);
    const strong = sheet({ level: 19, abilities: { ...abilities, strength: 20 } });
    const primal = levelUp(strong, choice({ from: 19, classId: 'barbarian' }), 7);
    expect(primal.abilities).toMatchObject({ strength: 24, constitution: 14 });
  });
});

describe.each(CLASS_IDS)('a %s from the first to the last level', (classId: ClassId) => {
  it.each(LANGUAGES)('stays a sheet with its features in order (%s)', (language) => {
    let current = sheet();
    const casts = CLASSES[classId].casts;
    if (casts) {
      const first = classSlots(casts.slots, 1);
      current = { ...current, spellcasting: { ability: casts.ability, slots: first } };
    }
    for (let level = 2; level <= LEVEL_MAX; level++) {
      const features = featuresAt(classId, level, language);
      expect(new Set(features.map(({ title }) => title)).size).toBe(features.length);
      for (const { title } of features) expect(title.length).toBeLessThanOrEqual(SHORT_TEXT_MAX);
      const spells = pathSpellsAt(classId, level);
      for (const id of spells) expect(SRD_CATALOG[language].spell(id), id).toBeDefined();
      const up = choice({
        ...{ from: level - 1, classId },
        notes: features.reduce(withFeature, current.notes),
      });
      expect(mayLevelUp(current, up)).toBe(true);
      current = Sheet.parse(levelUp(current, up, 5));
      if (casts) expect(current.spellcasting.slots).toEqual(classSlots(casts.slots, level));
      expect(spellGains(classId, current)?.learned ?? 0).toBeGreaterThanOrEqual(0);
    }
    expect(current.level).toBe(LEVEL_MAX);
    expect(current.notes.length).toBeLessThan(NOTES_MAX / 2);
    expect(pathTitles(classId, LEVEL_MAX, language).length).toBeGreaterThan(1);
  });
});

describe('a feature in the notes', () => {
  it('takes the place of what it was, and leaves the rest', () => {
    const notes = 'Cook.\n\nATAQUE FURTIVO: 1d6.\nSORTE: again.';
    const text = '2d6.';
    expect(withFeature(notes, { title: 'Ataque Furtivo', text })).toBe(
      'Cook.\n\nATAQUE FURTIVO: 2d6.\nSORTE: again.',
    );
    expect(withFeature('', { title: 'Evasão', text })).toBe('EVASÃO: 2d6.');
    expect(withFeature('A.', { title: 'Evasão', text })).toBe('A.\nEVASÃO: 2d6.');
  });
});

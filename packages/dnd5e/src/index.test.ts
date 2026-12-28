import { formatFormula, parseFormula } from '@app/dice';
import { describe, expect, it } from 'vitest';
import {
  abilityModifier,
  changeHitPoints,
  checkFormula,
  EMPTY_KIT,
  fitState,
  newSheet,
  newState,
  passivePerception,
  proficiencyBonus,
  Sheet,
  takesMode,
  withMode,
  type Attack,
  type Check,
  type RollMode,
} from './index.js';

const SWORD: Attack = {
  id: '0b6f1c1e-7a43-4c39-9a55-0d2f6f1f7a01',
  name: 'Espada longa',
  ability: 'strength',
  proficient: true,
  bonus: 1,
  damage: '1d8+1',
  addsAbility: true,
  damageType: 'cortante',
};
const FIRE: Attack = {
  ...SWORD,
  id: '0b6f1c1e-7a43-4c39-9a55-0d2f6f1f7a02',
  ability: 'charisma',
  bonus: 0,
  damage: '2d10',
  addsAbility: false,
};
/** Level 5: proficiency +3. */
const KIRA: Sheet = {
  ...newSheet(),
  level: 5,
  abilities: {
    strength: 16,
    dexterity: 14,
    constitution: 13,
    intelligence: 8,
    wisdom: 12,
    charisma: 10,
  },
  saves: ['strength', 'constitution'],
  skills: { athletics: 'proficient', stealth: 'expert', perception: 'proficient' },
  maxHitPoints: 40,
  attacks: [SWORD, FIRE],
};
const ONCE = { critical: false, versatile: false };
const CRITICAL = { critical: true, versatile: false };
const formula = (check: Check, mode: RollMode = 'normal') => {
  const found = checkFormula(KIRA, EMPTY_KIT, check, mode);
  return found && formatFormula(found);
};

describe('sheet numbers', () => {
  it.each([
    [1, -5],
    [8, -1],
    [9, -1],
    [10, 0],
    [11, 0],
    [15, 2],
    [20, 5],
    [30, 10],
  ])('an ability of %i has the modifier %i', (strength, modifier) => {
    const abilities = { ...newSheet().abilities, strength };
    expect(abilityModifier({ abilities }, 'strength')).toBe(modifier);
  });

  it('raises the proficiency bonus every four levels', () => {
    const bonuses = [1, 4, 5, 8, 9, 12, 13, 16, 17, 20].map((level) => proficiencyBonus({ level }));
    expect(bonuses).toEqual([2, 2, 3, 3, 4, 4, 5, 5, 6, 6]);
  });

  it('has a passive perception', () => {
    expect(passivePerception(KIRA)).toBe(14);
  });

  it('accepts the sheet it starts from, and refuses impossible ones', () => {
    expect(Sheet.parse(newSheet())).toEqual(newSheet());
    expect(Sheet.parse(KIRA)).toEqual(KIRA);
    for (const wrong of [
      { level: 21 },
      { level: 1.5 },
      { abilities: { ...KIRA.abilities, strength: 31 } },
      { skills: { cooking: 'proficient' } },
      { attacks: [{ ...SWORD, damage: 'a lot' }] },
      { extra: true },
    ]) {
      expect(Sheet.safeParse({ ...KIRA, ...wrong }).success).toBe(false);
    }
  });
});

describe('checks', () => {
  it.each<[Check, string]>([
    [{ kind: 'ability', ability: 'strength' }, '1d20 + 3'],
    [{ kind: 'ability', ability: 'intelligence' }, '1d20 - 1'],
    [{ kind: 'ability', ability: 'charisma' }, '1d20'],
    [{ kind: 'save', ability: 'strength' }, '1d20 + 6'],
    [{ kind: 'save', ability: 'dexterity' }, '1d20 + 2'],
    [{ kind: 'skill', skill: 'athletics' }, '1d20 + 6'],
    [{ kind: 'skill', skill: 'stealth' }, '1d20 + 8'],
    [{ kind: 'skill', skill: 'arcana' }, '1d20 - 1'],
    [{ kind: 'initiative' }, '1d20 + 2'],
    [{ kind: 'attack', attackId: SWORD.id }, '1d20 + 7'],
    [{ kind: 'damage', attackId: SWORD.id, ...ONCE }, '1d8 + 4'],
    [{ kind: 'damage', attackId: SWORD.id, ...CRITICAL }, '2d8 + 4'],
    [{ kind: 'attack', attackId: FIRE.id }, '1d20 + 3'],
    [{ kind: 'damage', attackId: FIRE.id, ...CRITICAL }, '4d10'],
  ])('%o rolls %s', (check, expected) => {
    expect(formula(check)).toBe(expected);
  });

  it('rolls twice with advantage or disadvantage, but never the damage', () => {
    const athletics: Check = { kind: 'skill', skill: 'athletics' };
    expect(formula(athletics, 'advantage')).toBe('2d20kh1 + 6');
    expect(formula(athletics, 'disadvantage')).toBe('2d20kl1 + 6');
    const damage: Check = { kind: 'damage', attackId: SWORD.id, ...ONCE };
    expect(formula(damage, 'advantage')).toBe('1d8 + 4');
    const typed = (text: string) => formatFormula(withMode(parseFormula(text)!, 'advantage'));
    expect(typed('1d20+1d4+2')).toBe('2d20kh1 + 1d4 + 2');
    expect(typed('2d20+1d6')).toBe('2d20 + 1d6');
    expect(
      [athletics, damage, parseFormula('1d20')!, parseFormula('2d20')!].map(takesMode),
    ).toEqual([true, false, true, false]);
  });

  it('has nothing to roll for an attack that is gone or deals no damage', () => {
    const missing = '0b6f1c1e-7a43-4c39-9a55-0d2f6f1f7a99';
    expect(formula({ kind: 'attack', attackId: missing })).toBeUndefined();
    const web = { ...KIRA, attacks: [{ ...SWORD, damage: '' }] };
    const check: Check = { kind: 'damage', attackId: SWORD.id, ...ONCE };
    expect(checkFormula(web, EMPTY_KIT, check, 'normal')).toBeUndefined();
  });
});

describe('hit points', () => {
  const state = { ...newState(KIRA), hitPoints: 20, temporary: 5 };

  it('takes temporary hit points first and stops at zero', () => {
    const hurt = (amount: number) => changeHitPoints(KIRA, state, { kind: 'damage', amount });
    expect(hurt(3)).toEqual({ hitPoints: 20, temporary: 2 });
    expect(hurt(12)).toEqual({ hitPoints: 13, temporary: 0 });
    expect(hurt(900)).toEqual({ hitPoints: 0, temporary: 0 });
  });

  it('heals up to the maximum and replaces temporary hit points', () => {
    expect(changeHitPoints(KIRA, state, { kind: 'heal', amount: 99 })).toEqual({
      hitPoints: 40,
      temporary: 5,
    });
    expect(changeHitPoints(KIRA, state, { kind: 'temporary', amount: 3 })).toEqual({
      hitPoints: 20,
      temporary: 3,
    });
  });

  it('starts full and follows a lower maximum', () => {
    expect(newState(KIRA)).toMatchObject({ hitPoints: 40, temporary: 0 });
    expect(fitState({ ...KIRA, maxHitPoints: 15 }, state)).toEqual({ ...state, hitPoints: 15 });
    expect(fitState({ ...KIRA, maxHitPoints: 90 }, state)).toEqual(state);
  });
});

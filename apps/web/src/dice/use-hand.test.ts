import { canThrow, diceOf, parseFormula } from '@app/dice';
import { EMPTY_KIT, newSheet, type RollMode } from '@app/dnd5e';
import { describe, expect, it } from 'vitest';
import { describeRoll, type Asked } from './use-hand.js';

const base = newSheet();
const KIRA = { sheet: { ...base, level: 5, abilities: { ...base.abilities, dexterity: 18 } } };
const written = (formula: string): Asked => ({
  kind: 'roll',
  roll: { formula: parseFormula(formula)!, label: 'Queda', secret: false },
});
const diceFor = (what: Asked, mode: RollMode) =>
  diceOf(describeRoll(what, mode, KIRA, EMPTY_KIT)!.rolled);

describe('the dice that wait on the table', () => {
  it('are the ones of the formula, without its numbers', () => {
    expect(diceFor(written('2d6 + 1d8 + 3'), 'normal')).toEqual([6, 6, 8]);
    expect(describeRoll(written('2d6'), 'normal')).toMatchObject({ title: 'Queda' });
  });

  it('are two for a d20 with advantage or disadvantage, and only for it', () => {
    for (const mode of ['advantage', 'disadvantage'] as const) {
      expect(diceFor(written('1d20 + 1d4'), mode)).toEqual([20, 20, 4]);
      expect(describeRoll(written('1d20'), mode)).toMatchObject({ mode });
      expect(diceFor(written('2d6'), mode)).toEqual([6, 6]);
      expect(describeRoll(written('2d6'), mode)).toMatchObject({ mode: 'normal' });
    }
  });

  it('come from the sheet when a check asks for them', () => {
    const save: Asked = {
      ...{ kind: 'check', characterId: 'kira' },
      check: { kind: 'save', ability: 'dexterity' },
    };
    expect(diceFor(save, 'normal')).toEqual([20]);
    expect(diceFor(save, 'advantage')).toEqual([20, 20]);
    expect(describeRoll(save, 'advantage', KIRA, EMPTY_KIT)).toMatchObject({
      formula: [{ kind: 'dice', count: 1, sides: 20 }, { value: 4 }],
      mode: 'advantage',
    });
    // Before the sheet is here it is rolled like any other.
    expect(describeRoll(save, 'normal')).toBeUndefined();
  });

  it('are not there for what no hand could throw', () => {
    expect(canThrow(diceFor(written('1d3'), 'normal'))).toBe(false);
    expect(canThrow(diceFor(written('40d6'), 'normal'))).toBe(false);
  });
});

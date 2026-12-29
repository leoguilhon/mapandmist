import { describe, expect, it } from 'vitest';
import {
  canThrow,
  diceOf,
  formatFormula,
  modifierTerms,
  naturalD20,
  parseFormula,
  repeatFormula,
  rolledDice,
  rollFormula,
  simplifyFormula,
} from './index.js';

/** Dice that show these numbers, in order. */
const loaded = (...values: number[]) => {
  const left = [...values];
  return () => left.shift()!;
};
const roll = (text: string, ...values: number[]) =>
  rollFormula(parseFormula(text)!, loaded(...values));

describe('formulas', () => {
  it.each([
    ['2d6+3', '2d6 + 3'],
    ['d20', '1d20'],
    [' D20 − 1 ', '1d20 - 1'],
    ['4d6kh3', '4d6kh3'],
    ['2d20kl', '2d20kl1'],
    ['d%', '1d100'],
    ['-1d4+10', '- 1d4 + 10'],
    ['1d8 + 2d6 + 1 - 2', '1d8 + 2d6 + 1 - 2'],
  ])('reads "%s" as "%s"', (text, formula) => {
    expect(formatFormula(parseFormula(text)!)).toBe(formula);
    expect(parseFormula(formula)).toEqual(parseFormula(text));
  });

  it.each([
    '',
    '5',
    'goblin',
    '2d6+',
    '2d6 3x',
    '1d1',
    '0d6',
    '101d6',
    '60d6+60d6',
    '1d1001',
    '2d6kh3',
    '2d6kh0',
    '1d6+99999',
    '1d6*2',
    `1d6${'+1'.repeat(60)}`,
    `1d6${'+1'.repeat(20)}`,
  ])('refuses "%s"', (text) => {
    expect(parseFormula(text)).toBeUndefined();
  });

  it('writes modifiers with their sign, and none for zero', () => {
    const [d20] = parseFormula('1d20')!;
    expect(formatFormula([d20!, ...modifierTerms(3)])).toBe('1d20 + 3');
    expect(formatFormula([d20!, ...modifierTerms(-2)])).toBe('1d20 - 2');
    expect(formatFormula([d20!, ...modifierTerms(0)])).toBe('1d20');
  });
});

describe('rolls', () => {
  it('adds dice and modifiers', () => {
    expect(roll('2d6 - 1d4 + 3', 5, 6, 4)).toMatchObject({ formula: '2d6 - 1d4 + 3', total: 10 });
  });

  it('counts only the dice that are kept, each one once', () => {
    const { total, terms } = roll('4d6kh3', 3, 1, 3, 1);
    expect(total).toBe(7);
    expect(terms[0]).toMatchObject({
      dice: [
        { value: 3, kept: true },
        { value: 1, kept: true },
        { value: 3, kept: true },
        { value: 1, kept: false },
      ],
    });
    expect(roll('2d20kl1+2', 17, 4).total).toBe(6);
  });

  it('asks for every die with its own number of sides', () => {
    const asked: number[] = [];
    rollFormula(parseFormula('2d6+1d20')!, (sides) => {
      asked.push(sides);
      return 1;
    });
    expect(asked).toEqual([6, 6, 20]);
  });

  it('knows the natural number of a single d20', () => {
    expect(naturalD20(roll('1d20+7', 20))).toBe(20);
    expect(naturalD20(roll('2d20kh1', 1, 12))).toBe(12);
    expect(naturalD20(roll('2d20', 1, 20))).toBeUndefined();
    expect(naturalD20(roll('3d6', 1, 2, 3))).toBeUndefined();
  });
});

describe('combining formulas', () => {
  it.each([
    ['8d6 + 1 + 2d6 + 3', '10d6 + 4'],
    ['1d8 + 1d6 + 2 - 5', '1d8 + 1d6 - 3'],
    ['2d6 + 3 - 3', '2d6'],
    // Dice of which only some count are not like the others.
    ['4d6kh3 + 1d6', '4d6kh3 + 1d6'],
  ])('writes "%s" as "%s"', (text, shorter) => {
    expect(formatFormula(simplifyFormula(parseFormula(text)!))).toBe(shorter);
  });

  it('rolls everything several times', () => {
    expect(formatFormula(simplifyFormula(repeatFormula(parseFormula('1d4 + 1')!, 3)))).toBe(
      '3d4 + 3',
    );
  });
});

describe('dice thrown by hand', () => {
  it('are the same before and after the roll, in the same order', () => {
    const formula = parseFormula('2d6 + 3 - 1d4 + 2d20kh1')!;
    expect(diceOf(formula)).toEqual([6, 6, 4, 20, 20]);
    const rolled = rolledDice(rollFormula(formula, loaded(5, 6, 4, 2, 19)));
    expect(rolled.map(({ sides }) => sides)).toEqual(diceOf(formula));
    expect(rolled.map(({ value }) => value)).toEqual([5, 6, 4, 2, 19]);
    expect(rolled.map(({ kept }) => kept)).toEqual([true, true, true, false, true]);
  });

  it.each([
    ['1d4 + 1d6 + 1d8 + 1d10 + 1d12 + 1d20 + 1d100', true],
    ['12d6', true],
    ['13d6', false],
    // Each of them is two dice.
    ['6d100', true],
    ['7d100', false],
    // There is no such solid.
    ['1d3', false],
    ['1d20 + 1d2', false],
  ])('%s: %s', (text, fits) => {
    expect(canThrow(diceOf(parseFormula(text)!))).toBe(fits);
  });
});

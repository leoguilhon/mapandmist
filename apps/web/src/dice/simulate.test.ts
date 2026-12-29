import { canThrow, diceOf, parseFormula, rolledDice, rollFormula } from '@app/dice';
import { DiceThrow, THROW_SPEED_MAX, THROW_TWIST_MAX } from '@app/shared';
import type { Quaternion } from 'three';
import { describe, expect, it } from 'vitest';
import { showing } from './showing.js';
import { simulate } from './simulate.js';
import { marksOf, solidOf } from './solids.js';
import {
  keepOverTable,
  launch,
  paintOf,
  piecesOf,
  randomFrom,
  spotsInHand,
  type Piece,
  type TableSize,
} from './throw.js';

const DESKTOP: TableSize = { width: 22, depth: 16 };
const PHONE: TableSize = { width: 10, depth: 21 };
const ALL_KINDS = '1d4 + 1d6 + 1d8 + 1d10 + 1d12 + 1d20';

/** Gestures of every kind: let go, thrown gently or hard, any way and from anywhere. */
function gesture(seed: number): DiceThrow {
  const random = randomFrom(seed * 31 + 5);
  const speed = [0, 6, 18, 30, THROW_SPEED_MAX][seed % 5]!;
  const angle = random() * 2 * Math.PI;
  return DiceThrow.parse({
    ...{ seed, x: random(), y: random(), turned: random() * 40 },
    ...{ vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed },
    twist: (random() * 2 - 1) * THROW_TWIST_MAX,
  });
}

/** What is painted on top of a die that is turned this way, as someone looking down reads it. */
function read({ kind, paint }: Piece, turn: Quaternion): string {
  const marks = marksOf(solidOf(kind)).map(({ at, place }) => ({
    text: paintOf({ kind, paint })[place]!,
    height: at.clone().applyQuaternion(turn).z,
  }));
  const top = Math.max(...marks.map(({ height }) => height));
  const texts = new Set(marks.filter(({ height }) => height > top - 0.05).map(({ text }) => text));
  expect(texts.size).toBe(1);
  return [...texts][0]!;
}

/** Throws what the server rolled and reads the numbers of all dice once they lie still. */
function throwAndRead(formula: string, thrown: DiceThrow, table: TableSize) {
  const random = randomFrom(thrown.seed + 99);
  const result = rollFormula(parseFormula(formula)!, (sides) => 1 + Math.floor(random() * sides));
  const rolled = rolledDice(result);
  const pieces = piecesOf(rolled.map(({ sides }) => sides));
  const recording = simulate(thrown, pieces, table);
  const turns = showing(pieces, recording.liesOn, rolled);
  const texts = pieces.map((piece, index) => {
    const { turn } = recording.poseAt(index, recording.duration);
    return read(piece, turn.multiply(turns[index]!));
  });
  const numbers = rolled.map(({ sides }, die) => {
    const own = texts.filter((_, index) => pieces[index]!.die === die).map(Number);
    return sides === 100 ? own[0]! + own[1]! || 100 : own[0]!;
  });
  return { recording, pieces, numbers, expected: rolled.map(({ value }) => value) };
}

describe.each([
  ['1d4', 20],
  ['1d6', 20],
  ['1d8', 20],
  ['1d10', 20],
  ['1d12', 20],
  ['1d20', 30],
  ['1d100', 20],
  ['2d20kh1', 15],
  ['8d6', 10],
  [ALL_KINDS, 10],
  ['12d10', 4],
  ['6d100', 4],
])('%s thrown by hand', (formula, times) => {
  it.each([
    ['a computer', DESKTOP],
    ['a phone', PHONE],
  ])('shows what the server rolled, on %s', (_, table) => {
    for (let seed = 0; seed < times; seed += 1) {
      const { recording, pieces, numbers, expected } = throwAndRead(formula, gesture(seed), table);
      expect(numbers).toEqual(expected);
      pieces.forEach(({ kind }, index) => {
        const { position, turn } = recording.poseAt(index, recording.duration);
        const { faces, inradius } = solidOf(kind);
        const below = faces[recording.liesOn[index]!]!.normal.clone().applyQuaternion(turn);
        expect(position.x > 0 && position.x < table.width).toBe(true);
        expect(position.y > 0 && position.y < table.depth).toBe(true);
        // Flat on the table, not leaning on another die.
        if (!recording.settled) return;
        expect(below.z).toBeLessThan(-0.999);
        expect(position.z).toBeCloseTo(inradius, 1);
      });
    }
  });
});

describe('every number of every die', () => {
  it.each([4, 6, 8, 10, 12, 20, 100])('comes up on a d%i when the server rolls it', (sides) => {
    const pieces = piecesOf([sides]);
    const { liesOn, duration, poseAt } = simulate(gesture(3), pieces, DESKTOP);
    for (let value = 1; value <= sides; value += 1) {
      const turns = showing(pieces, liesOn, [{ value }]);
      const texts = pieces.map((piece, index) =>
        read(piece, poseAt(index, duration).turn.multiply(turns[index]!)),
      );
      if (sides < 100) expect(texts).toEqual([`${value}`]);
      else {
        expect(texts[0]).toMatch(/^\d0$/);
        expect(texts[1]).toMatch(/^\d$/);
        expect(Number(texts[0]) + Number(texts[1]) || 100).toBe(value);
      }
    }
  });
});

describe('a throw', () => {
  it('comes to rest soon, with every die flat on the table', () => {
    const settled = Array.from({ length: 60 }, (_, seed) =>
      simulate(gesture(seed), piecesOf([20, 6]), DESKTOP),
    );
    expect(settled.every((one) => one.settled)).toBe(true);
    const longest = Math.max(...settled.map(({ duration }) => duration));
    expect(longest).toBeLessThan(5);
  });

  it('follows the hand: its way, its force and where it let go', () => {
    const pieces = piecesOf([20]);
    const base = { ...gesture(0), x: 0.5, y: 0.5, twist: 0 };
    const after = (vx: number, vy: number) => {
      const { poseAt } = simulate({ ...base, vx, vy }, pieces, DESKTOP);
      const start = poseAt(0, 0).position;
      return poseAt(0, 0.25).position.sub(start);
    };
    expect(after(20, 0).x).toBeGreaterThan(3);
    expect(after(-20, 0).x).toBeLessThan(-3);
    expect(after(0, 20).y).toBeGreaterThan(3);
    expect(after(30, 0).x).toBeGreaterThan(after(12, 0).x * 1.5);
    const [die] = launch({ ...base, x: 0.25, y: 0.75 }, pieces, DESKTOP);
    expect(die!.position.x).toBeCloseTo(5.5);
    expect(die!.position.y).toBeCloseTo(12);
  });

  it('bounces off the edges and the table, and no die goes through another', () => {
    const pieces = piecesOf([6, 6, 6, 6, 20, 20]);
    const { duration, poseAt } = simulate({ ...gesture(3), vx: 40, vy: 0 }, pieces, DESKTOP);
    let turnedBack = false;
    for (let time = 0; time <= duration; time += 1 / 60) {
      const poses = pieces.map((_, index) => poseAt(index, time).position);
      poses.forEach((one, index) => {
        const { inradius } = solidOf(pieces[index]!.kind);
        expect(one.z).toBeGreaterThan(inradius * 0.85);
        expect(one.x).toBeGreaterThan(0);
        expect(one.x).toBeLessThan(DESKTOP.width);
        turnedBack ||= time > 0 && one.x < poseAt(index, time - 1 / 60).position.x - 0.05;
        poses.slice(index + 1).forEach((other, offset) => {
          const both = inradius + solidOf(pieces[index + 1 + offset]!.kind).inradius;
          expect(one.distanceTo(other)).toBeGreaterThan(both * 0.85);
        });
      });
    }
    expect(turnedBack).toBe(true);
  });

  it('moves the same whatever the server rolls, without a jump', () => {
    const pieces = piecesOf([20]);
    const { duration, liesOn, poseAt } = simulate(gesture(2), pieces, DESKTOP);
    const [turn] = showing(pieces, liesOn, [{ value: 7 }]);
    let before = poseAt(0, 0).turn.multiply(turn!);
    for (let time = 1 / 60; time <= duration; time += 1 / 60) {
      const now = poseAt(0, time).turn.multiply(turn!);
      // Turning by a fixed amount beforehand leaves every movement as the physics made it.
      expect(now.angleTo(before)).toBeCloseTo(
        poseAt(0, time).turn.angleTo(poseAt(0, time - 1 / 60).turn),
        3,
      );
      before = now;
    }
  });
});

describe('a hand', () => {
  it('holds up to twelve dice that do not touch, over the table', () => {
    for (let count = 1; count <= 12; count += 1) {
      const spots = spotsInHand(count);
      expect(spots).toHaveLength(count);
      spots.forEach((one, index) =>
        spots
          .slice(index + 1)
          .forEach((other) => expect(one.distanceTo(other)).toBeGreaterThan(2.65)),
      );
      for (const table of [DESKTOP, PHONE]) {
        const { x, y } = keepOverTable({ x: 0, y: 99 }, count, table);
        for (const spot of spots) {
          expect(x + spot.x).toBeGreaterThan(1);
          expect(x + spot.x).toBeLessThan(table.width - 1);
          expect(y + spot.y).toBeLessThan(table.depth - 1);
        }
      }
    }
  });

  it('gives every die of a roll its solids', () => {
    expect(canThrow(diceOf(parseFormula('1d100 + 2d6')!))).toBe(true);
    expect(piecesOf([100, 6])).toEqual([
      { kind: 'd10', paint: 'tens', die: 0 },
      { kind: 'd10', paint: 'units', die: 0 },
      { kind: 'd6', paint: 'numbers', die: 1 },
    ]);
    expect(paintOf({ kind: 'd10', paint: 'tens' }).join(' ')).toBe('10 20 30 40 50 60 70 80 90 00');
    expect(paintOf({ kind: 'd10', paint: 'units' }).join(' ')).toBe('1 2 3 4 5 6 7 8 9 0');
    expect(paintOf({ kind: 'd10', paint: 'numbers' }).at(-1)).toBe('10');
  });
});

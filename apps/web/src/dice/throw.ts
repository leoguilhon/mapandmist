import { THROWN_MAX } from '@app/dice';
import type { DiceThrow } from '@app/shared';
import { Quaternion, Vector3 } from 'three';
import { marksOf, solidOf, type Solid, type SolidKind } from './solids.js';

/** One solid on the table; two of them make a d100. */
export interface Piece {
  readonly kind: SolidKind;
  /** What is painted on it: its numbers, or one of the digits of a d100. */
  readonly paint: 'numbers' | 'tens' | 'units';
  /** Which die of the roll it belongs to. */
  readonly die: number;
}

/** A part of the table on screen, with the origin at its bottom left. */
export interface TableSize {
  readonly width: number;
  readonly depth: number;
}

export interface Pose {
  readonly position: Vector3;
  readonly turn: Quaternion;
}

export interface Launch extends Pose {
  readonly velocity: Vector3;
  readonly spin: Vector3;
}

/** How high over the table a hand holds the dice. */
export const HAND_HEIGHT = 5;
/** Between the middles of two dice, so that they never start inside each other. */
const APART = 2.7;
/** How many dice lie beside each other in a hand. */
const LAYER = 7;

const UP = new Vector3(0, 0, 1);
const DOWN = new Vector3(0, 0, -1);

/** The solids to throw for dice with these sides. */
export function piecesOf(sides: readonly number[]): readonly Piece[] {
  return sides.flatMap((one, die): Piece[] =>
    one === 100
      ? [
          { kind: 'd10', paint: 'tens', die },
          { kind: 'd10', paint: 'units', die },
        ]
      : [{ kind: `d${one}` as SolidKind, paint: 'numbers', die }],
  );
}

/** What is painted in every place of a piece, from the first. */
export function paintOf({ kind, paint }: Pick<Piece, 'kind' | 'paint'>): readonly string[] {
  return solidOf(kind).faces.map((_, place) => {
    if (paint === 'numbers') return `${place + 1}`;
    const digit = (place + 1) % 10;
    return paint === 'tens' ? `${digit}0` : `${digit}`;
  });
}

/** Where a piece has its part of the number of its die; "00" and "0" make 100. */
export function placeOf({ paint }: Pick<Piece, 'paint'>, value: number): number {
  if (paint === 'numbers') return value - 1;
  const digit = paint === 'tens' ? Math.floor(value / 10) % 10 : value % 10;
  return (digit + 9) % 10;
}

/** Numbers from 0 to 1 that are always the same for the same seed. */
export function randomFrom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

/** Where the dice of a hand are, around its middle. */
export function spotsInHand(count: number): readonly Vector3[] {
  return Array.from({ length: count }, (_, index) => {
    const layer = Math.floor(index / LAYER);
    const inLayer = Math.min(LAYER, count - layer * LAYER);
    const place = index % LAYER;
    const height = layer * APART;
    // Up to five stand in a circle; more have one in the middle.
    const around = inLayer > 5 ? inLayer - 1 : inLayer;
    if (inLayer === 1 || (inLayer > 5 && place === 0)) return new Vector3(0, 0, height);
    const radius = Math.max(inLayer > 5 ? APART : 0, APART / 2 / Math.sin(Math.PI / around));
    const angle = (2 * Math.PI * place) / around + layer * 0.5;
    return new Vector3(radius * Math.cos(angle), radius * Math.sin(angle), height);
  });
}

/** The middle of a hand, kept where all its dice are over the table. */
export function keepOverTable(
  { x, y }: { readonly x: number; readonly y: number },
  count: number,
  { width, depth }: TableSize,
): { x: number; y: number } {
  const reach = Math.max(...spotsInHand(count).map((spot) => Math.hypot(spot.x, spot.y))) + 1.4;
  const keep = (at: number, side: number) =>
    side < 2 * reach ? side / 2 : Math.min(side - reach, Math.max(reach, at));
  return { x: keep(x, width), y: keep(y, depth) };
}

/** A die that lies on the table with its highest number up, almost straight. */
function restingTurn(solid: Solid, random: () => number): Quaternion {
  const highest = solid.faces.length - 1;
  const face = solid.places.indexOf(highest);
  const turn = new Quaternion().setFromUnitVectors(solid.faces[face]!.normal, DOWN);
  const mark = marksOf(solid).find(({ place }) => place === highest);
  const top = mark!.up.clone().applyQuaternion(turn);
  const tilt = (random() - 0.5) * 0.7;
  return new Quaternion()
    .setFromAxisAngle(UP, Math.PI / 2 - Math.atan2(top.y, top.x) + tilt)
    .multiply(turn);
}

/** How the dice of a hand are turned after it has shaken them this far; 0 as they lay. */
export function turnsInHand(
  pieces: readonly Piece[],
  seed: number,
  turned: number,
): readonly Quaternion[] {
  const random = randomFrom(seed);
  return pieces.map(({ kind }) => {
    const resting = restingTurn(solidOf(kind), random);
    const axis = new Vector3(random() - 0.5, random() - 0.5, (random() - 0.5) * 0.6).normalize();
    const pace = 0.8 + random() * 0.4;
    return new Quaternion().setFromAxisAngle(axis, turned * pace).multiply(resting);
  });
}

/**
 * How every die leaves the hand. The gesture gives the direction, the force and most of the
 * spin, and the seed what makes each die move by itself. Another attempt starts from the same
 * places with a slightly different spin.
 */
export function launch(
  { seed, x, y, vx, vy, turned, twist }: DiceThrow,
  pieces: readonly Piece[],
  table: TableSize,
  attempt = 0,
): readonly Launch[] {
  const count = pieces.length;
  const hand = keepOverTable({ x: x * table.width, y: y * table.depth }, count, table);
  const spots = spotsInHand(count);
  const turns = turnsInHand(pieces, seed, turned);
  const random = randomFrom(seed + 1 + attempt * 7919);
  const about = (spread: number) => (random() - 0.5) * spread;
  // More dice fly farther apart, or they would land on top of each other.
  const scatter = 24 * Math.min(1, (count - 1) / (THROWN_MAX - 2));
  return pieces.map((_, index) => ({
    position: spots[index]!.clone().add(new Vector3(hand.x, hand.y, HAND_HEIGHT)),
    turn: turns[index]!,
    velocity: new Vector3(
      vx * (1 + about(0.5)) + about(scatter),
      vy * (1 + about(0.5)) + about(scatter),
      about(4),
    ),
    // They roll the way they fly, with the swing of the hand on top.
    spin: new Vector3(-vy * 0.6 + about(16), vx * 0.6 + about(16), twist + about(10)),
  }));
}

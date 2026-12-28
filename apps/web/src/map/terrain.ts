import type { CoverBiome } from '@app/shared';

/**
 * Generated terrain: a pure function of seed and position, so the same campaign
 * always gets the same map. Positions are in map units around (0, 0). The core
 * of a map, CORE_WIDTH by 1 unit, is visible in every shape it is drawn in; the
 * terrain goes on beyond it to fill wider or taller spaces.
 */
export const CORE_WIDTH = 1.5;

/** A small seeded random number generator (mulberry32). */
export function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

function latticeValue(x: number, y: number, seed: number): number {
  let hash = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(seed, 1274126177);
  hash = Math.imul(hash ^ (hash >>> 13), 1274126177);
  return ((hash ^ (hash >>> 16)) >>> 0) / 4294967295;
}

function smoothNoise(x: number, y: number, seed: number): number {
  const left = Math.floor(x);
  const top = Math.floor(y);
  const fx = x - left;
  const fy = y - top;
  const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
  const v = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
  const a = latticeValue(left, top, seed);
  const b = latticeValue(left + 1, top, seed);
  const c = latticeValue(left, top + 1, seed);
  const d = latticeValue(left + 1, top + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

const OCTAVES = 5;
const BASE_FREQUENCY = 2.6;

/** Height of the terrain at a position, from 0 to 1. */
export function elevationAt(x: number, y: number, seed: number): number {
  let sum = 0;
  let weight = 0.5;
  let total = 0;
  let frequency = BASE_FREQUENCY;
  for (let octave = 0; octave < OCTAVES; octave += 1) {
    sum += weight * smoothNoise(x * frequency, y * frequency, seed + octave * 101);
    total += weight;
    weight *= 0.48;
    frequency *= 2.03;
  }
  // Noise gathers around the middle; stretch it so maps have both depths and
  // peaks, bending towards 0 and 1 so that no summit is cut flat.
  return 0.5 + 0.5 * Math.tanh((sum / total - 0.5) * 3.6);
}

export interface Palette {
  /** Height where the ground begins; lower is water, lava or chasm. */
  readonly shore: number;
  readonly deep: string;
  readonly shallow: string;
  readonly low: string;
  readonly high: string;
  readonly line: string;
}

export const PALETTES: Record<CoverBiome, Palette> = {
  forest: {
    shore: 0.4,
    deep: '#16323a',
    shallow: '#2c4632',
    low: '#2c4632',
    high: '#7d9a5c',
    line: '#d5dfae',
  },
  desert: {
    shore: 0.27,
    deep: '#22464f',
    shallow: '#7a5a3c',
    low: '#7a5a3c',
    high: '#cfa56a',
    line: '#f6dfae',
  },
  ice: {
    shore: 0.44,
    deep: '#1d3a50',
    shallow: '#6b8798',
    low: '#6b8798',
    high: '#d3dfe2',
    line: '#ffffff',
  },
  volcanic: {
    shore: 0.35,
    deep: '#e2743a',
    shallow: '#2b2625',
    low: '#2b2625',
    high: '#6d5a52',
    line: '#e9a27c',
  },
  coast: {
    shore: 0.56,
    deep: '#17404f',
    shallow: '#9a8a5c',
    low: '#9a8a5c',
    high: '#6f9560',
    line: '#f0e5bd',
  },
  underdark: {
    shore: 0.42,
    deep: '#14121f',
    shallow: '#332f47',
    low: '#332f47',
    high: '#77698f',
    line: '#c9b6dd',
  },
};

export interface Point {
  readonly x: number;
  readonly y: number;
}

/** A few places on dry land, well apart, to mark inside the core of a map. */
export function findPlaces(seed: number, shore: number, count = 4): Point[] {
  const random = seededRandom(seed);
  const places: Point[] = [];
  for (let attempt = 0; attempt < 200 && places.length < count; attempt += 1) {
    const place = { x: CORE_WIDTH * (random() - 0.5) * 0.84, y: (random() - 0.5) * 0.76 };
    const dry = elevationAt(place.x, place.y, seed) > shore + 0.05;
    const apart = places.every(({ x, y }) => Math.hypot(x - place.x, y - place.y) > 0.3);
    if (dry && apart) places.push(place);
  }
  return places.sort((a, b) => a.x - b.x);
}

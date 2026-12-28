import { COVER_BIOMES } from '@app/shared';
import { describe, expect, it } from 'vitest';
import { CORE_WIDTH, elevationAt, findPlaces, PALETTES } from './terrain.js';

const SEEDS = [0, 1, 42, 123_456_789, 2_147_483_647];

describe('terrain', () => {
  it('is the same for the same seed and different for another', () => {
    const sample = (seed: number) =>
      Array.from({ length: 50 }, (_, index) => elevationAt(index / 25, index / 50, seed));
    expect(sample(42)).toEqual(sample(42));
    expect(sample(42)).not.toEqual(sample(43));
  });

  it.each(SEEDS)('stays between 0 and 1, without cliffs between neighbours (seed %i)', (seed) => {
    for (let step = 0; step < 2000; step += 1) {
      const x = step / 1000 - 1;
      const y = (step % 97) / 97 - 0.5;
      const here = elevationAt(x, y, seed);
      expect(here).toBeGreaterThanOrEqual(0);
      expect(here).toBeLessThanOrEqual(1);
      expect(Math.abs(elevationAt(x + 0.001, y, seed) - here)).toBeLessThan(0.05);
    }
  });

  it.each(COVER_BIOMES)('marks places on dry land, inside the core of the map (%s)', (biome) => {
    const { shore } = PALETTES[biome];
    for (const seed of SEEDS) {
      for (const { x, y } of findPlaces(seed, shore)) {
        expect(Math.abs(x)).toBeLessThan(CORE_WIDTH / 2);
        expect(Math.abs(y)).toBeLessThan(0.5);
        expect(elevationAt(x, y, seed)).toBeGreaterThan(shore);
      }
    }
  });
});

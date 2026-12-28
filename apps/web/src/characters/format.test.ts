import { LANGUAGES } from '@app/dnd5e';
import { describe, expect, it } from 'vitest';
import { formatDistance, signed, UNITS } from './format.js';

describe('numbers of a sheet', () => {
  it('show the sign of a modifier', () => {
    expect([-1, 0, 3].map(signed)).toEqual(['−1', '+0', '+3']);
  });

  it('show distances as the rules in English do', () => {
    expect(formatDistance(30)).toBe('30 ft.');
  });

  it.each(LANGUAGES)('keep every distance and weight that is typed: %s', (language) => {
    const { distance, weight } = UNITS[language];
    for (let feet = 0; feet <= 600; feet += 1)
      expect(distance.toFeet(distance.of(feet))).toBe(feet);
    for (const kilograms of [0, 0.025, 1.5, 27.5]) {
      expect(weight.toKilograms(weight.of(kilograms))).toBe(kilograms);
    }
  });

  it('count a square as each language does', () => {
    expect(UNITS.en.distance.of(25)).toBe(25);
    expect(UNITS.pt.distance.of(25)).toBe(7.5);
    for (const { distance } of Object.values(UNITS)) expect(distance.of(5)).toBe(distance.square);
  });
});

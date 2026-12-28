import { CREATURE_TYPES, ITEM_CATEGORIES, SCHOOLS, newItem } from '@app/dnd5e';
import { SRD_LIBRARY } from '@app/dnd5e/compendium';
import { symbolOfItem, TOKEN_SYMBOLS } from '@app/shared';
import { describe, expect, it } from 'vitest';
import { SHAPES } from './shapes.js';

describe('symbols', () => {
  it('exist for every creature, item and spell', () => {
    const items = ITEM_CATEGORIES.map((category) => symbolOfItem({ ...newItem(), category }));
    for (const name of [...CREATURE_TYPES, ...SCHOOLS, ...items, ...TOKEN_SYMBOLS]) {
      expect(SHAPES[name].length, name).toBeGreaterThan(0);
    }
  });

  it('are paths a browser can read', () => {
    /** How many numbers each command of a path takes at a time. */
    const taken: Record<string, number> = { M: 2, L: 2, C: 6, h: 1, v: 1, a: 7, z: 0 };
    for (const [name, shape] of Object.entries(SHAPES)) {
      for (const { d } of shape) {
        for (const [, command, rest] of d.matchAll(/([a-z])([^a-z]*)/gi)) {
          const numbers = rest!.trim() ? rest!.trim().split(/\s+/).map(Number) : [];
          expect(numbers.every(Number.isFinite), `${name}: ${command}${rest}`).toBe(true);
          expect(numbers, `${name}: ${command}${rest}`).toHaveLength(taken[command!]!);
          if (command === 'a') expect([0, 1]).toContain(numbers[3]);
        }
      }
    }
  });

  it('tell bows from swords and shields from armor', () => {
    const symbolOf = (id: string) =>
      symbolOfItem(SRD_LIBRARY.en.items.find((item) => item.id === id)!);
    expect(['longsword', 'longbow', 'plate-armor', 'shield', 'torch'].map(symbolOf)).toEqual([
      ...['sword', 'bow', 'cuirass', 'shield', 'gear'],
    ]);
  });
});

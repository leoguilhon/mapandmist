import { describe, expect, it } from 'vitest';
import { SRD_CATALOG, SRD_LIBRARY, type SrdItem, type SrdSpell } from './compendium/index.js';
import { CASTERS, copyItem, copySpell, Item, LANGUAGES, SCHOOLS, Spell } from './index.js';
import { SRD_MONSTERS } from './monsters/index.js';

const LINK = /\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g;
const plain = (name: string) =>
  name
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
const dice = (text: string) => (text.match(/\d+d\d+/g) ?? []).sort();

describe.each(LANGUAGES)('spells of the SRD in %s', (language) => {
  const { spells: SRD_SPELLS } = SRD_LIBRARY[language];

  it('are all complete', () => {
    expect(SRD_SPELLS).toHaveLength(319);
    expect(new Set(SRD_SPELLS.map(({ id }) => id)).size).toBe(319);
    expect(new Set(SRD_SPELLS.map(({ name }) => plain(name))).size).toBe(319);
    for (const spell of SRD_SPELLS) {
      const copy = copySpell(spell);
      expect(Spell.parse(copy), spell.id).toEqual(copy);
      expect(spell.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(spell.text && spell.castingTime && spell.range && spell.duration).toBeTruthy();
      expect(spell.verbal || spell.somatic || spell.material !== '', spell.id).toBe(true);
      expect(spell.classes.length, spell.id).toBeGreaterThan(0);
    }
  });

  it('are as many of each level as in the rules', () => {
    const levels = Array.from(
      { length: 10 },
      (_, level) => SRD_SPELLS.filter((spell) => spell.level === level).length,
    );
    expect(levels).toEqual([24, 49, 54, 42, 31, 37, 31, 20, 16, 15]);
    const known = CASTERS.map(
      (caster) => SRD_SPELLS.filter(({ classes }) => classes.includes(caster)).length,
    );
    expect(known).toEqual([112, 105, 105, 31, 37, 120, 64, 204]);
    expect(new Set(SRD_SPELLS.map(({ school }) => school))).toEqual(new Set(SCHOOLS));
  });

  it('roll the dice their text says', () => {
    for (const { id, rolls, text, attack } of SRD_SPELLS) {
      for (const { dice, higher } of rolls) {
        expect(text, id).toContain(dice);
        if (higher) expect(text, id).toContain(higher);
      }
      expect(/ataque de magia|spell attack/.test(text), id).toBe(attack);
    }
  });
});

describe.each(LANGUAGES)('items of the SRD in %s', (language) => {
  const { items: SRD_ITEMS } = SRD_LIBRARY[language];

  it('are all complete', () => {
    expect(SRD_ITEMS).toHaveLength(457);
    expect(new Set(SRD_ITEMS.map(({ id }) => id)).size).toBe(457);
    expect(new Set(SRD_ITEMS.map(({ name }) => plain(name))).size).toBe(457);
    for (const item of SRD_ITEMS) {
      const copy = copyItem(item);
      expect(Item.parse(copy), item.id).toEqual(copy);
      expect(item.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      if (item.rarity) expect(item.text, item.id).not.toBe('');
    }
  });

  it('leave open only what exists', () => {
    for (const { id, choices } of SRD_ITEMS) {
      for (const base of choices?.bases ?? []) {
        expect(SRD_CATALOG[language].item(base), `${id}: ${base}`).toMatchObject({
          rarity: null,
        });
      }
      if (choices) expect(choices.bases.length + choices.kinds.length, id).toBeGreaterThan(0);
    }
  });
});

it.each(LANGUAGES)('links to spells, items and monsters that exist, in %s', (language) => {
  const { items, spells } = SRD_LIBRARY[language];
  const names = new Set(
    [...spells, ...items, ...SRD_MONSTERS[language]].map((one) => plain(one.name)),
  );
  for (const { id, text } of [...spells, ...items]) {
    for (const [, name] of text.matchAll(LINK)) expect(names, id).toContain(plain(name!));
  }
});

describe('the two languages', () => {
  it('have the same spells', () => {
    const { en, pt } = SRD_LIBRARY;
    expect(pt.spells.map(({ id }) => id).sort()).toEqual(en.spells.map(({ id }) => id).sort());
    for (const spell of en.spells) {
      const other = SRD_CATALOG.pt.spell(spell.id) as SrdSpell;
      const { level, school, ritual, verbal, somatic, concentration, classes, attack, save } =
        spell;
      expect(other).toMatchObject({ level, school, ritual, verbal, somatic, concentration });
      expect(other).toMatchObject({ classes, attack, save });
      const numbers = (rolls: typeof spell.rolls) => rolls.map((roll) => ({ ...roll, type: '' }));
      expect(numbers(other.rolls), spell.id).toEqual(numbers(spell.rolls));
      expect([other.name, other.otherName]).toEqual([spell.otherName, spell.name]);
      expect(other.material !== '', spell.id).toBe(spell.material !== '');
      expect(dice(other.text), spell.id).toEqual(dice(spell.text));
    }
  });

  it('have the same items', () => {
    const { en, pt } = SRD_LIBRARY;
    expect(pt.items.map(({ id }) => id).sort()).toEqual(en.items.map(({ id }) => id).sort());
    for (const item of en.items) {
      const other = SRD_CATALOG.pt.item(item.id) as SrdItem;
      const { category, rarity, cost, weight, armor } = item;
      expect(other, item.id).toMatchObject({ category, rarity, cost, weight, armor });
      const written = { damageType: '', range: '' };
      expect(other.weapon && { ...other.weapon, ...written }).toEqual(
        item.weapon && { ...item.weapon, ...written },
      );
      expect(other.weapon?.range !== '', item.id).toBe(item.weapon?.range !== '');
      expect(other.choices?.bases).toEqual(item.choices?.bases);
      expect(other.choices?.bonuses).toEqual(item.choices?.bonuses);
      expect(other.choices?.kinds.length, item.id).toBe(item.choices?.kinds.length);
      expect([other.name, other.otherName]).toEqual([item.otherName, item.name]);
      expect(dice(other.text), item.id).toEqual(dice(item.text));
    }
  });
});

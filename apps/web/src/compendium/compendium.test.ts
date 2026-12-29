import { LANGUAGES, newArmor, newItem, newSpell, newWeapon, type Language } from '@app/dnd5e';
import { SRD_LIBRARY } from '@app/dnd5e/compendium';
import { SRD_MONSTERS, type Monster } from '@app/dnd5e/monsters';
import { describe, expect, it } from 'vitest';
import { castsSpells, findSpellNames } from '../bestiary/spell-names.js';
import { openerFor } from '../text/links.js';
import {
  describeArmor,
  describeDuration,
  describeItem,
  describeSpell,
  formatCost,
  formatPurse,
  formatWeight,
} from './describe.js';
import { lookOf } from './looks.js';
import { filterItems, filterSpells, type ItemFilter, type SpellFilter } from './search.js';

describe('search in the compendium', () => {
  const items = (filter: Partial<ItemFilter>, language: Language = 'en') =>
    filterItems(SRD_LIBRARY[language].items, {
      query: '',
      category: null,
      rarity: null,
      ...filter,
    });
  const spells = (filter: Partial<SpellFilter>, language: Language = 'en') =>
    filterSpells(SRD_LIBRARY[language].spells, { query: '', level: null, caster: null, ...filter });

  it('finds names in both languages', () => {
    for (const language of LANGUAGES) {
      expect(items({ query: 'pocao cura' }, language).map(({ id }) => id)).toEqual([
        'potion-of-healing',
      ]);
    }
    expect(spells({ query: 'fireball' }, 'pt').map(({ name }) => name)).toContain('Bola de Fogo');
    expect(spells({ query: 'bola fogo' }).map(({ name }) => name)).toContain('Fireball');
  });

  it('narrows by what each thing is', () => {
    for (const item of items({ category: 'weapon', rarity: 'none' })) {
      expect(item.weapon).not.toBeNull();
      expect(item.rarity).toBeNull();
    }
    const cantrips = spells({ level: 0, caster: 'cleric' }).map(({ id }) => id);
    expect(cantrips).toContain('sacred-flame');
    expect(cantrips).not.toContain('fire-bolt');
    expect(items({})).toHaveLength(SRD_LIBRARY.en.items.length);
    expect(spells({})).toHaveLength(SRD_LIBRARY.en.spells.length);
  });
});

describe('what items and spells say about themselves', () => {
  it('reads like the rules', () => {
    const sword = { ...newItem(), weapon: { ...newWeapon(), training: 'martial' as const } };
    expect(describeItem({ ...sword, category: 'weapon', rarity: 'rare' })).toBe(
      'Martial weapon · Rare',
    );
    expect(describeArmor({ ...newArmor(), kind: 'medium', base: 14, bonus: 1 })).toBe(
      '15 + Dexterity (max +2)',
    );
    expect(describeArmor({ ...newArmor(), kind: 'shield', bonus: 2 })).toBe('+2');
    expect(describeSpell(newSpell())).toBe('1st-level evocation');
    expect(describeSpell({ ...newSpell(), level: 0 })).toBe('Evocation cantrip');
    const long = { ...newSpell(), duration: 'Up to 1 hour', concentration: true };
    expect(describeDuration(long)).toBe('Concentration, up to 1 hour');
  });

  it('counts coins and weights', () => {
    expect([1500, 25, 105, 0].map(formatCost)).toEqual(['15 gp', '2 sp, 5 cp', '1 gp, 5 cp', '']);
    const purse = { platinum: 1, gold: 0, electrum: 0, silver: 12, copper: 0 };
    expect(formatPurse(purse)).toBe('1 pp, 12 sp');
    expect([1.5, 0.025, 0, 27.5].map(formatWeight)).toEqual([
      '3 lb.',
      '0.05 lb.',
      '0 lb.',
      '55 lb.',
    ]);
  });
});

describe('links', () => {
  const opened: string[] = [];
  const page = { id: 'page', chapter: '', title: 'Camel', text: '', place: null };
  const opener = (
    pages: (typeof page)[],
    monsters: readonly Monster[],
    language: Language = 'en',
  ) =>
    openerFor(
      {
        pages,
        bestiary: { creatures: [], monsters },
        compendium: { own: [], srd: SRD_LIBRARY[language] },
      },
      {
        onPage: (id) => opened.push(id),
        onEntry: ({ shelf, id }) => opened.push(`${shelf}/${id}`),
      },
    );

  it('open pages before creatures, items and spells', () => {
    opener([page], SRD_MONSTERS.en)('camel')?.();
    opener([], SRD_MONSTERS.en)('Camel')?.();
    // A player has no bestiary, and still finds the animal that is for sale.
    opener([], [])('Camel')?.();
    opener([], [])('fireball')?.();
    expect(opened).toEqual(['page', 'creatures/camel', 'items/camel', 'spells/fireball']);
    expect(opener([], [])('Goblin')).toBeUndefined();
  });

  it('open a chapter at its first page, unless a page has that name', () => {
    opened.length = 0;
    const [cellar, mill, camel] = [
      { ...page, id: 'cellar', title: 'The door', chapter: 'Camel' },
      { ...page, id: 'mill', title: 'The mill', chapter: 'The Cellar' },
      { ...page, id: 'below', title: 'Below', chapter: 'The Cellar' },
    ];
    const openerOf = opener([cellar, mill, camel], SRD_MONSTERS.en);
    openerOf('the cellar')?.();
    openerOf('Camel')?.();
    opener([cellar, page], SRD_MONSTERS.en)('Camel')?.();
    expect(opened).toEqual(['mill', 'cellar', 'page']);
  });

  it('open what a text calls by the name in the other language', () => {
    opened.length = 0;
    opener([], SRD_MONSTERS.en)('Carniçal')?.();
    opener([], SRD_MONSTERS.pt, 'pt')('Fireball')?.();
    expect(opened).toEqual(['creatures/ghoul', 'spells/fireball']);
  });

  it.each(LANGUAGES)('find every spell that a monster casts: %s', (language) => {
    const openerOf = opener([], [], language);
    const lists = SRD_MONSTERS[language].flatMap(({ statBlock }) =>
      statBlock.traits.filter(castsSpells).flatMap(({ text }) => text.split('\n').slice(1)),
    );
    const names = lists.flatMap((line) => findSpellNames(line).flatMap(({ spell }) => spell ?? []));
    expect(names.length).toBeGreaterThan(300);
    expect(names.filter((name) => !openerOf(name))).toEqual([]);
    for (const line of lists) {
      expect(findSpellNames(line).map(({ text }) => text)).toEqual(expect.any(Array));
      expect(
        findSpellNames(line)
          .map(({ text }) => text)
          .join(''),
      ).toBe(line);
    }
  });
});

describe('the picture of an item', () => {
  it('is the one of what it is made of, unless the item has a shape of its own', () => {
    const look = (id: string, baseId?: string) =>
      lookOf(
        SRD_LIBRARY.en.items.find((item) => item.id === id)!,
        baseId,
      );
    expect(look('longsword')).toBe('longsword');
    expect(look('weapon-1-2-or-3', 'shortbow')).toBe('shortbow');
    expect(look('armor-of-resistance', 'hide-armor')).toBe('hide-armor');
    expect(look('giant-slayer', 'greataxe')).toBe('greataxe');
    for (const own of ['flame-tongue', 'berserker-axe']) expect(look(own, 'greataxe')).toBe(own);
    expect(look('shield-1-2-or-3', 'shield')).toBe('shield-1-2-or-3');
  });
});

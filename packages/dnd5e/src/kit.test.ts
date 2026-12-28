import { formatFormula } from '@app/dice';
import { describe, expect, it } from 'vitest';
import { SRD_CATALOG, type SrdItem } from './compendium/index.js';
import {
  addCoins,
  armorClassOf,
  arrive,
  attackModifier,
  attacksOf,
  Belongings,
  carryingCapacity,
  castingNumbers,
  changeState,
  CharacterState,
  checkFormula,
  classSlots,
  COINS_MAX,
  emptyPurse,
  fitState,
  forge,
  HELD_ITEMS_MAX,
  kitOf,
  newItem,
  newSheet,
  newState,
  slotsLeft,
  spendSlot,
  splitCoins,
  wearPlaceOf,
  weightOf,
  withoutCoins,
  withoutItem,
  type Attack,
  type CharacterChange,
  type Check,
  type HeldItem,
  type Purse,
  type Sheet,
} from './index.js';

const catalog = SRD_CATALOG.en;
const findItem = (id: string) => catalog.item(id) as SrdItem | undefined;

/** Level 5: proficiency +3, Strength +3, Dexterity +2, Wisdom +4. */
const KIRA: Sheet = {
  ...newSheet(),
  level: 5,
  abilities: {
    strength: 16,
    dexterity: 14,
    constitution: 13,
    intelligence: 8,
    wisdom: 18,
    charisma: 10,
  },
  armorClass: 12,
  maxHitPoints: 40,
  spellcasting: { ability: 'wisdom', slots: classSlots('full', 5) },
};
const uuid = (number: number) => `0b6f1c1e-7a43-4c39-9a55-${String(number).padStart(12, '0')}`;
const held = (number: number, item: HeldItem['item'], more: Partial<HeldItem> = {}): HeldItem => ({
  id: uuid(number),
  item,
  quantity: 1,
  equipped: true,
  attuned: false,
  proficient: true,
  note: '',
  ...more,
});
const itemsOf = (...items: HeldItem[]) => kitOf({ items, spells: [] }, catalog).items;
const armorClass = (...items: HeldItem[]) => armorClassOf(KIRA, itemsOf(...items)).total;

describe('armor class', () => {
  it('comes from the armor worn, or from the sheet without any', () => {
    expect(armorClass()).toBe(12);
    expect(armorClass(held(1, 'leather-armor'))).toBe(13);
    expect(armorClass(held(1, 'plate-armor'))).toBe(18);
    expect(armorClass(held(1, 'plate-armor', { equipped: false }))).toBe(12);
    const nimble = { ...KIRA, abilities: { ...KIRA.abilities, dexterity: 20 } };
    expect(armorClassOf(nimble, itemsOf(held(1, 'half-plate'))).total).toBe(17);
  });

  it('adds shields, magic and what the sheet always adds, and says where it comes from', () => {
    const items = itemsOf(
      held(1, 'chain-mail'),
      held(2, 'shield'),
      held(3, 'ring-of-protection', { attuned: true }),
    );
    expect(armorClassOf({ ...KIRA, armorBonus: 1 }, items)).toEqual({
      total: 20,
      parts: [
        { name: 'Chain Mail', value: 16 },
        { name: 'Shield', value: 2 },
        { name: 'Ring of Protection', value: 1 },
        { name: null, value: 1 },
      ],
    });
  });

  it('leaves out magic that waits for attunement', () => {
    expect(armorClass(held(1, 'ring-of-protection'))).toBe(12);
    expect(armorClass(held(1, 'demon-armor'))).toBe(18);
    expect(armorClass(held(1, 'demon-armor', { attuned: true }))).toBe(19);
    expect(armorClass(held(1, 'animated-shield'))).toBe(14);
  });
});

describe('attacks with equipped weapons', () => {
  const attack = (item: HeldItem['item'], more?: Partial<HeldItem>) => {
    const found = attacksOf(KIRA, itemsOf(held(1, item, more)))[0]!;
    return [found.ability, attackModifier(KIRA, found), found.damage];
  };

  it('use the right ability', () => {
    expect(attack('longsword')).toEqual(['strength', 6, '1d8']);
    expect(attack('longbow')).toEqual(['dexterity', 5, '1d8']);
    // With finesse the better one counts.
    expect(attack('rapier')).toEqual(['strength', 6, '1d8']);
    expect(attack('dart')).toEqual(['strength', 6, '1d4']);
    const nimble = { ...KIRA, abilities: { ...KIRA.abilities, dexterity: 18 } };
    expect(attacksOf(nimble, itemsOf(held(1, 'rapier')))[0]!.ability).toBe('dexterity');
    expect(attacksOf(nimble, itemsOf(held(1, 'javelin')))[0]!.ability).toBe('strength');
  });

  it('count proficiency and magic', () => {
    expect(attack('longsword', { proficient: false })).toEqual(['strength', 3, '1d8']);
    expect(attack('dagger-of-venom')).toEqual(['strength', 7, '1d4 + 1']);
    expect(attack('sun-blade')).toEqual(['strength', 6, '1d8']);
    expect(attack('sun-blade', { attuned: true })).toEqual(['strength', 8, '1d8 + 2']);
  });

  it('come before the attacks of the sheet, and only when equipped', () => {
    const fist: Attack = {
      id: uuid(9),
      name: 'Punch',
      ability: 'strength',
      proficient: true,
      bonus: 0,
      damage: '',
      addsAbility: true,
      damageType: 'bludgeoning',
    };
    const items = itemsOf(held(1, 'longsword'), held(2, 'mace', { equipped: false }));
    const names = attacksOf({ ...KIRA, attacks: [fist] }, items).map(({ name }) => name);
    expect(names).toEqual(['Longsword', 'Punch']);
  });

  it('roll with one hand, both hands or a critical hit', () => {
    const kit = kitOf({ items: [held(1, 'longsword')], spells: [] }, catalog);
    const damage = (critical: boolean, versatile: boolean) =>
      formatFormula(
        checkFormula(
          KIRA,
          kit,
          { kind: 'damage', attackId: uuid(1), critical, versatile },
          'normal',
        )!,
      );
    expect(damage(false, false)).toBe('1d8 + 3');
    expect(damage(false, true)).toBe('1d10 + 3');
    expect(damage(true, true)).toBe('2d10 + 3');
  });
});

describe('spells', () => {
  const kit = kitOf(
    {
      items: [],
      spells: ['fire-bolt', 'fireball', 'cure-wounds', 'spiritual-weapon', 'false-life'].map(
        (spell, index) => ({ id: uuid(index), spell, prepared: true }),
      ),
    },
    catalog,
  );
  const roll = (spell: number, level: number, critical = false, sheet = KIRA) => {
    const check: Check = { kind: 'spell-roll', spellId: uuid(spell), index: 0, level, critical };
    return formatFormula(checkFormula(sheet, kit, check, 'normal')!);
  };

  it('have the numbers of who casts them', () => {
    expect(castingNumbers(KIRA)).toEqual({ saveDc: 15, attack: 7 });
    expect(castingNumbers(newSheet())).toBeUndefined();
    const check: Check = { kind: 'spell-attack', spellId: uuid(0) };
    expect(formatFormula(checkFormula(KIRA, kit, check, 'advantage')!)).toBe('2d20kh1 + 7');
    expect(checkFormula(newSheet(), kit, check, 'normal')).toBeUndefined();
    expect(
      checkFormula(KIRA, kit, { kind: 'spell-attack', spellId: uuid(99) }, 'normal'),
    ).toBeUndefined();
  });

  it('grow with the slot, and cantrips with the character', () => {
    expect([3, 5, 9].map((level) => roll(1, level))).toEqual(['8d6', '10d6', '14d6']);
    expect([1, 2].map((level) => roll(2, level))).toEqual(['1d8 + 4', '2d8 + 4']);
    // Every two levels above the second.
    expect([2, 3, 4, 6].map((level) => roll(3, level))).toEqual([
      '1d8 + 4',
      '1d8 + 4',
      '2d8 + 4',
      '3d8 + 4',
    ]);
    expect(roll(4, 3)).toBe('1d4 + 14');
    const bolts = [4, 5, 11, 17].map((level) => roll(0, 0, false, { ...KIRA, level }));
    expect(bolts).toEqual(['1d10', '2d10', '3d10', '4d10']);
    expect(roll(0, 0, true)).toBe('4d10');
  });

  it('have the slots of each class', () => {
    expect(classSlots('full', 1)).toEqual([2, 0, 0, 0, 0, 0, 0, 0, 0]);
    expect(classSlots('full', 20)).toEqual([4, 3, 3, 3, 3, 2, 2, 1, 1]);
    expect(classSlots('half', 1)).toEqual([0, 0, 0, 0, 0, 0, 0, 0, 0]);
    expect(classSlots('half', 5)).toEqual([4, 2, 0, 0, 0, 0, 0, 0, 0]);
    expect(classSlots('pact', 1)).toEqual([1, 0, 0, 0, 0, 0, 0, 0, 0]);
    expect(classSlots('pact', 9)).toEqual([0, 0, 0, 0, 2, 0, 0, 0, 0]);
    expect(classSlots('pact', 17)).toEqual([0, 0, 0, 0, 4, 0, 0, 0, 0]);
  });
});

describe('changes to what a character has', () => {
  const apply = (state: CharacterState, ...changes: CharacterChange[]) =>
    changes.reduce((next, change) => {
      const changed = changeState(KIRA, next, change, catalog);
      if (typeof changed === 'string') throw new Error(changed);
      return CharacterState.parse(changed);
    }, state);
  const add = (number: number, item: HeldItem['item'], quantity = 1, note = '') =>
    ({ kind: 'add-item', id: uuid(number), item, quantity, note }) as const;
  const wear = (number: number) =>
    ({ kind: 'change-item', id: uuid(number), to: { equipped: true } }) as const;

  it('adds more of the same to what is there', () => {
    const state = apply(
      newState(KIRA),
      add(1, 'torch', 5),
      add(2, 'torch', 3),
      add(3, 'torch', 1, 'wet'),
    );
    expect(state.items.map(({ id, quantity }) => [id, quantity])).toEqual([
      [uuid(1), 8],
      [uuid(3), 1],
    ]);
  });

  it('gives away some of a stack, or all of it', () => {
    const state = apply(newState(KIRA), add(1, 'arrows', 20, 'silvered'), add(2, 'torch'));
    const some = withoutItem(state, uuid(1), 8)!;
    expect(some.stack).toEqual({ item: 'arrows', quantity: 8, note: 'silvered' });
    expect(some.state.items.map(({ quantity }) => quantity)).toEqual([12, 1]);
    const all = withoutItem(some.state, uuid(1), 12)!;
    expect(all.state.items.map(({ item }) => item)).toEqual(['torch']);
    expect(withoutItem(all.state, uuid(1), 1)).toBeUndefined();
    expect(withoutItem(all.state, uuid(2), 2)).toBeUndefined();
    expect(withoutItem(all.state, uuid(2), 0)).toBeUndefined();
  });

  it('wears one armor and one shield at a time', () => {
    const state = apply(
      newState(KIRA),
      ...[add(1, 'leather-armor'), add(2, 'chain-mail'), add(3, 'shield'), add(4, 'longsword')],
      ...[wear(1), wear(3), wear(4), wear(2)],
    );
    expect(state.items.map(({ equipped }) => equipped)).toEqual([false, true, true, true]);
  });

  it('refuses what does not exist or does not fit', () => {
    const state = newState(KIRA);
    expect(changeState(KIRA, state, add(1, 'nothing'), catalog)).toBe('not-found');
    expect(changeState(KIRA, state, wear(1), catalog)).toBe('not-found');
    const full = {
      ...state,
      items: Array.from({ length: HELD_ITEMS_MAX }, (_, index) => held(index, 'mace')),
    };
    expect(changeState(KIRA, full, add(999, 'torch'), catalog)).toBe('limit-reached');
  });

  it('knows a spell only once', () => {
    const learn = (number: number) =>
      ({ kind: 'add-spell', id: uuid(number), spell: 'bless', prepared: false }) as const;
    const state = apply(newState(KIRA), learn(1), learn(2), {
      kind: 'change-spell',
      id: uuid(1),
      to: { prepared: true },
    });
    expect(state.spells).toEqual([{ id: uuid(1), spell: 'bless', prepared: true }]);
    expect(apply(state, { kind: 'remove-spell', id: uuid(1) }).spells).toEqual([]);
  });

  it('remembers which item of the SRD a copy was made from', () => {
    const own = { ...newItem(), name: 'Família' };
    const made = { ...add(1, own), basedOn: 'longsword' };
    const state = apply(newState(KIRA), made, { ...add(2, 'dagger'), basedOn: 'longsword' });
    // One of the SRD already says what it is.
    expect(state.items.map(({ basedOn }) => basedOn)).toEqual(['longsword', undefined]);
    const unknown = { ...made, id: uuid(3), basedOn: 'machine-gun' };
    expect(changeState(KIRA, state, unknown, catalog)).toBe('not-found');
    const to = { item: own, basedOn: 'machine-gun' };
    expect(changeState(KIRA, state, { kind: 'change-item', id: uuid(2), to }, catalog)).toBe(
      'not-found',
    );
  });

  it('spends slots and gets them back with a long rest', () => {
    let state = newState(KIRA);
    expect(slotsLeft(KIRA, state, 3)).toBe(2);
    state = spendSlot(KIRA, spendSlot(KIRA, state, 3)!, 3)!;
    expect(slotsLeft(KIRA, state, 3)).toBe(0);
    expect(spendSlot(KIRA, state, 3)).toBeUndefined();
    expect(spendSlot(KIRA, state, 9)).toBeUndefined();
    expect(apply(state, { kind: 'slots', level: 3, used: 9 }).slotsUsed[2]).toBe(2);
    expect(apply(state, { kind: 'slots', level: 3, used: 1 }).slotsUsed[2]).toBe(1);
    const tired = { ...state, hitPoints: 3, temporary: 4 };
    expect(apply(tired, { kind: 'long-rest' })).toEqual(newState(KIRA));
    const lesser = {
      ...KIRA,
      spellcasting: { ...KIRA.spellcasting, slots: classSlots('full', 1) },
    };
    expect(fitState(lesser, state).slotsUsed[2]).toBe(0);
  });

  it('puts coins together, as many as fit', () => {
    const purse = { ...emptyPurse(), gold: 5, copper: COINS_MAX };
    expect(addCoins(purse, { ...emptyPurse(), gold: 12, silver: 3, copper: 1 })).toEqual({
      ...{ platinum: 0, gold: 17, electrum: 0, silver: 3, copper: COINS_MAX },
    });
  });

  it('shares coins, changing the ones that are too few for everyone', () => {
    const purse = (coins: Partial<Purse>): Purse => ({ ...emptyPurse(), ...coins });
    expect(splitCoins(purse({ gold: 12 }), 4)).toEqual({
      each: purse({ gold: 3 }),
      left: purse({}),
    });
    // Ten gold pieces for three: 3 gp, 3 sp and 3 cp for each, and one copper piece too many.
    expect(splitCoins(purse({ gold: 10 }), 3)).toEqual({
      each: purse({ gold: 3, silver: 3, copper: 3 }),
      left: purse({ copper: 1 }),
    });
    expect(splitCoins(purse({ platinum: 1, electrum: 3 }), 2)).toEqual({
      each: purse({ gold: 5, electrum: 1, silver: 2, copper: 5 }),
      left: purse({}),
    });
    const all = purse({ platinum: 7, gold: 85, electrum: 3, silver: 9, copper: 11 });
    expect(splitCoins(all, 1)).toEqual({ each: all, left: purse({}) });
    const inCopper = ({ platinum, gold, electrum, silver, copper }: Purse) =>
      platinum * 1000 + gold * 100 + electrum * 50 + silver * 10 + copper;
    for (const people of [2, 3, 5, 6, 7]) {
      const { each, left } = splitCoins(all, people);
      expect(inCopper(each) * people + inCopper(left)).toBe(inCopper(all));
      expect(inCopper(left)).toBeLessThan(people);
    }
    expect(withoutCoins(all, purse({ gold: 85 }))).toEqual({ ...all, gold: 0 });
    expect(withoutCoins(all, purse({ gold: 86 }))).toBeUndefined();
  });

  it('weighs what is carried', () => {
    expect(weightOf(itemsOf(held(1, 'chain-mail'), held(2, 'dart', { quantity: 10 })))).toBe(28.75);
    expect(carryingCapacity(KIRA)).toBe(120);
  });
});

it('arrives in another campaign rested, with what they know and maybe what they own', () => {
  const fresh = newState(KIRA);
  const spells = [{ id: uuid(1), spell: 'fireball', prepared: true }];
  const owned = { items: [held(2, 'chain-mail')], coins: { ...emptyPurse(), gold: 15 } };
  const tired = { ...fresh, ...owned, spells, hitPoints: 4, temporary: 3 };
  expect(arrive(KIRA, tired, true)).toEqual({ ...fresh, ...owned, spells });
  expect(arrive(KIRA, tired, false)).toEqual({ ...fresh, spells });
  expect(Belongings.parse(tired)).toEqual({ ...owned, spells });
});

describe('magic items made of ordinary ones', () => {
  it('keep the magic and take the numbers', () => {
    const tongue = findItem('flame-tongue')!;
    const sword = forge(tongue, tongue.choices!, findItem('greatsword')!);
    expect(sword).toMatchObject({
      ...{ name: 'Flame Tongue (Greatsword)', rarity: 'rare', attunement: '', weight: 3 },
      weapon: { damage: '2d6', bonus: 0 },
      text: tongue.text,
    });
    const avenger = findItem('holy-avenger')!;
    expect(forge(avenger, avenger.choices!, findItem('longsword')!).weapon!.bonus).toBe(3);
  });

  it('come in several bonuses', () => {
    const armor = findItem('armor-1-2-or-3')!;
    const plate = forge(armor, armor.choices!, findItem('plate-armor')!, armor.choices!.bonuses[1]);
    expect(plate).toMatchObject({ name: 'Plate Armor +2', rarity: 'very-rare' });
    expect(armorClass(held(1, plate))).toBe(20);
  });

  it('may lose what makes armor heavy', () => {
    const mithral = findItem('mithral-armor')!;
    const plate = forge(mithral, mithral.choices!, findItem('plate-armor')!);
    expect(plate.armor).toMatchObject({ base: 18, strength: 0, noisy: false });
  });
});

it('finds spells and items by id, in each language', () => {
  expect(catalog.spell('fireball')).toMatchObject({ name: 'Fireball', level: 3 });
  expect(catalog.item('longsword')).toMatchObject({ name: 'Longsword', cost: 1500 });
  expect(SRD_CATALOG.pt.spell('fireball')).toMatchObject({ name: 'Bola de Fogo', level: 3 });
  expect(SRD_CATALOG.pt.item('longsword')).toMatchObject({ name: 'Espada Longa' });
  expect(catalog.item('nothing')).toBeUndefined();
});

it('knows where each item is worn or held', () => {
  const places = [
    ...['chain-mail', 'studded-leather', 'shield', 'longsword', 'quarterstaff'],
    ...['wand-of-magic-missiles', 'flame-tongue', 'ring-of-protection', 'cloak-of-protection'],
    ...['boots-of-elvenkind', 'potion-of-healing', 'torch', 'thieves-tools'],
  ].map((id) => wearPlaceOf(findItem(id)!));
  expect(places).toEqual([
    ...['body', 'body', 'shield', 'hand', 'hand', 'hand', 'hand', 'ring', 'other', 'other'],
    ...[null, null, null],
  ]);
});

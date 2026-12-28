import { z } from 'zod';
import { wearPlaceOf } from './equipment.js';
import { HitPoints } from './hit-points.js';
import { CARD_NOTE_MAX, Item, ITEM_NAME_MAX } from './items.js';
import { noSlots, SlotCounts, SPELL_LEVEL_MAX, type Sheet } from './sheet.js';
import { Spell } from './spells.js';

export const HELD_ITEMS_MAX = 100;
export const KNOWN_SPELLS_MAX = 100;
export const QUANTITY_MAX = 9999;
export const COINS_MAX = 9_999_999;

/** Something of the SRD by its name in English, such as "longsword". */
export const SrdId = z
  .string()
  .max(ITEM_NAME_MAX)
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);

/** An item a character has: one of the SRD, or a copy of their own of any other. */
export const HeldItem = z.strictObject({
  id: z.uuid(),
  item: z.union([SrdId, Item]),
  quantity: z.int().min(0).max(QUANTITY_MAX),
  /** Worn or in the hand: only then do weapons and armor count. */
  equipped: z.boolean(),
  attuned: z.boolean(),
  /** Whether the character knows how to use this weapon. */
  proficient: z.boolean(),
  note: z.string().trim().max(CARD_NOTE_MAX),
  /**
   * The picture a copy came with, wherever pictures are kept. One of the SRD has none
   * of its own: what everyone sees for it can change.
   */
  pictureId: z.uuid().optional(),
  /** The item of the SRD a copy was made from, which it looks like without a picture. */
  basedOn: SrdId.optional(),
});
export type HeldItem = z.infer<typeof HeldItem>;

/** Items as they change hands: what they are, how many, and what they look like. */
export const ItemStack = HeldItem.pick({
  item: true,
  note: true,
  pictureId: true,
  basedOn: true,
}).extend({ quantity: z.int().min(1).max(QUANTITY_MAX) });
export type ItemStack = z.infer<typeof ItemStack>;

/** A spell a character knows, in the same way. */
export const KnownSpell = z.strictObject({
  id: z.uuid(),
  spell: z.union([SrdId, Spell]),
  prepared: z.boolean(),
});
export type KnownSpell = z.infer<typeof KnownSpell>;

/** From the most to the least valuable. */
export const COINS = ['platinum', 'gold', 'electrum', 'silver', 'copper'] as const;
export type Coin = (typeof COINS)[number];

const Amount = z.int().min(0).max(COINS_MAX);
export const Purse = z.strictObject({
  platinum: Amount,
  gold: Amount,
  electrum: Amount,
  silver: Amount,
  copper: Amount,
});
export type Purse = z.infer<typeof Purse>;

export function emptyPurse(): Purse {
  return { platinum: 0, gold: 0, electrum: 0, silver: 0, copper: 0 };
}

/** Whether there is anything in it. */
export const hasCoins = (purse: Purse): boolean => COINS.some((coin) => purse[coin] > 0);

/** The coins of both, as many as a purse can have. */
export function addCoins(purse: Purse, more: Purse): Purse {
  const both = { ...purse };
  for (const coin of COINS) both[coin] = Math.min(COINS_MAX, purse[coin] + more[coin]);
  return both;
}

/** What is left without some of the coins; undefined when there are not as many. */
export function withoutCoins(purse: Purse, fewer: Purse): Purse | undefined {
  const rest = { ...purse };
  for (const coin of COINS) rest[coin] = purse[coin] - fewer[coin];
  return COINS.every((coin) => rest[coin] >= 0) ? rest : undefined;
}

/** The smaller coins one is changed for when it cannot be shared; few people use electrum. */
const CHANGE: Record<Coin, readonly [coin: Coin, count: number] | null> = {
  platinum: ['gold', 10],
  gold: ['silver', 10],
  electrum: ['silver', 5],
  silver: ['copper', 10],
  copper: null,
};

/**
 * The same for each of some people. Coins that are too few for everyone are changed for
 * smaller ones, so at most a few copper pieces are left over.
 */
export function splitCoins(
  purse: Purse,
  people: number,
): { readonly each: Purse; readonly left: Purse } {
  const [each, left, rest] = [emptyPurse(), emptyPurse(), { ...purse }];
  // From the largest coin to the smallest.
  for (const coin of COINS) {
    each[coin] = Math.floor(rest[coin] / people);
    const over = rest[coin] % people;
    const change = CHANGE[coin];
    if (change) rest[change[0]] += over * change[1];
    else left[coin] = over;
  }
  return { each, left };
}

/** How a character is right now and what they carry; it changes all the time during play. */
export const CharacterState = HitPoints.extend({
  items: z.array(HeldItem).max(HELD_ITEMS_MAX),
  coins: Purse,
  spells: z.array(KnownSpell).max(KNOWN_SPELLS_MAX),
  /** Slots spent since the last long rest. */
  slotsUsed: SlotCounts,
});
export type CharacterState = z.infer<typeof CharacterState>;

export function newState({ maxHitPoints }: Pick<Sheet, 'maxHitPoints'>): CharacterState {
  return {
    hitPoints: maxHitPoints,
    temporary: 0,
    items: [],
    coins: emptyPurse(),
    spells: [],
    slotsUsed: noSlots(),
  };
}

/** What goes with a character who leaves for another campaign, read from their state. */
export const Belongings = z.object(
  CharacterState.pick({ items: true, coins: true, spells: true }).shape,
);
export type Belongings = z.infer<typeof Belongings>;

/** Someone who arrives in a campaign: rested, with what they know and maybe what they own. */
export function arrive(
  sheet: Pick<Sheet, 'maxHitPoints'>,
  { items, coins, spells }: Belongings,
  withItems: boolean,
): CharacterState {
  return { ...newState(sheet), spells, ...(withItems && { items, coins }) };
}

/** The state after the sheet itself changed: never above the new maximums. */
export function fitState(
  { maxHitPoints, spellcasting }: Pick<Sheet, 'maxHitPoints' | 'spellcasting'>,
  state: CharacterState,
): CharacterState {
  return {
    ...state,
    hitPoints: Math.min(maxHitPoints, state.hitPoints),
    slotsUsed: state.slotsUsed.map((used, index) => Math.min(used, spellcasting.slots[index]!)),
  };
}

/** Where the items and spells of the SRD come from (see compendium/index.ts). */
export interface Catalog {
  item(id: string): Item | undefined;
  spell(id: string): Spell | undefined;
}

/** What a character has, with everything looked up. */
export type KitItem = Omit<HeldItem, 'item'> & {
  readonly item: Item;
  /** Null for one that only this character has. */
  readonly srdId: string | null;
};
export type KitSpell = Omit<KnownSpell, 'spell'> & { readonly spell: Spell };
export interface Kit {
  readonly items: readonly KitItem[];
  readonly spells: readonly KitSpell[];
}

export const EMPTY_KIT: Kit = { items: [], spells: [] };

/** Leaves out what the catalog does not know. */
export function kitOf(
  { items, spells }: Pick<CharacterState, 'items' | 'spells'>,
  catalog: Catalog,
): Kit {
  return {
    items: items.flatMap((held) => {
      const srdId = typeof held.item === 'string' ? held.item : null;
      const item = typeof held.item === 'string' ? catalog.item(held.item) : held.item;
      return item ? [{ ...held, item, srdId }] : [];
    }),
    spells: spells.flatMap((known) => {
      const spell = typeof known.spell === 'string' ? catalog.spell(known.spell) : known.spell;
      return spell ? [{ ...known, spell }] : [];
    }),
  };
}

/** One change to what a character has. The ids of new things come with them. */
export const CharacterChange = z.discriminatedUnion('kind', [
  ItemStack.extend({ kind: z.literal('add-item'), id: z.uuid() }),
  z.strictObject({
    kind: z.literal('change-item'),
    id: z.uuid(),
    to: HeldItem.omit({ id: true }).partial(),
  }),
  z.strictObject({ kind: z.literal('remove-item'), id: z.uuid() }),
  z.strictObject({ kind: z.literal('coins'), coins: Purse }),
  z.strictObject({
    kind: z.literal('add-spell'),
    id: z.uuid(),
    spell: KnownSpell.shape.spell,
    prepared: z.boolean(),
  }),
  z.strictObject({
    kind: z.literal('change-spell'),
    id: z.uuid(),
    to: KnownSpell.omit({ id: true }).partial(),
  }),
  z.strictObject({ kind: z.literal('remove-spell'), id: z.uuid() }),
  z.strictObject({
    kind: z.literal('slots'),
    level: z.int().min(1).max(SPELL_LEVEL_MAX),
    used: SlotCounts.element,
  }),
  z.strictObject({ kind: z.literal('long-rest') }),
]);
export type CharacterChange = z.infer<typeof CharacterChange>;

/** Why a change cannot be made. */
export type ChangeProblem = 'not-found' | 'limit-reached';

/** The state after a change, or what is in its way. */
export function changeState(
  sheet: Pick<Sheet, 'maxHitPoints' | 'spellcasting'>,
  state: CharacterState,
  change: CharacterChange,
  catalog: Catalog,
): CharacterState | ChangeProblem {
  switch (change.kind) {
    case 'add-item':
      return addItem(state, change, catalog);
    case 'change-item': {
      const { id, to } = change;
      if (!state.items.some((held) => held.id === id)) return 'not-found';
      if (typeof to.item === 'string' && !catalog.item(to.item)) return 'not-found';
      if (to.basedOn && !catalog.item(to.basedOn)) return 'not-found';
      const items = state.items.map((held) => (held.id === id ? { ...held, ...to } : held));
      return { ...state, items: to.equipped ? takeOffOthers(items, id, catalog) : items };
    }
    case 'remove-item':
      return { ...state, items: state.items.filter(({ id }) => id !== change.id) };
    case 'coins':
      return { ...state, coins: change.coins };
    case 'add-spell': {
      const { id, spell, prepared } = change;
      if (typeof spell === 'string') {
        if (!catalog.spell(spell)) return 'not-found';
        if (state.spells.some((known) => known.spell === spell)) return state;
      }
      if (state.spells.length >= KNOWN_SPELLS_MAX) return 'limit-reached';
      return { ...state, spells: [...state.spells, { id, spell, prepared }] };
    }
    case 'change-spell': {
      const { id, to } = change;
      if (!state.spells.some((known) => known.id === id)) return 'not-found';
      if (typeof to.spell === 'string' && !catalog.spell(to.spell)) return 'not-found';
      return {
        ...state,
        spells: state.spells.map((known) => (known.id === id ? { ...known, ...to } : known)),
      };
    }
    case 'remove-spell':
      return { ...state, spells: state.spells.filter(({ id }) => id !== change.id) };
    case 'slots': {
      const most = sheet.spellcasting.slots[change.level - 1]!;
      return withSlotsUsed(state, change.level, Math.min(most, change.used));
    }
    case 'long-rest':
      return {
        ...state,
        hitPoints: sheet.maxHitPoints,
        temporary: 0,
        slotsUsed: noSlots(),
      };
  }
}

/**
 * The state without some of an item, and these as they change hands; undefined when there
 * are not as many.
 */
export function withoutItem(
  state: CharacterState,
  id: string,
  quantity: number,
): { readonly state: CharacterState; readonly stack: ItemStack } | undefined {
  const held = state.items.find((one) => one.id === id);
  if (!held || quantity < 1 || quantity > held.quantity) return undefined;
  const { item, note, pictureId, basedOn } = held;
  const rest = held.quantity - quantity;
  return {
    state: {
      ...state,
      items: state.items.flatMap((one) => {
        if (one !== held) return [one];
        return rest > 0 ? [{ ...held, quantity: rest }] : [];
      }),
    },
    stack: { item, note, quantity, ...(pictureId && { pictureId }), ...(basedOn && { basedOn }) },
  };
}

/** The slots of a level still to spend. */
export function slotsLeft(
  { spellcasting }: Pick<Sheet, 'spellcasting'>,
  { slotsUsed }: Pick<CharacterState, 'slotsUsed'>,
  level: number,
): number {
  return Math.max(0, (spellcasting.slots[level - 1] ?? 0) - (slotsUsed[level - 1] ?? 0));
}

/** The state after casting with a slot of a level; undefined without one left. */
export function spendSlot(
  sheet: Pick<Sheet, 'spellcasting'>,
  state: CharacterState,
  level: number,
): CharacterState | undefined {
  if (slotsLeft(sheet, state, level) === 0) return undefined;
  return withSlotsUsed(state, level, state.slotsUsed[level - 1]! + 1);
}

function withSlotsUsed(state: CharacterState, level: number, used: number): CharacterState {
  return {
    ...state,
    slotsUsed: state.slotsUsed.map((count, index) => (index === level - 1 ? used : count)),
  };
}

/** More of an ordinary item a character already has just adds to it. */
function addItem(
  state: CharacterState,
  { id, item, quantity, note, pictureId, basedOn }: Extract<CharacterChange, { kind: 'add-item' }>,
  catalog: Catalog,
): CharacterState | ChangeProblem {
  if (typeof item === 'string') {
    if (!catalog.item(item)) return 'not-found';
    const same = state.items.find(
      (held) => held.item === item && held.note === note && !held.attuned,
    );
    if (same) {
      const total = Math.min(QUANTITY_MAX, same.quantity + quantity);
      return {
        ...state,
        items: state.items.map((held) => (held === same ? { ...held, quantity: total } : held)),
      };
    }
  }
  if (basedOn && !catalog.item(basedOn)) return 'not-found';
  if (state.items.length >= HELD_ITEMS_MAX) return 'limit-reached';
  if (state.items.some((held) => held.id === id)) return state;
  const held = {
    ...{ id, item, quantity, equipped: false, attuned: false, proficient: true, note },
    ...(typeof item !== 'string' && pictureId && { pictureId }),
    ...(typeof item !== 'string' && basedOn && { basedOn }),
  };
  return { ...state, items: [...state.items, held] };
}

/** Nobody wears two suits of armor or carries two shields. */
function takeOffOthers(items: HeldItem[], id: string, catalog: Catalog): HeldItem[] {
  const placeOf = ({ item }: HeldItem) => {
    const known = typeof item === 'string' ? catalog.item(item) : item;
    return known && wearPlaceOf(known);
  };
  const put = items.find((held) => held.id === id);
  const place = put && placeOf(put);
  if (place !== 'body' && place !== 'shield') return items;
  return items.map((held) =>
    held.id !== id && held.equipped && placeOf(held) === place
      ? { ...held, equipped: false }
      : held,
  );
}

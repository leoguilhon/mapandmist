import { z } from 'zod';
import { ARMOR_CLASS_MAX, ATTACK_BONUS_MAX, DiceText, SCORE_MAX, ShortText } from './sheet.js';

/** What a sword, a rope or a magic ring is. Whose it is, is in the state of a character. */

export const ITEM_CATEGORIES = [
  'weapon',
  'armor',
  'ammunition',
  'gear',
  'tool',
  'mount',
  'potion',
  'scroll',
  'ring',
  'rod',
  'staff',
  'wand',
  'wondrous',
] as const;
export type ItemCategory = (typeof ITEM_CATEGORIES)[number];

export const RARITIES = [
  'common',
  'uncommon',
  'rare',
  'very-rare',
  'legendary',
  'artifact',
  'varies',
] as const;
export type Rarity = (typeof RARITIES)[number];

export const WEAPON_PROPERTIES = [
  'ammunition',
  'finesse',
  'heavy',
  'light',
  'loading',
  'reach',
  'special',
  'thrown',
  'two-handed',
] as const;
export type WeaponProperty = (typeof WEAPON_PROPERTIES)[number];

export const ITEM_NAME_MAX = 60;
export const CARD_TEXT_MAX = 10_000;
export const CARD_NOTE_MAX = 120;
/** In copper pieces: a million gold pieces. */
export const COST_MAX = 100_000_000;
/** In kilograms. */
export const WEIGHT_MAX = 10_000;

export const Weapon = z.strictObject({
  training: z.enum(['simple', 'martial']),
  /** Ranged weapons use Dexterity, the others Strength, or the better one with finesse. */
  ranged: z.boolean(),
  damage: DiceText,
  damageType: ShortText,
  /** The damage with both hands; empty for a weapon that makes no difference. */
  versatile: DiceText,
  properties: z.array(z.enum(WEAPON_PROPERTIES)).max(WEAPON_PROPERTIES.length),
  /** How far it is thrown or shot, such as "6/18 m"; may be empty. */
  range: ShortText,
  /** Added to the attack and to the damage, as by a magic weapon. */
  bonus: z.int().min(-ATTACK_BONUS_MAX).max(ATTACK_BONUS_MAX),
});
export type Weapon = z.infer<typeof Weapon>;

/** Light, medium and heavy armor take the place of the unarmored class; the rest adds to it. */
export const ARMOR_KINDS = ['light', 'medium', 'heavy', 'shield', 'other'] as const;
export type ArmorKind = (typeof ARMOR_KINDS)[number];

/** What an item does to the armor class; a ring of protection has this too. */
export const Armor = z.strictObject({
  kind: z.enum(ARMOR_KINDS),
  /** Before Dexterity; without meaning for shields and the rest. */
  base: z.int().min(0).max(ARMOR_CLASS_MAX),
  bonus: z.int().min(-ATTACK_BONUS_MAX).max(ATTACK_BONUS_MAX),
  /** Whoever has less moves slower in it; 0 for none. */
  strength: z.int().min(0).max(SCORE_MAX),
  /** Whether hiding in it is harder. */
  noisy: z.boolean(),
});
export type Armor = z.infer<typeof Armor>;

export const Item = z.strictObject({
  name: z.string().trim().min(1).max(ITEM_NAME_MAX),
  category: z.enum(ITEM_CATEGORIES),
  /** Null for what is not magic. */
  rarity: z.enum(RARITIES).nullable(),
  /** What the category leaves open, such as "qualquer espada"; may be empty. */
  note: z.string().trim().max(CARD_NOTE_MAX),
  /** Who can attune to it, such as "por um mago"; empty for anyone, null when nobody has to. */
  attunement: z.string().trim().max(CARD_NOTE_MAX).nullable(),
  /** In copper pieces; 0 for what has no price. */
  cost: z.int().min(0).max(COST_MAX),
  weight: z.number().min(0).max(WEIGHT_MAX),
  weapon: Weapon.nullable(),
  armor: Armor.nullable(),
  text: z.string().trim().max(CARD_TEXT_MAX),
});
export type Item = z.infer<typeof Item>;

/** An item to fill in. */
export function newItem(): Item {
  return {
    name: '',
    category: 'gear',
    rarity: null,
    note: '',
    attunement: null,
    cost: 0,
    weight: 0,
    weapon: null,
    armor: null,
    text: '',
  };
}

/** Only what an item is, without what a list adds to it, such as an id. */
export function copyItem(item: Item): Item {
  const { name, category, rarity, note, attunement, cost, weight, weapon, armor, text } = item;
  return { name, category, rarity, note, attunement, cost, weight, weapon, armor, text };
}

export function newWeapon(): Weapon {
  return {
    training: 'simple',
    ranged: false,
    damage: '1d6',
    damageType: '',
    versatile: '',
    properties: [],
    range: '',
    bonus: 0,
  };
}

export function newArmor(): Armor {
  return { kind: 'light', base: 11, bonus: 0, strength: 0, noisy: false };
}

/** What the rules leave open about a magic item, to choose when someone gets it. */
export interface ItemChoices {
  /** Ids of the ordinary items it can be made of, such as every sword. */
  readonly bases: readonly string[];
  /** The bonuses it comes in; empty when it is always the same. */
  readonly bonuses: readonly ItemBonus[];
  /** What it always adds to the base. */
  readonly plus: number;
  /** Whether it takes away what makes armor heavy and noisy. */
  readonly unburdened: boolean;
  /** Its varieties, which only differ in the text, such as the giants of a potion. */
  readonly kinds: readonly string[];
}

export interface ItemBonus {
  readonly bonus: number;
  readonly rarity: Rarity;
}

/**
 * A magic item made out of an ordinary one: "Flame Tongue" as a longsword, or
 * a chain mail +1. It keeps the magic text and takes the numbers of the base.
 */
export function forge(
  magic: Item,
  { plus, unburdened }: Pick<ItemChoices, 'plus' | 'unburdened'>,
  base: Item,
  choice?: ItemBonus,
): Item {
  const bonus = plus + (choice?.bonus ?? 0);
  const name = choice ? `${base.name} +${choice.bonus}` : `${magic.name} (${base.name})`;
  return {
    ...copyItem(magic),
    name: name.slice(0, ITEM_NAME_MAX),
    rarity: choice?.rarity ?? magic.rarity,
    note: '',
    weight: base.weight,
    weapon: base.weapon && { ...base.weapon, bonus: base.weapon.bonus + bonus },
    armor: base.armor && {
      ...base.armor,
      bonus: base.armor.bonus + bonus,
      ...(unburdened && { strength: 0, noisy: false }),
    },
  };
}

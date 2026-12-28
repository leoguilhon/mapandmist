import type { Ability } from './abilities.js';
import type { KitItem } from './character-state.js';
import type { Item, ItemCategory, Weapon } from './items.js';
import { abilityModifier, type Attack, type Sheet } from './sheet.js';

/** Nobody attunes to more items at once. */
export const ATTUNED_MAX = 3;

/** Whether the magic of an item works: worn or held and, if it asks for it, attuned. */
export function isWorking({ item, equipped, attuned }: KitItem): boolean {
  return equipped && (item.attunement === null || attuned);
}

/** The armor class with everything it is made of. */
export interface ArmorClass {
  readonly total: number;
  readonly parts: readonly {
    /** The item, or null for what the sheet says. */
    readonly name: string | null;
    readonly value: number;
  }[];
}

/** The class of the sheet, or that of the armor worn, and what shields and magic add. */
export function armorClassOf(sheet: Sheet, items: readonly KitItem[]): ArmorClass {
  const worn = items.flatMap((held) => {
    const { armor, name } = held.item;
    if (!armor || !held.equipped) return [];
    // Armor protects without attunement, but not with its magic.
    return [{ name, armor: { ...armor, bonus: magicBonus(held, armor.bonus) } }];
  });
  const body = worn.find(({ armor }) => isBodyArmor(armor.kind));
  const parts = [
    body
      ? { name: body.name, value: bodyClass(sheet, body.armor) }
      : { name: null, value: sheet.armorClass },
    ...worn
      .filter(({ armor }) => !isBodyArmor(armor.kind) && armor.bonus !== 0)
      .map(({ name, armor }) => ({ name, value: armor.bonus })),
    ...(sheet.armorBonus === 0 ? [] : [{ name: null, value: sheet.armorBonus }]),
  ];
  return { total: parts.reduce((sum, { value }) => sum + value, 0), parts };
}

export function isBodyArmor(kind: NonNullable<Item['armor']>['kind']): boolean {
  return kind === 'light' || kind === 'medium' || kind === 'heavy';
}

function bodyClass(sheet: Sheet, { kind, base, bonus }: NonNullable<Item['armor']>): number {
  const dexterity = abilityModifier(sheet, 'dexterity');
  const added = kind === 'light' ? dexterity : kind === 'medium' ? Math.min(2, dexterity) : 0;
  return base + bonus + added;
}

/** A shield protects by itself; the bonus of a magic item waits for attunement. */
function magicBonus(held: KitItem, bonus: number): number {
  if (isWorking(held)) return bonus;
  return held.item.armor?.kind === 'shield' ? Math.min(2, bonus) : 0;
}

/** Where something is worn or held; "other" is for boots, cloaks, amulets and the like. */
export const WEAR_PLACES = ['body', 'shield', 'hand', 'ring', 'other'] as const;
export type WearPlace = (typeof WEAR_PLACES)[number];

const HANDHELD: readonly ItemCategory[] = ['weapon', 'staff', 'rod', 'wand'];

/** Where an item is worn or held, or null for what just lies in the backpack. */
export function wearPlaceOf({ category, weapon, armor, attunement }: Item): WearPlace | null {
  if (armor?.kind === 'shield') return 'shield';
  if (armor ? isBodyArmor(armor.kind) : category === 'armor') return 'body';
  if (weapon || HANDHELD.includes(category)) return 'hand';
  if (category === 'ring') return 'ring';
  return armor || attunement !== null || category === 'wondrous' ? 'other' : null;
}

/** An attack of the sheet or with an equipped weapon. */
export interface AttackOption extends Attack {
  /** The damage with both hands, when that makes a difference. */
  readonly versatile: string;
  /** What else to know, for a weapon. */
  readonly weapon: Weapon | null;
}

/** Everything the character attacks with: first the equipped weapons, then the sheet's attacks. */
export function attacksOf(sheet: Sheet, items: readonly KitItem[]): AttackOption[] {
  const armed = items.flatMap((held): AttackOption[] => {
    const { weapon, name } = held.item;
    if (!weapon || !held.equipped) return [];
    const bonus = isWorking(held) ? weapon.bonus : 0;
    return [
      {
        id: held.id,
        name,
        ability: weaponAbility(sheet, weapon),
        proficient: held.proficient,
        bonus,
        damage: withBonus(weapon.damage, bonus),
        versatile: withBonus(weapon.versatile, bonus),
        addsAbility: true,
        damageType: weapon.damageType,
        weapon,
      },
    ];
  });
  return [...armed, ...sheet.attacks.map((attack) => ({ ...attack, versatile: '', weapon: null }))];
}

function weaponAbility(sheet: Sheet, { ranged, properties }: Weapon): Ability {
  const isDexterous =
    abilityModifier(sheet, 'dexterity') > abilityModifier(sheet, 'strength') &&
    properties.includes('finesse');
  // Thrown darts are ranged weapons with finesse, which leaves the choice open too.
  if (ranged && !properties.includes('finesse')) return 'dexterity';
  return isDexterous ? 'dexterity' : 'strength';
}

function withBonus(damage: string, bonus: number): string {
  if (damage === '' || bonus === 0) return damage;
  return `${damage} ${bonus > 0 ? '+' : '-'} ${Math.abs(bonus)}`;
}

/** The weight of everything a character carries, in kilograms. */
export function weightOf(items: readonly KitItem[]): number {
  const grams = items.reduce((sum, { item, quantity }) => sum + item.weight * 1000 * quantity, 0);
  return Math.round(grams) / 1000;
}

/** What a character can carry without trouble: 15 pounds for each point of Strength. */
export function carryingCapacity({ abilities }: Pick<Sheet, 'abilities'>): number {
  return abilities.strength * 7.5;
}

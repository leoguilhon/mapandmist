import { COINS, SPELL_LEVEL_MAX, type Item, type Purse, type Spell, type Weapon } from '@app/dnd5e';
import { signed, units } from '../characters/format.js';
import { copy } from '../copy.js';
import { language, locale } from '../language.js';

const { items: itemText, spells: spellText } = copy;

/** What a coin is worth in copper pieces. */
const WORTH = { platinum: 1000, gold: 100, electrum: 50, silver: 10, copper: 1 } as const;
const whole = new Intl.NumberFormat(locale);
const hundredths = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });

/**
 * What the rules call something in English, for those who read them in Portuguese and
 * also have books in English. The other way around it would only be noise.
 */
export function originalNameOf({
  name,
  otherName,
}: {
  readonly name: string;
  readonly otherName?: string;
}): string | undefined {
  return language === 'pt' && otherName !== name ? otherName : undefined;
}

/** "Martial weapon · Rare · any sword" */
export function describeItem({ category, rarity, note, weapon, armor }: Item): string {
  const kind =
    category === 'weapon' && weapon
      ? itemText.weapons[weapon.training]
      : category === 'armor' && armor
        ? itemText.armors[armor.kind]
        : itemText.categories[category];
  return [kind, rarity && itemText.rarities[rarity], note].filter(Boolean).join(' · ');
}

/** "3rd-level evocation" or "Evocation cantrip" */
export function describeSpell({ level, school }: Spell): string {
  const name = spellText.schools[school];
  return level === 0 ? spellText.cantripOf(name) : spellText.levelOf(name, level);
}

/** From the cantrips on. */
export const SPELL_LEVELS = Array.from({ length: SPELL_LEVEL_MAX + 1 }, (_, level) => level);

export function levelName(level: number): string {
  return level === 0 ? spellText.cantrip : spellText.level(level);
}

/** A price in the coins the tables of the rules use: gold, silver and copper. */
export function formatCost(copper: number): string {
  const parts: string[] = [];
  let left = copper;
  for (const coin of ['gold', 'silver', 'copper'] as const) {
    const count = Math.floor(left / WORTH[coin]);
    left -= count * WORTH[coin];
    if (count > 0) parts.push(`${whole.format(count)} ${itemText.shortCoins[coin]}`);
  }
  return parts.join(', ');
}

/** "12 gp, 5 sp"; empty without a coin. */
export function formatPurse(purse: Purse): string {
  return COINS.filter((coin) => purse[coin] > 0)
    .map((coin) => `${whole.format(purse[coin])} ${itemText.shortCoins[coin]}`)
    .join(', ');
}

/** "3 lb." or "1,5 kg", and grams for what is lighter than that. */
export function formatWeight(kilograms: number): string {
  const { unit, of } = units.weight;
  return unit === 'kg' && kilograms > 0 && kilograms < 1
    ? `${whole.format(Math.round(kilograms * 1000))} g`
    : `${hundredths.format(of(kilograms))} ${unit}`;
}

/** "light, finesse, versatile (1d10)" */
export function describeProperties({ properties, versatile }: Weapon): string {
  return [
    ...properties.map((property) => itemText.properties[property]),
    ...(versatile ? [itemText.versatile(versatile)] : []),
  ].join(', ');
}

/** "11 + Dexterity", or "+2" for a shield. */
export function describeArmor({ kind, base, bonus }: NonNullable<Item['armor']>): string {
  if (kind === 'shield' || kind === 'other') return signed(bonus);
  const dexterity =
    kind === 'light' ? itemText.withDexterity : kind === 'medium' ? itemText.withSomeDexterity : '';
  return `${base + bonus}${dexterity}`;
}

/** "V, S, M (a handful of flour)" */
export function describeComponents({ verbal, somatic, material }: Spell): string {
  const { components } = spellText;
  return [
    verbal && components.verbal,
    somatic && components.somatic,
    material && components.material(material),
  ]
    .filter(Boolean)
    .join(', ');
}

export function describeDuration({ duration, concentration }: Spell): string {
  return concentration ? spellText.concentrating(duration) : duration;
}

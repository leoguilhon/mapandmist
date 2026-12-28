import {
  modifierTerms,
  parseFormula,
  repeatFormula,
  simplifyFormula,
  type Formula,
} from '@app/dice';
import { z } from 'zod';
import { ABILITIES } from './abilities.js';
import { CARD_NOTE_MAX, CARD_TEXT_MAX } from './items.js';
import {
  abilityModifier,
  DiceText,
  noSlots,
  proficiencyBonus,
  ShortText,
  SPELL_LEVEL_MAX,
  type Sheet,
  type SlotCounts,
} from './sheet.js';

export const SCHOOLS = [
  'abjuration',
  'conjuration',
  'divination',
  'enchantment',
  'evocation',
  'illusion',
  'necromancy',
  'transmutation',
] as const;
export type School = (typeof SCHOOLS)[number];

/** The classes with a list of spells. */
export const CASTERS = [
  'bard',
  'cleric',
  'druid',
  'paladin',
  'ranger',
  'sorcerer',
  'warlock',
  'wizard',
] as const;
export type Caster = (typeof CASTERS)[number];

export const SPELL_NAME_MAX = 60;
export const SPELL_ROLLS_MAX = 6;
export const MATERIAL_MAX = 400;

const PLAIN_NUMBER = /^\d{1,3}$/;
const Line = z.string().trim().max(CARD_NOTE_MAX);

/** Damage a spell deals, hit points it gives back or any other number it asks for. */
export const SpellRoll = z.strictObject({
  kind: z.enum(['damage', 'healing', 'other']),
  dice: DiceText.min(1),
  /** The type of the damage, or what the number means; may be empty. */
  type: ShortText,
  /** Whether the spellcasting ability counts, as when healing wounds. */
  addsAbility: z.boolean(),
  /**
   * Added for every so many slot levels above the spell's own or, for a cantrip,
   * when the character reaches levels 5, 11 and 17. Dice or a plain number; empty
   * when nothing is.
   */
  higher: z.union([DiceText, z.string().regex(PLAIN_NUMBER)]),
  every: z.int().min(1).max(SPELL_LEVEL_MAX),
});
export type SpellRoll = z.infer<typeof SpellRoll>;

export const Spell = z.strictObject({
  name: z.string().trim().min(1).max(SPELL_NAME_MAX),
  /** 0 for a cantrip. */
  level: z.int().min(0).max(SPELL_LEVEL_MAX),
  school: z.enum(SCHOOLS),
  ritual: z.boolean(),
  castingTime: Line,
  range: Line,
  verbal: z.boolean(),
  somatic: z.boolean(),
  /** What it takes; empty when it takes nothing. */
  material: z.string().trim().max(MATERIAL_MAX),
  /** Without the word "concentration", which the next one says. */
  duration: Line,
  concentration: z.boolean(),
  classes: z.array(z.enum(CASTERS)).max(CASTERS.length),
  /** Whether the caster rolls to hit. */
  attack: z.boolean(),
  /** What the targets resist it with, if they can. */
  save: z.enum(ABILITIES).nullable(),
  rolls: z.array(SpellRoll).max(SPELL_ROLLS_MAX),
  text: z.string().trim().max(CARD_TEXT_MAX),
});
export type Spell = z.infer<typeof Spell>;

/** A spell to fill in. */
export function newSpell(): Spell {
  return {
    name: '',
    level: 1,
    school: 'evocation',
    ritual: false,
    castingTime: '1 action',
    range: '60 feet',
    verbal: true,
    somatic: true,
    material: '',
    duration: 'Instantaneous',
    concentration: false,
    classes: [],
    attack: false,
    save: null,
    rolls: [],
    text: '',
  };
}

/** Only what a spell is, without what a list adds to it, such as an id. */
export function copySpell(spell: Spell): Spell {
  const { name, level, school, ritual, castingTime, range, duration, concentration } = spell;
  const { verbal, somatic, material, classes, attack, save, rolls, text } = spell;
  return {
    ...{ name, level, school, ritual, castingTime, range, duration, concentration },
    ...{ verbal, somatic, material, classes, attack, save, rolls, text },
  };
}

export function newSpellRoll(): SpellRoll {
  return { kind: 'damage', dice: '1d6', type: '', addsAbility: false, higher: '', every: 1 };
}

/** The numbers of a spellcaster; undefined for someone who casts nothing. */
export function castingNumbers(
  sheet: Sheet,
): { readonly saveDc: number; readonly attack: number } | undefined {
  const { ability } = sheet.spellcasting;
  if (!ability) return undefined;
  const attack = abilityModifier(sheet, ability) + proficiencyBonus(sheet);
  return { saveDc: 8 + attack, attack };
}

/** What to roll for a spell cast at a level, which only matters for those that cost a slot. */
export function spellRollFormula(
  sheet: Sheet,
  spell: Pick<Spell, 'level'>,
  { dice, higher, every, addsAbility }: SpellRoll,
  level: number,
): Formula | undefined {
  const formula = parseFormula(dice);
  if (!formula) return undefined;
  const { ability } = sheet.spellcasting;
  const steps =
    spell.level === 0
      ? [5, 11, 17].filter((reached) => sheet.level >= reached).length
      : Math.floor(Math.max(0, level - spell.level) / every);
  return simplifyFormula([
    ...formula,
    ...repeatFormula(
      PLAIN_NUMBER.test(higher) ? modifierTerms(Number(higher)) : (parseFormula(higher) ?? []),
      steps,
    ),
    ...modifierTerms(addsAbility && ability ? abilityModifier(sheet, ability) : 0),
  ]);
}

/** How the classes gain spell slots: every level, half as fast, or few that come back sooner. */
export const SLOT_KINDS = ['full', 'half', 'pact'] as const;
export type SlotKind = (typeof SLOT_KINDS)[number];

/** Slots of a full spellcaster at each level, from the tables of the classes. */
const FULL_SLOTS = [
  [2],
  [3],
  [4, 2],
  [4, 3],
  [4, 3, 2],
  [4, 3, 3],
  [4, 3, 3, 1],
  [4, 3, 3, 2],
  [4, 3, 3, 3, 1],
  [4, 3, 3, 3, 2],
  [4, 3, 3, 3, 2, 1],
  [4, 3, 3, 3, 2, 1],
  [4, 3, 3, 3, 2, 1, 1],
  [4, 3, 3, 3, 2, 1, 1],
  [4, 3, 3, 3, 2, 1, 1, 1],
  [4, 3, 3, 3, 2, 1, 1, 1],
  [4, 3, 3, 3, 2, 1, 1, 1, 1],
  [4, 3, 3, 3, 3, 1, 1, 1, 1],
  [4, 3, 3, 3, 3, 2, 1, 1, 1],
  [4, 3, 3, 3, 3, 2, 2, 1, 1],
] as const;

/** The slots a class has at a level of the character. */
export function classSlots(kind: SlotKind, level: number): SlotCounts {
  const slots = noSlots();
  if (kind === 'pact') {
    slots[Math.min(5, Math.ceil(level / 2)) - 1] =
      level >= 17 ? 4 : level >= 11 ? 3 : level >= 2 ? 2 : 1;
    return slots;
  }
  // A paladin or ranger has nothing at the first level.
  if (kind === 'half' && level < 2) return slots;
  const row = FULL_SLOTS[(kind === 'half' ? Math.ceil(level / 2) : level) - 1] ?? [];
  row.forEach((count, index) => (slots[index] = count));
  return slots;
}

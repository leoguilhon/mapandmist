import { parseFormula } from '@app/dice';
import { z } from 'zod';
import { ABILITIES, SKILLS } from './abilities.js';
import { AbilityScores, ARMOR_CLASS_MAX, HIT_POINTS_MAX } from './sheet.js';

/**
 * What a monster or another creature of the game master is. Unlike a character
 * sheet, nothing is worked out: the numbers are written as in the rules, and
 * the texts of the attacks say what to roll (see rolls-in-text.ts).
 */

export const CREATURE_SIZES = ['tiny', 'small', 'medium', 'large', 'huge', 'gargantuan'] as const;
export type CreatureSize = (typeof CREATURE_SIZES)[number];

export const CREATURE_TYPES = [
  'aberration',
  'beast',
  'celestial',
  'construct',
  'dragon',
  'elemental',
  'fey',
  'fiend',
  'giant',
  'humanoid',
  'monstrosity',
  'ooze',
  'plant',
  'undead',
] as const;
export type CreatureType = (typeof CREATURE_TYPES)[number];

/** Experience for defeating a creature, by how hard it is to defeat. */
const EXPERIENCE = {
  '0': 10,
  '1/8': 25,
  '1/4': 50,
  '1/2': 100,
  '1': 200,
  '2': 450,
  '3': 700,
  '4': 1100,
  '5': 1800,
  '6': 2300,
  '7': 2900,
  '8': 3900,
  '9': 5000,
  '10': 5900,
  '11': 7200,
  '12': 8400,
  '13': 10000,
  '14': 11500,
  '15': 13000,
  '16': 15000,
  '17': 18000,
  '18': 20000,
  '19': 22000,
  '20': 25000,
  '21': 33000,
  '22': 41000,
  '23': 50000,
  '24': 62000,
  '25': 75000,
  '26': 90000,
  '27': 105000,
  '28': 120000,
  '29': 135000,
  '30': 155000,
} as const;
export type Challenge = keyof typeof EXPERIENCE;

/** From the easiest to the hardest; an object would put the fractions last. */
export const CHALLENGES = [
  '0',
  '1/8',
  '1/4',
  '1/2',
  ...Array.from({ length: 30 }, (_, index) => String(index + 1)),
] as readonly Challenge[];

export const CREATURE_TEXT_MAX = 160;
export const CREATURE_BONUS_MAX = 40;
export const HIT_DICE_MAX = 30;
export const ENTRIES_MAX = 12;
export const ENTRY_NAME_MAX = 60;
export const ENTRY_TEXT_MAX = 1500;

const Text = z.string().trim().max(CREATURE_TEXT_MAX);
const Bonus = z.int().min(-CREATURE_BONUS_MAX).max(CREATURE_BONUS_MAX);

/** Something a creature has or does, such as an attack. */
export const Entry = z.strictObject({
  name: z.string().trim().min(1).max(ENTRY_NAME_MAX),
  /** Paragraphs separated by line breaks. */
  text: z.string().trim().max(ENTRY_TEXT_MAX),
});
export type Entry = z.infer<typeof Entry>;
const Entries = z.array(Entry).max(ENTRIES_MAX);

/** The parts of a stat block with entries, in the order they are written. */
export const ENTRY_SECTIONS = ['traits', 'actions', 'reactions', 'legendary'] as const;
export type EntrySection = (typeof ENTRY_SECTIONS)[number];

/** Texts may be empty: a creature without resistances just has none written. */
export const StatBlock = z.strictObject({
  size: z.enum(CREATURE_SIZES),
  type: z.enum(CREATURE_TYPES),
  /** What the type says in parentheses, such as "goblinoide". */
  subtype: Text,
  alignment: Text,
  armorClass: z.int().min(0).max(ARMOR_CLASS_MAX),
  armorNote: Text,
  /** What one of them usually has. */
  hitPoints: z.int().min(1).max(HIT_POINTS_MAX),
  /** To roll the hit points instead; may be empty. */
  hitDice: z
    .string()
    .trim()
    .max(HIT_DICE_MAX)
    .refine((text) => text === '' || parseFormula(text) !== undefined),
  speed: Text,
  abilities: AbilityScores,
  /** Whole bonuses of the saving throws and skills it is good at. */
  saves: z.partialRecord(z.enum(ABILITIES), Bonus),
  skills: z.partialRecord(z.enum(SKILLS), Bonus),
  vulnerabilities: Text,
  resistances: Text,
  immunities: Text,
  conditionImmunities: Text,
  senses: Text,
  languages: Text,
  challenge: z.enum(CHALLENGES),
  traits: Entries,
  actions: Entries,
  reactions: Entries,
  /** How its legendary actions work; may be empty. */
  legendaryIntro: z.string().trim().max(ENTRY_TEXT_MAX),
  legendary: Entries,
});
export type StatBlock = z.infer<typeof StatBlock>;

/** A stat block to fill in. */
export function newStatBlock(): StatBlock {
  return {
    size: 'medium',
    type: 'humanoid',
    subtype: '',
    alignment: '',
    armorClass: 10,
    armorNote: '',
    hitPoints: 4,
    hitDice: '1d8',
    speed: '30 ft.',
    abilities: {
      strength: 10,
      dexterity: 10,
      constitution: 10,
      intelligence: 10,
      wisdom: 10,
      charisma: 10,
    },
    saves: {},
    skills: {},
    vulnerabilities: '',
    resistances: '',
    immunities: '',
    conditionImmunities: '',
    senses: '',
    languages: '',
    challenge: '0',
    traits: [],
    actions: [],
    reactions: [],
    legendaryIntro: '',
    legendary: [],
  };
}

/** Creatures that can do nothing against anyone are worth none. */
export function experienceOf({
  challenge,
  actions,
  reactions,
}: Pick<StatBlock, 'challenge' | 'actions' | 'reactions'>): number {
  if (challenge === '0' && actions.length + reactions.length === 0) return 0;
  return EXPERIENCE[challenge];
}

/** How many squares of the map a creature takes, on each side. */
export function squaresOf(size: CreatureSize) {
  return SQUARES[size];
}

const SQUARES = {
  tiny: 0.5,
  small: 1,
  medium: 1,
  large: 2,
  huge: 3,
  gargantuan: 4,
} as const satisfies Record<CreatureSize, number>;

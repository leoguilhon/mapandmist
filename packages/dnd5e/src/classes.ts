import { z } from 'zod';
import { ABILITIES, SKILLS, type Ability, type Skill } from './abilities.js';
import { SrdId } from './character-state.js';
import {
  abilityModifier,
  LEVEL_MAX,
  NOTES_MAX,
  SCORE_MAX,
  SLOTS_MAX,
  type Sheet,
} from './sheet.js';
import { classSlots, type SlotKind } from './spells.js';

/** What the classes of the SRD give at each level, for a sheet to go up by itself. */

export const HIT_DICE = [6, 8, 10, 12] as const;
export type HitDie = (typeof HIT_DICE)[number];

interface ClassRules {
  readonly hitDie: HitDie;
  /** How its spell slots grow and what it casts with; null for who casts nothing. */
  readonly casts: { readonly slots: SlotKind; readonly ability: Ability } | null;
  /** The levels that improve ability scores, besides those of every class. */
  readonly increases?: readonly number[];
  /** The levels that make two skills count double. */
  readonly expertise?: readonly number[];
  /** Feet of speed gained at a level. */
  readonly speed?: Readonly<Record<number, number>>;
  /** Saving throws learned at a level. */
  readonly saves?: Readonly<Record<number, readonly Ability[]>>;
  /** Besides dexterity, what protects someone without armor. */
  readonly defense?: Ability;
  /** Spells that are always prepared, by the level that brings them. */
  readonly pathSpells?: Readonly<Record<number, readonly string[]>>;
  /** How many spells they know at each level, for those who learn them one by one. */
  readonly known?: readonly number[];
}

const full = (ability: Ability) => ({ slots: 'full', ability }) as const;
const half = (ability: Ability) => ({ slots: 'half', ability }) as const;

export const CLASSES = {
  barbarian: { hitDie: 12, casts: null, speed: { 5: 10 }, defense: 'constitution' },
  bard: {
    ...{ hitDie: 8, casts: full('charisma'), expertise: [3, 10] },
    known: [4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 15, 16, 18, 19, 19, 20, 22, 22, 22],
  },
  cleric: {
    ...{ hitDie: 8, casts: full('wisdom') },
    pathSpells: {
      3: ['lesser-restoration', 'spiritual-weapon'],
      5: ['beacon-of-hope', 'revivify'],
      7: ['death-ward', 'guardian-of-faith'],
      9: ['mass-cure-wounds', 'raise-dead'],
    },
  },
  druid: { hitDie: 8, casts: full('wisdom') },
  fighter: { hitDie: 10, casts: null, increases: [6, 14] },
  monk: {
    ...{ hitDie: 8, casts: null, defense: 'wisdom' },
    speed: { 2: 10, 6: 5, 10: 5, 14: 5, 18: 5 },
    saves: { 14: ABILITIES },
  },
  paladin: {
    ...{ hitDie: 10, casts: half('charisma') },
    pathSpells: {
      3: ['protection-from-evil-and-good', 'sanctuary'],
      5: ['lesser-restoration', 'zone-of-truth'],
      9: ['beacon-of-hope', 'dispel-magic'],
      13: ['freedom-of-movement', 'guardian-of-faith'],
      17: ['commune', 'flame-strike'],
    },
  },
  ranger: {
    ...{ hitDie: 10, casts: half('wisdom') },
    known: [0, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11],
  },
  rogue: {
    ...{ hitDie: 8, casts: null, increases: [10], expertise: [6], saves: { 15: ['wisdom'] } },
  },
  sorcerer: {
    ...{ hitDie: 6, casts: full('charisma') },
    known: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 15, 15],
  },
  warlock: {
    ...{ hitDie: 8, casts: { slots: 'pact', ability: 'charisma' } },
    known: [2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 11, 11, 12, 12, 13, 13, 14, 14, 15, 15],
  },
  wizard: { hitDie: 6, casts: full('intelligence') },
} as const satisfies Record<string, ClassRules>;
export type ClassId = keyof typeof CLASSES;
export const CLASS_IDS = Object.keys(CLASSES) as [ClassId, ...ClassId[]];

const rulesOf = (id: ClassId): ClassRules => CLASSES[id];

/** The names of the classes in English and in Portuguese, without accents. */
const CLASS_NAMES: Record<ClassId, RegExp> = {
  barbarian: /\b(barbarian|barbar[oa])\b/,
  bard: /\b(bard|bard[oa])\b/,
  cleric: /\b(cleric|clerig[oa])\b/,
  druid: /\b(druid|druida|druidisa)\b/,
  fighter: /\b(fighter|guerreir[oa])\b/,
  monk: /\b(monk|mong[ea]|monja)\b/,
  paladin: /\b(paladin|paladin[oa])\b/,
  ranger: /\b(ranger|patrulheir[oa])\b/,
  rogue: /\b(rogue|ladin[oa])\b/,
  sorcerer: /\b(sorcerer|sorceress|feiticeir[oa])\b/,
  warlock: /\b(warlock|brux[oa])\b/,
  wizard: /\b(wizard|mag[oa])\b/,
};

const plain = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

/** The class someone wrote on a sheet; undefined for one of their own or more than one. */
export function classOf(className: string): ClassId | undefined {
  const text = plain(className);
  const found = CLASS_IDS.filter((id) => CLASS_NAMES[id].test(text));
  return found.length === 1 ? found[0] : undefined;
}

/** Hit points a race gives at every level. */
export function racialHitPoints(race: string): number {
  return /\bhill dwarf\b|\b(anao|ana) da colina\b/.test(plain(race)) ? 1 : 0;
}

/** Everyone improves at these. */
const INCREASES = [4, 8, 12, 16, 19];
/** Nobody goes above this by going up levels, but for the last one of a barbarian. */
export const NATURAL_SCORE_MAX = 20;

export const improvesAbilities = (id: ClassId | null, level: number): boolean =>
  INCREASES.includes(level) || (id !== null && (rulesOf(id).increases?.includes(level) ?? false));
export const gainsExpertise = (id: ClassId | null, level: number): boolean =>
  id !== null && (rulesOf(id).expertise?.includes(level) ?? false);
export const pathSpellsAt = (id: ClassId | null, level: number): readonly string[] =>
  (id && rulesOf(id).pathSpells?.[level]) || [];

/** What someone decides when their character goes up a level. */
export const LevelUp = z.strictObject({
  /** The level it goes up from, so that asking twice does not go up twice. */
  from: z
    .int()
    .min(1)
    .max(LEVEL_MAX - 1),
  /** Null for a class that is not of the SRD. */
  classId: z.enum(CLASS_IDS).nullable(),
  /** What a class that is not of the SRD rolls; the others have their own. */
  hitDie: z.literal(HIT_DICE),
  /** Whether to roll the hit die instead of taking the average. */
  rolls: z.boolean(),
  /** Hit points for this level from a race or a feat. */
  bonus: z.int().min(0).max(10),
  /** One point each, so the same one twice adds two. */
  increases: z.array(z.enum(ABILITIES)).max(2),
  expertise: z.array(z.enum(SKILLS)).max(2),
  /** Spells of the SRD to have from now on, always prepared. */
  spells: z.array(SrdId).max(4),
  notes: z.string().trim().max(NOTES_MAX),
  /** Whether they also rest until everything is back. */
  rests: z.boolean(),
});
export type LevelUp = z.infer<typeof LevelUp>;

export const hitDieOf = ({ classId, hitDie }: Pick<LevelUp, 'classId' | 'hitDie'>): HitDie =>
  classId ? rulesOf(classId).hitDie : hitDie;
export const averageOf = (die: HitDie): number => die / 2 + 1;

/** Whether the choices are ones this level gives. */
export function mayLevelUp(sheet: Sheet, choice: LevelUp): boolean {
  const { from, classId, increases, expertise } = choice;
  if (sheet.level !== from) return false;
  if (increases.length > 0 && !improvesAbilities(classId, from + 1)) return false;
  if (expertise.length > 0 && !gainsExpertise(classId, from + 1)) return false;
  const raised = raise(sheet.abilities, increases);
  return (
    increases.every((ability) => raised[ability] <= NATURAL_SCORE_MAX) &&
    expertise.every((skill) => sheet.skills[skill] === 'proficient')
  );
}

function raise(abilities: Sheet['abilities'], increases: readonly Ability[]): Sheet['abilities'] {
  const raised = { ...abilities };
  for (const ability of increases) raised[ability] = Math.min(SCORE_MAX, raised[ability] + 1);
  return raised;
}

/**
 * The sheet one level higher. `die` is what the hit die gave, on the dice or on average.
 * Spell slots grow by what the class gains, so those written by hand are kept.
 */
export function levelUp(sheet: Sheet, choice: LevelUp, die: number): Sheet {
  const { classId, bonus, notes } = choice;
  const level = sheet.level + 1;
  const rules = classId && rulesOf(classId);
  // The last level of a barbarian makes them stronger than anyone.
  const primal: Ability[] =
    classId === 'barbarian' && level === 20 ? ['strength', 'constitution'] : [];
  const abilities = raise(sheet.abilities, [
    ...choice.increases,
    ...primal.flatMap((ability) => Array<Ability>(4).fill(ability)),
  ]);
  const more = (ability: Ability) =>
    abilityModifier({ abilities }, ability) - abilityModifier(sheet, ability);
  const perLevel = Math.max(1, die + abilityModifier({ abilities }, 'constitution')) + bonus;
  return {
    ...sheet,
    level,
    abilities,
    notes,
    // A better constitution counts for the levels before too.
    maxHitPoints: sheet.maxHitPoints + perLevel + more('constitution') * sheet.level,
    armorClass: sheet.armorClass + more('dexterity') + (rules?.defense ? more(rules.defense) : 0),
    speed: sheet.speed + (rules?.speed?.[level] ?? 0),
    saves: [...new Set([...sheet.saves, ...(rules?.saves?.[level] ?? [])])],
    skills: {
      ...sheet.skills,
      ...Object.fromEntries(choice.expertise.map((skill: Skill) => [skill, 'expert'])),
    },
    spellcasting: rules?.casts
      ? {
          ability: sheet.spellcasting.ability ?? (level > 1 ? rules.casts.ability : null),
          slots: grownSlots(sheet, rules.casts.slots, level),
        }
      : sheet.spellcasting,
  };
}

function grownSlots({ spellcasting }: Sheet, kind: SlotKind, level: number) {
  const [before, after] = [classSlots(kind, level - 1), classSlots(kind, level)];
  return spellcasting.slots.map((count, index) =>
    Math.min(SLOTS_MAX, Math.max(0, count + after[index]! - before[index]!)),
  );
}

/** What someone may choose among the spells of their class after going up. */
export interface SpellGains {
  readonly cantrips: number;
  /** Spells to learn, or to write in the book of a wizard. */
  readonly learned: number;
  /** How many can be prepared, for those who choose every day; null for the others. */
  readonly prepared: number | null;
}

export function spellGains(id: ClassId | null, { level, abilities }: Sheet): SpellGains | null {
  const rules = id && rulesOf(id);
  if (!rules?.casts) return null;
  const { known, casts } = rules;
  const of = casts.slots === 'half' ? Math.floor(level / 2) : level;
  return {
    cantrips: casts.slots !== 'half' && (level === 4 || level === 10) ? 1 : 0,
    learned: id === 'wizard' ? 2 : known ? known[level - 1]! - known[level - 2]! : 0,
    prepared: known ? null : Math.max(1, of + abilityModifier({ abilities }, casts.ability)),
  };
}

/** The title of a feature as it is written in the notes, at the start of a line. */
const headOf = (title: string) => `${title.toUpperCase()}:`;

export const notesHave = (notes: string, title: string): boolean =>
  notes.split('\n').some((line) => line.toUpperCase().startsWith(headOf(title)));

/** The notes with a feature: in the place of the same one from before, or at the end. */
export function withFeature(
  notes: string,
  { title, text }: { readonly title: string; readonly text: string },
): string {
  const line = `${headOf(title)} ${text}`;
  if (!notesHave(notes, title)) return notes ? `${notes}\n${line}` : line;
  return notes
    .split('\n')
    .map((old) => (old.toUpperCase().startsWith(headOf(title)) ? line : old))
    .join('\n');
}

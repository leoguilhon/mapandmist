import { FORMULA_MAX, parseFormula } from '@app/dice';
import { z } from 'zod';
import {
  ABILITIES,
  SKILL_ABILITY,
  SKILLS,
  TRAININGS,
  type Ability,
  type Skill,
} from './abilities.js';

export const LEVEL_MAX = 20;
export const SCORE_MAX = 30;
export const HIT_POINTS_MAX = 9999;
export const ARMOR_CLASS_MAX = 60;
export const ARMOR_BONUS_MAX = 20;
export const SPEED_MAX = 600;
export const ATTACKS_MAX = 20;
export const ATTACK_BONUS_MAX = 20;
export const SHORT_TEXT_MAX = 40;
export const NOTES_MAX = 12_000;
export const APPEARANCE_MAX = 1000;

export const ShortText = z.string().trim().max(SHORT_TEXT_MAX);
/** A dice formula, or nothing. */
export const DiceText = z
  .string()
  .trim()
  .max(FORMULA_MAX)
  .refine((text) => text === '' || parseFormula(text) !== undefined);
const Score = z.int().min(1).max(SCORE_MAX);

export const AbilityScores = z.strictObject({
  strength: Score,
  dexterity: Score,
  constitution: Score,
  intelligence: Score,
  wisdom: Score,
  charisma: Score,
});

export const Attack = z.strictObject({
  /** Keeps pointing to the same attack while the list changes. */
  id: z.uuid(),
  name: ShortText.min(1),
  ability: z.enum(ABILITIES),
  proficient: z.boolean(),
  /** Besides ability and proficiency, as from a magic weapon. */
  bonus: z.int().min(-ATTACK_BONUS_MAX).max(ATTACK_BONUS_MAX),
  /** Empty for an attack that deals none. */
  damage: DiceText,
  /** Weapons add the ability to the damage; most spells do not. */
  addsAbility: z.boolean(),
  damageType: ShortText,
});
export type Attack = z.infer<typeof Attack>;

/** The levels of spells that cost a slot, which cantrips do not. */
export const SPELL_LEVEL_MAX = 9;
export const SLOTS_MAX = 20;

/** A number for each spell level, starting with the first. */
export const SlotCounts = z.array(z.int().min(0).max(SLOTS_MAX)).length(SPELL_LEVEL_MAX);
export type SlotCounts = z.infer<typeof SlotCounts>;

export const Spellcasting = z.strictObject({
  /** What the character casts with; null for someone who casts nothing. */
  ability: z.enum(ABILITIES).nullable(),
  slots: SlotCounts,
});
export type Spellcasting = z.infer<typeof Spellcasting>;

/** What a character is. How they are right now is their state. */
export const Sheet = z.strictObject({
  race: ShortText,
  className: ShortText,
  level: z.int().min(1).max(LEVEL_MAX),
  abilities: AbilityScores,
  /** Saving throws with proficiency. */
  saves: z.array(z.enum(ABILITIES)).max(ABILITIES.length),
  /** Skills with proficiency; the others are left out. */
  skills: z.partialRecord(z.enum(SKILLS), z.enum(TRAININGS)),
  /** Without armor or a shield: what is equipped changes it (see equipment.ts). */
  armorClass: z.int().min(0).max(ARMOR_CLASS_MAX),
  /** Always added, with or without armor, as from a fighting style. */
  armorBonus: z.int().min(-ARMOR_BONUS_MAX).max(ARMOR_BONUS_MAX),
  /** In feet, as in the rules: 5 feet are one square. */
  speed: z.int().min(0).max(SPEED_MAX),
  maxHitPoints: z.int().min(1).max(HIT_POINTS_MAX),
  /** Besides those with equipped weapons. */
  attacks: z.array(Attack).max(ATTACKS_MAX),
  spellcasting: Spellcasting,
  /** What they look like, for people and for whoever draws them. */
  appearance: z.string().trim().max(APPEARANCE_MAX),
  notes: z.string().trim().max(NOTES_MAX),
});
export type Sheet = z.infer<typeof Sheet>;

/** An ordinary commoner, to start from. */
export function newSheet(): Sheet {
  return {
    race: '',
    className: '',
    level: 1,
    abilities: {
      strength: 10,
      dexterity: 10,
      constitution: 10,
      intelligence: 10,
      wisdom: 10,
      charisma: 10,
    },
    saves: [],
    skills: {},
    armorClass: 10,
    armorBonus: 0,
    speed: 30,
    maxHitPoints: 8,
    attacks: [],
    spellcasting: { ability: null, slots: noSlots() },
    appearance: '',
    notes: '',
  };
}

export function noSlots(): SlotCounts {
  return Array.from({ length: SPELL_LEVEL_MAX }, () => 0);
}

export function proficiencyBonus({ level }: Pick<Sheet, 'level'>): number {
  return 2 + Math.floor((level - 1) / 4);
}

export function abilityModifier({ abilities }: Pick<Sheet, 'abilities'>, ability: Ability): number {
  return Math.floor((abilities[ability] - 10) / 2);
}

export function saveModifier(sheet: Sheet, ability: Ability): number {
  const trained = sheet.saves.includes(ability);
  return abilityModifier(sheet, ability) + (trained ? proficiencyBonus(sheet) : 0);
}

export function skillModifier(sheet: Sheet, skill: Skill): number {
  const training = sheet.skills[skill];
  const times = training === 'expert' ? 2 : training === 'proficient' ? 1 : 0;
  return abilityModifier(sheet, SKILL_ABILITY[skill]) + times * proficiencyBonus(sheet);
}

export function initiativeModifier(sheet: Sheet): number {
  return abilityModifier(sheet, 'dexterity');
}

export function passivePerception(sheet: Sheet): number {
  return 10 + skillModifier(sheet, 'perception');
}

export function attackModifier(sheet: Sheet, attack: Attack): number {
  const proficiency = attack.proficient ? proficiencyBonus(sheet) : 0;
  return abilityModifier(sheet, attack.ability) + proficiency + attack.bonus;
}

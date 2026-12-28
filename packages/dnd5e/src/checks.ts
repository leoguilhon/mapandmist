import {
  modifierTerms,
  parseFormula,
  simplifyFormula,
  type DiceTerm,
  type Formula,
  type Term,
} from '@app/dice';
import { z } from 'zod';
import { ABILITIES, SKILLS } from './abilities.js';
import type { Kit, KitSpell } from './character-state.js';
import { attacksOf, type AttackOption } from './equipment.js';
import {
  abilityModifier,
  attackModifier,
  initiativeModifier,
  saveModifier,
  skillModifier,
  SPELL_LEVEL_MAX,
  type Sheet,
} from './sheet.js';
import { castingNumbers, SPELL_ROLLS_MAX, spellRollFormula } from './spells.js';

/** With advantage or disadvantage a d20 is rolled twice and the best or worst counts. */
export const ROLL_MODES = ['normal', 'advantage', 'disadvantage'] as const;
export type RollMode = (typeof ROLL_MODES)[number];

/** Something a sheet can roll. */
export const Check = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('ability'), ability: z.enum(ABILITIES) }),
  z.strictObject({ kind: z.literal('save'), ability: z.enum(ABILITIES) }),
  z.strictObject({ kind: z.literal('skill'), skill: z.enum(SKILLS) }),
  z.strictObject({ kind: z.literal('initiative') }),
  z.strictObject({ kind: z.literal('attack'), attackId: z.uuid() }),
  z.strictObject({
    kind: z.literal('damage'),
    attackId: z.uuid(),
    critical: z.boolean(),
    /** With both hands, for a weapon that offers it. */
    versatile: z.boolean(),
  }),
  z.strictObject({ kind: z.literal('spell-attack'), spellId: z.uuid() }),
  z.strictObject({
    kind: z.literal('spell-roll'),
    spellId: z.uuid(),
    /** Which of the rolls of the spell. */
    index: z
      .int()
      .min(0)
      .max(SPELL_ROLLS_MAX - 1),
    /** The level it was cast at; a cantrip has none. */
    level: z.int().min(0).max(SPELL_LEVEL_MAX),
    critical: z.boolean(),
  }),
]);
export type Check = z.infer<typeof Check>;

/** What to roll for a check; undefined when the character has no such attack, damage or spell. */
export function checkFormula(
  sheet: Sheet,
  kit: Kit,
  check: Check,
  mode: RollMode,
): Formula | undefined {
  switch (check.kind) {
    case 'ability':
      return d20(abilityModifier(sheet, check.ability), mode);
    case 'save':
      return d20(saveModifier(sheet, check.ability), mode);
    case 'skill':
      return d20(skillModifier(sheet, check.skill), mode);
    case 'initiative':
      return initiativeFormula(initiativeModifier(sheet), mode);
    case 'attack': {
      const attack = findAttack(sheet, kit, check.attackId);
      return attack && d20(attackModifier(sheet, attack), mode);
    }
    case 'damage': {
      const attack = findAttack(sheet, kit, check.attackId);
      return attack && damageFormula(sheet, attack, check);
    }
    case 'spell-attack': {
      const numbers = castingNumbers(sheet);
      return numbers && findSpell(kit, check.spellId) && d20(numbers.attack, mode);
    }
    case 'spell-roll': {
      const spell = findSpell(kit, check.spellId)?.spell;
      const roll = spell?.rolls[check.index];
      const formula = roll && spellRollFormula(sheet, spell, roll, check.level);
      return formula && check.critical ? doubleDice(formula) : formula;
    }
  }
}

/** Also for creatures without a sheet, of which only the modifier is known. */
export function initiativeFormula(modifier: number, mode: RollMode = 'normal'): Formula {
  return d20(modifier, mode);
}

export function findAttack(sheet: Sheet, { items }: Kit, id: string): AttackOption | undefined {
  return attacksOf(sheet, items).find((attack) => attack.id === id);
}

export function findSpell({ spells }: Kit, id: string): KitSpell | undefined {
  return spells.find((known) => known.id === id);
}

/** A critical hit rolls the dice twice, but adds the modifiers once. */
export function doubleDice(formula: Formula): Formula {
  return formula.map((term) => (term.kind === 'dice' ? { ...term, count: term.count * 2 } : term));
}

export function damageFormula(
  sheet: Sheet,
  { damage, versatile, ability, addsAbility }: AttackOption,
  how: { readonly critical: boolean; readonly versatile: boolean },
): Formula | undefined {
  const formula = parseFormula(how.versatile && versatile ? versatile : damage);
  if (!formula) return undefined;
  const dice = how.critical ? doubleDice(formula) : formula;
  return simplifyFormula([
    ...dice,
    ...modifierTerms(addsAbility ? abilityModifier(sheet, ability) : 0),
  ]);
}

/** Whether advantage and disadvantage change anything about a roll. */
export function takesMode(roll: Check | Formula): boolean {
  return 'kind' in roll
    ? roll.kind !== 'damage' && roll.kind !== 'spell-roll'
    : roll.some(isSingleD20);
}

/** Applies advantage or disadvantage to every single d20 of a formula. */
export function withMode(formula: Formula, mode: RollMode): Formula {
  return formula.map((term) => (isSingleD20(term) ? { ...term, ...twice(mode) } : term));
}

function isSingleD20(term: Term): term is DiceTerm {
  return term.kind === 'dice' && term.sides === 20 && term.count === 1;
}

function d20(modifier: number, mode: RollMode): Formula {
  const die: DiceTerm = { kind: 'dice', sign: 1, count: 1, sides: 20 };
  return [...withMode([die], mode), ...modifierTerms(modifier)];
}

function twice(mode: RollMode): Pick<DiceTerm, 'count' | 'keep'> {
  if (mode === 'normal') return { count: 1 };
  return { count: 2, keep: { which: mode === 'advantage' ? 'highest' : 'lowest', count: 1 } };
}

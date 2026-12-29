import { canThrow, diceOf, formatFormula, type Formula } from '@app/dice';
import {
  checkFormula,
  findAttack,
  findSpell,
  takesMode,
  withMode,
  type Check,
  type CharacterState,
  type Kit,
  type RollMode,
} from '@app/dnd5e';
import type { Audience, Character, DiceThrow } from '@app/shared';
import { useState } from 'react';
import { parseCommand } from '../chat/command.js';
import type { FreeRoll, Rolls } from '../chat/use-rolls.js';
import { checkTitle } from '../copy.js';

/** A roll that waits for someone to throw its dice. */
export interface Hand {
  readonly sides: readonly number[];
  readonly title: string;
  /** As it was asked for, without what advantage makes of it. */
  readonly formula: string;
  readonly mode: RollMode;
  readonly isPrivate: boolean;
}

export type Asked =
  | { readonly kind: 'roll'; readonly roll: FreeRoll }
  | { readonly kind: 'check'; readonly characterId: string; readonly check: Check };

interface Described {
  readonly title: string;
  readonly formula: Formula;
  /** The same with advantage or disadvantage, which take another die. */
  readonly rolled: Formula;
  readonly mode: RollMode;
}

interface HandNeeds {
  /** What the numbers of a sheet are, to know which dice they take. */
  readonly characters: readonly Character[] | undefined;
  readonly kitOf: (state: CharacterState) => Kit | undefined;
  /** What is being written in the chat, whose dice are on the table meanwhile. */
  readonly draft: string;
  readonly onDraft: (draft: string) => void;
  /** Who gets what is being written. */
  readonly audience: Audience;
}

export interface HandOfDice {
  /** Rolls as before or, for who throws by hand, with the dice waiting on the table first. */
  readonly rolls: Rolls;
  readonly hand: Hand | undefined;
  /** Whether the dice are the ones written in the chat. */
  readonly isDraft: boolean;
  /** Rolls what waits, with the gesture that threw it; false when there is no connection. */
  readonly throwHand: (thrown?: DiceThrow) => boolean;
  readonly putAway: () => void;
}

/**
 * What the server will roll, to put its dice on the table; it goes by its own sheet, not by
 * this. Undefined when that cannot be known here.
 */
export function describeRoll(
  what: Asked,
  mode: RollMode,
  character?: Pick<Character, 'sheet'>,
  kit?: Kit,
): Described | undefined {
  if (what.kind === 'roll') {
    const { label, formula } = what.roll;
    const rolled = withMode(formula, mode);
    return { title: label, formula, rolled, mode: takesMode(formula) ? mode : 'normal' };
  }
  if (!character || !kit) return undefined;
  const { check } = what;
  const formula = checkFormula(character.sheet, kit, check, 'normal');
  const rolled = checkFormula(character.sheet, kit, check, mode);
  if (!formula || !rolled) return undefined;
  const attack = 'attackId' in check && findAttack(character.sheet, kit, check.attackId);
  const spell = 'spellId' in check && findSpell(kit, check.spellId)?.spell;
  const { name } = attack || spell || { name: '' };
  const title = checkTitle(check, name);
  return { title, formula, rolled, mode: takesMode(check) ? mode : 'normal' };
}

/** The dice that wait on the table when someone throws them by hand. */
export function useHand(
  rolls: Rolls,
  { characters, kitOf, draft, onDraft, audience }: HandNeeds,
): HandOfDice {
  const [asked, setAsked] = useState<Asked>();
  const { to, mode, dice } = rolls.choice;
  const throws = dice === 'throw';

  const describe = (what: Asked) => {
    const character =
      what.kind === 'check' ? characters?.find(({ id }) => id === what.characterId) : undefined;
    return describeRoll(what, mode, character, character && kitOf(character.state));
  };
  const isThrown = (what: Asked): boolean => {
    const rolled = throws && describe(what)?.rolled;
    return rolled ? canThrow(diceOf(rolled)) : false;
  };

  const written = throws ? parseCommand(draft) : undefined;
  const drafted: Asked | undefined =
    written?.kind === 'roll' ? { kind: 'roll', roll: { ...written, to: audience } } : undefined;
  const waiting = [asked, drafted].find((one) => one && isThrown(one));
  const described = waiting && describe(waiting);
  const roll = waiting?.kind === 'roll' ? waiting.roll : undefined;

  function ask(what: Asked, rollNow: () => boolean): boolean {
    if (!isThrown(what)) return rollNow();
    setAsked(what);
    return true;
  }

  return {
    rolls: {
      ...rolls,
      setChoice: (choice) => {
        rolls.setChoice(choice);
        if (choice.dice !== 'throw') setAsked(undefined);
      },
      roll: (free) => ask({ kind: 'roll', roll: free }, () => rolls.roll(free)),
      check: (characterId, check) =>
        ask({ kind: 'check', characterId, check }, () => rolls.check(characterId, check)),
    },
    hand: described && {
      sides: diceOf(described.rolled),
      title: described.title,
      formula: formatFormula(described.formula),
      mode: described.mode,
      isPrivate: roll?.secret === true || (roll?.to ?? to) !== 'everyone',
    },
    isDraft: waiting !== undefined && waiting === drafted,
    throwHand: (thrown) => {
      if (!waiting) return false;
      const sent =
        waiting.kind === 'roll'
          ? rolls.roll(waiting.roll, thrown)
          : rolls.check(waiting.characterId, waiting.check, thrown);
      if (sent) putAway();
      return sent;
    },
    putAway,
  };

  function putAway() {
    if (waiting && waiting === drafted) onDraft('');
    else setAsked(undefined);
  }
}

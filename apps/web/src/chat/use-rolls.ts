import { formatFormula, type Formula } from '@app/dice';
import { takesMode, type Check } from '@app/dnd5e';
import { ROLL_LABEL_MAX, type Audience, type CampaignDetail, type DiceThrow } from '@app/shared';
import { useState } from 'react';
import { keepDiceChoice, readDiceChoice } from '../dice/dice-choice.js';
import type { Table } from '../table/use-table.js';
import type { RollChoice } from './RollOptions.js';
import { knownAudience } from './use-chat-sides.js';

export interface FreeRoll {
  readonly formula: Formula;
  readonly label: string;
  readonly secret: boolean;
  /** Who sees it when it is not secret; left out for whoever is chosen in the sheets. */
  readonly to?: Audience;
  /** The token it is for; only for game masters. */
  readonly tokenId?: string | null;
}

export interface Rolls {
  readonly choice: RollChoice;
  readonly setChoice: (choice: RollChoice) => void;
  /** Each is false when there is no connection, so nothing typed gets lost. */
  readonly say: (text: string, to: Audience) => boolean;
  readonly roll: (roll: FreeRoll, thrown?: DiceThrow) => boolean;
  readonly check: (characterId: string, check: Check, thrown?: DiceThrow) => boolean;
  /** Casts a spell of a character with a slot, or with none. */
  readonly cast: (characterId: string, spellId: string, slot: number | null) => boolean;
}

/** Writes and rolls. The chat goes by the side that is open, and the sheets by their own choice. */
export function useRolls(campaign: CampaignDetail, send: Table['send']): Rolls {
  const [chosen, setChosen] = useState<RollChoice>(() => ({
    ...{ to: 'everyone', mode: 'normal' },
    dice: readDiceChoice(),
  }));
  const choice = { ...chosen, to: knownAudience(chosen.to, campaign) };
  const { to, mode } = choice;

  /** Advantage is given for one roll: the next one starts without it. */
  function rolled(sent: boolean, usedMode: boolean): boolean {
    if (sent && usedMode) setChosen({ ...choice, mode: 'normal' });
    return sent;
  }
  function setChoice(next: RollChoice) {
    setChosen(next);
    if (next.dice !== choice.dice) keepDiceChoice(next.dice);
  }

  return {
    choice,
    setChoice,
    say: (text, audience) => send('say', { text, to: audience }),
    roll: ({ formula, label, secret, to: audience = to, tokenId = null }, thrown) => {
      const message = {
        formula: formatFormula(formula),
        label: label.slice(0, ROLL_LABEL_MAX),
        tokenId,
        mode,
        to: secret ? 'gm' : audience,
        ...(thrown && { thrown }),
      };
      return rolled(send('roll', message), takesMode(formula));
    },
    check: (characterId, check, thrown) =>
      rolled(
        send('check', { characterId, check, mode, to, ...(thrown && { thrown }) }),
        takesMode(check),
      ),
    cast: (characterId, spellId, slot) => send('cast', { characterId, spellId, slot, to }),
  };
}

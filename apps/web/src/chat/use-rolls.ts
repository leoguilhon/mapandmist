import { formatFormula, type Formula } from '@app/dice';
import { takesMode, type Check } from '@app/dnd5e';
import { ROLL_LABEL_MAX, type CampaignDetail } from '@app/shared';
import { useState } from 'react';
import type { Table } from '../table/use-table.js';
import type { RollChoice } from './RollOptions.js';

export interface Rolls {
  readonly choice: RollChoice;
  readonly setChoice: (choice: RollChoice) => void;
  /** Each is false when there is no connection, so nothing typed gets lost. */
  readonly say: (text: string) => boolean;
  readonly roll: (roll: {
    formula: Formula;
    label: string;
    secret: boolean;
    /** The token it is for; only for game masters. */
    tokenId?: string | null;
  }) => boolean;
  readonly check: (characterId: string, check: Check) => boolean;
  /** Casts a spell of a character with a slot, or with none. */
  readonly cast: (characterId: string, spellId: string, slot: number | null) => boolean;
}

/** Writes and rolls with the options shared by the chat and the sheets. */
export function useRolls(campaign: CampaignDetail, send: Table['send']): Rolls {
  const [chosen, setChoice] = useState<RollChoice>({ to: 'everyone', mode: 'normal' });
  // A player who left can no longer be written to; the message must not reach everyone instead.
  const known = ['everyone', 'gm', ...campaign.members.map(({ userId }) => userId)];
  const choice = known.includes(chosen.to) ? chosen : { ...chosen, to: 'gm' };
  const { to, mode } = choice;

  /** Advantage is given for one roll: the next one starts without it. */
  function rolled(sent: boolean, usedMode: boolean): boolean {
    if (sent && usedMode) setChoice({ to, mode: 'normal' });
    return sent;
  }

  return {
    choice,
    setChoice,
    say: (text) => send('say', { text, to }),
    roll: ({ formula, label, secret, tokenId = null }) => {
      const message = {
        formula: formatFormula(formula),
        label: label.slice(0, ROLL_LABEL_MAX),
        tokenId,
        mode,
        to: secret ? 'gm' : to,
      };
      return rolled(send('roll', message), takesMode(formula));
    },
    check: (characterId, check) =>
      rolled(send('check', { characterId, check, mode, to }), takesMode(check)),
    cast: (characterId, spellId, slot) => send('cast', { characterId, spellId, slot, to }),
  };
}

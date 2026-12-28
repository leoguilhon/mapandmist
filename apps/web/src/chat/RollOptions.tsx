import type { RollMode } from '@app/dnd5e';
import { ROLL_MODES } from '@app/dnd5e';
import type { Audience, CampaignDetail } from '@app/shared';
import { useId } from 'react';
import { copy } from '../copy.js';

const text = copy.chat;

export interface RollChoice {
  readonly to: Audience;
  readonly mode: RollMode;
}

interface RollOptionsProps {
  readonly choice: RollChoice;
  readonly onChange: (choice: RollChoice) => void;
  readonly campaign: CampaignDetail;
}

/** Who sees the next messages and rolls, and how the next d20 is rolled. */
export function RollOptions({ choice, onChange, campaign }: RollOptionsProps) {
  const id = useId();
  const isGameMaster = campaign.role === 'gm';
  const players = isGameMaster ? campaign.members.filter(({ role }) => role === 'player') : [];
  return (
    <div className="roll-options">
      <label htmlFor={`${id}-to`}>{text.to}</label>
      <select
        id={`${id}-to`}
        className={choice.to === 'everyone' ? undefined : 'roll-option-set'}
        value={choice.to}
        onChange={(event) => onChange({ ...choice, to: event.target.value })}
      >
        <option value="everyone">{text.everyone}</option>
        <option value="gm">{isGameMaster ? text.onlyMe : text.onlyGameMaster}</option>
        {players.map(({ userId, displayName }) => (
          <option key={userId} value={userId}>
            {text.onlyPlayer(displayName)}
          </option>
        ))}
      </select>
      <label htmlFor={`${id}-mode`}>{text.mode}</label>
      <select
        id={`${id}-mode`}
        className={choice.mode === 'normal' ? undefined : 'roll-option-set'}
        value={choice.mode}
        onChange={(event) =>
          onChange({ ...choice, mode: ROLL_MODES[event.target.selectedIndex] ?? 'normal' })
        }
      >
        {ROLL_MODES.map((mode) => (
          <option key={mode} value={mode}>
            {text.modes[mode]}
          </option>
        ))}
      </select>
    </div>
  );
}

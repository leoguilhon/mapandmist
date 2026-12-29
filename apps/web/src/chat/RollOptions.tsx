import type { RollMode } from '@app/dnd5e';
import { ROLL_MODES } from '@app/dnd5e';
import type { Audience, CampaignDetail, ChatSide } from '@app/shared';
import { useId } from 'react';
import { copy } from '../copy.js';
import { DICE_CHOICES, type DiceChoice } from '../dice/dice-choice.js';

const text = copy.chat;

export interface RollChoice {
  readonly to: Audience;
  readonly mode: RollMode;
  /** What this person does with the dice on the table, and sees of them. */
  readonly dice: DiceChoice;
}

interface RollOptionsProps {
  readonly choice: RollChoice;
  readonly onChange: (choice: RollChoice) => void;
  readonly campaign: CampaignDetail;
  /** In the chat, whose side already says who sees what is written there. */
  readonly side?: ChatSide;
}

/** Who sees the next messages and rolls, how the next d20 is rolled, and by whose hand. */
export function RollOptions({ choice, onChange, campaign, side }: RollOptionsProps) {
  const id = useId();
  const isGameMaster = campaign.role === 'gm';
  const players = isGameMaster ? campaign.members.filter(({ role }) => role === 'player') : [];
  return (
    <div className="roll-options">
      {side === 'private' && !isGameMaster ? (
        <>
          <span>{text.to}</span>
          <strong className="roll-option-only">{text.onlyGameMaster}</strong>
        </>
      ) : (
        side !== 'everyone' && (
          <>
            <label htmlFor={`${id}-to`}>{text.to}</label>
            <select
              id={`${id}-to`}
              className={choice.to === 'everyone' ? undefined : 'roll-option-set'}
              value={choice.to}
              onChange={(event) => onChange({ ...choice, to: event.target.value })}
            >
              {!side && <option value="everyone">{text.everyone}</option>}
              <option value="gm">{isGameMaster ? text.onlyMe : text.onlyGameMaster}</option>
              {players.map(({ userId, displayName }) => (
                <option key={userId} value={userId}>
                  {text.onlyPlayer(displayName)}
                </option>
              ))}
            </select>
          </>
        )
      )}
      <label htmlFor={`${id}-mode`}>{text.mode}</label>
      <select
        id={`${id}-mode`}
        className={[
          side === 'everyone' && 'roll-option-wide',
          choice.mode !== 'normal' && 'roll-option-set',
        ]
          .filter(Boolean)
          .join(' ')}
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
      <label htmlFor={`${id}-dice`}>{copy.dice.choice}</label>
      <select
        id={`${id}-dice`}
        className="roll-option-wide"
        value={choice.dice}
        onChange={(event) =>
          onChange({ ...choice, dice: DICE_CHOICES[event.target.selectedIndex] ?? 'watch' })
        }
      >
        {DICE_CHOICES.map((dice) => (
          <option key={dice} value={dice}>
            {copy.dice.choices[dice]}
          </option>
        ))}
      </select>
    </div>
  );
}

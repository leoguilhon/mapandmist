import { hasCoins } from '@app/dnd5e';
import type { SavedCharacter } from '@app/shared';
import { useId, useState, type ReactNode } from 'react';
import { api } from '../api.js';
import { formatPurse } from '../compendium/describe.js';
import { copy } from '../copy.js';
import { useSubmit } from '../ui/use-submit.js';

const text = copy.bringing;

/** A character of the profile and a campaign it can go to. */
export interface BringOption {
  readonly character: SavedCharacter;
  readonly campaignId: string;
  /** Whether the person is the game master there. */
  readonly isGameMaster: boolean;
  /** What tells this one from the others: the character or the campaign. */
  readonly name: string;
  readonly detail: string;
  readonly picture?: ReactNode;
  /** The campaign does not accept characters of profiles. */
  readonly isRefused?: boolean;
}

interface BringFormProps {
  readonly question: string;
  readonly confirm: string;
  readonly options: readonly BringOption[];
  readonly onBrought: (option: BringOption, characterId: string) => Promise<void> | void;
  readonly onClose: () => void;
}

/** Chooses which character goes where, and whether their things go too. */
export function BringForm({ question, confirm, options, onBrought, onClose }: BringFormProps) {
  const open = options.filter(({ isRefused }) => !isRefused);
  const [chosen, setChosen] = useState(open.length === 1 ? open[0] : undefined);
  const [withItems, setWithItems] = useState(true);
  const { busy, error, submit } = useSubmit();
  const groupId = useId();
  const owns = chosen?.character.owns;
  const things = owns && [
    ...(owns.items > 0 ? [text.items(owns.items)] : []),
    ...(hasCoins(owns.coins) ? [formatPurse(owns.coins)] : []),
  ];
  return (
    <form
      className="form"
      onSubmit={(event) => {
        event.preventDefault();
        if (!chosen) return;
        void submit(async () => {
          const input = { savedId: chosen.character.id, withItems };
          const { id } = await api.bringCharacter(chosen.campaignId, input);
          await onBrought(chosen, id);
        });
      }}
    >
      <fieldset className="bring-options">
        <legend>{question}</legend>
        {options.map((option) => {
          const { character, campaignId, name, detail, picture, isRefused = false } = option;
          return (
            <label key={`${character.id} ${campaignId}`} className="bring-option">
              <input
                type="radio"
                name={groupId}
                required
                disabled={isRefused}
                checked={option === chosen}
                onChange={() => setChosen(option)}
              />
              {picture}
              <span className="bring-option-text">
                <strong>{name}</strong>
                <span className="muted">{isRefused ? text.refused : detail}</span>
              </span>
            </label>
          );
        })}
      </fieldset>
      {things && things.length > 0 && (
        <label className="check">
          <input
            type="checkbox"
            checked={withItems}
            onChange={(event) => setWithItems(event.target.checked)}
          />
          {text.withItems(things.join(', '))}
        </label>
      )}
      <p className="field-hint">
        {text.hint}
        {chosen?.isGameMaster && ` ${text.gameMasterHint}`}
      </p>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <div className="form-actions">
        <button type="button" className="button" onClick={onClose}>
          {copy.common.cancel}
        </button>
        <button type="submit" className="button button-primary" disabled={busy || !chosen}>
          {confirm}
        </button>
      </div>
    </form>
  );
}

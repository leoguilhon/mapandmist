import { emptyPurse, hasCoins, splitCoins, type Purse } from '@app/dnd5e';
import { useState } from 'react';
import { formatPurse } from '../compendium/describe.js';
import { copy } from '../copy.js';
import { Dialog } from '../ui/Dialog.js';
import { CoinFields } from './PurseLine.js';

const text = copy.sharing;

/** Someone who may get a part. */
export interface Sharer {
  readonly id: string;
  readonly name: string;
  /** Whether they do unless someone says otherwise. */
  readonly isUsual: boolean;
}

interface ShareDialogProps {
  readonly coins: Purse;
  /** Whose coins they are, or who takes them; without one, the first who is chosen. */
  readonly holder: Pick<Sharer, 'id' | 'name'> | undefined;
  /** Whether they are shared as a whole, or as many as someone writes. */
  readonly isWhole: boolean;
  readonly people: readonly Sharer[];
  readonly onShare: (holderId: string, among: readonly string[], coins: Purse) => void;
  readonly onClose: () => void;
}

/** Divides coins among the characters who are chosen, and shows first what each one gets. */
export function ShareDialog({
  coins,
  holder,
  isWhole,
  people,
  onShare,
  onClose,
}: ShareDialogProps) {
  const [draft, setDraft] = useState(isWhole ? coins : emptyPurse);
  const [chosen, setChosen] = useState<ReadonlySet<string>>(
    () => new Set(people.filter(({ isUsual }) => isUsual).map(({ id }) => id)),
  );
  const others = people.filter(({ id }) => id !== holder?.id);
  const sharers = [...(holder ? [holder] : []), ...others.filter(({ id }) => chosen.has(id))];
  const [first, ...among] = sharers;
  const { each, left } = splitCoins(draft, Math.max(1, sharers.length));
  // Giving all to one of them is for who does not share their own.
  const isReady = first !== undefined && (among.length > 0 || !holder) && hasCoins(draft);
  function choose(id: string, isIn: boolean) {
    const next = new Set(chosen);
    if (isIn) next.add(id);
    else next.delete(id);
    setChosen(next);
  }
  return (
    <Dialog title={text.title} onClose={onClose}>
      <form
        className="form"
        onSubmit={(event) => {
          event.preventDefault();
          if (!isReady) return;
          onShare(
            first.id,
            among.map(({ id }) => id),
            draft,
          );
        }}
      >
        {isWhole ? (
          <p className="share-total">{formatPurse(coins)}</p>
        ) : (
          <fieldset className="field-pair share-amount">
            <legend>{text.howMany(formatPurse(coins))}</legend>
            <CoinFields coins={draft} onCoins={setDraft} most={coins} />
          </fieldset>
        )}
        <fieldset>
          <legend>{text.who}</legend>
          {holder && (
            <label className="check">
              <input type="checkbox" checked disabled />
              {holder.name}
            </label>
          )}
          {others.map(({ id, name }) => (
            <label key={id} className="check">
              <input
                type="checkbox"
                checked={chosen.has(id)}
                onChange={(event) => choose(id, event.target.checked)}
              />
              {name}
            </label>
          ))}
        </fieldset>
        <p role="status" className="share-result">
          {isReady && (
            <>
              <strong>{text.each(formatPurse(each) || text.nothing)}</strong>
              {hasCoins(left) && ` ${text.left(formatPurse(left), first.name)}`}
            </>
          )}
        </p>
        <div className="form-actions">
          <button type="button" className="button" onClick={onClose}>
            {copy.common.cancel}
          </button>
          <button type="submit" className="button button-primary" disabled={!isReady}>
            {text.confirm}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

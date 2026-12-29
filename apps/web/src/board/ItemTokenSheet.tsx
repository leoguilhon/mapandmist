import {
  CARD_NOTE_MAX,
  emptyPurse,
  QUANTITY_MAX,
  type Item,
  type ItemStack,
  type Purse,
} from '@app/dnd5e';
import type { Token, TokenStackInput } from '@app/shared';
import { ArrowLeft } from 'lucide-react';
import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { errorText } from '../api.js';
import { PurseLine } from '../characters/PurseLine.js';
import { describeItem } from '../compendium/describe.js';
import { ItemView } from '../compendium/ItemView.js';
import { copy } from '../copy.js';
import type { TextActions } from '../text/RichText.js';
import { Field } from '../ui/Field.js';
import { lookOf, TokenDisc } from './TokenDisc.js';

interface ItemTokenSheetProps extends TextActions {
  readonly token: Token;
  readonly stack: ItemStack;
  readonly item: Item;
  readonly onStack: (input: TokenStackInput) => Promise<void>;
  readonly onCoins: (coins: Purse) => Promise<void>;
  /** Undefined for coins nobody can share yet. */
  readonly onShareCoins: (() => void) | undefined;
  /** What it lies in, and the way back there. */
  readonly container: { readonly name: string; readonly onBack: () => void } | undefined;
  /** What it holds. */
  readonly children: ReactNode;
}

/** What an item on the map really is, whatever its token calls itself. */
export function ItemTokenSheet({
  token,
  stack: { quantity, note },
  item,
  onStack,
  onCoins,
  onShareCoins,
  container,
  children,
  ...actions
}: ItemTokenSheetProps) {
  const [error, setError] = useState<string>();
  const quantityRef = useRef<HTMLInputElement>(null);
  const noteRef = useRef<HTMLInputElement>(null);

  /** What is on its way to the server, one after the other. */
  const sending = useRef({
    last: undefined as TokenStackInput | undefined,
    done: Promise.resolve(),
  });

  /** Both as they are written: one may have just changed, and not be back from the server. */
  function save() {
    const [many, words] = [quantityRef.current, noteRef.current];
    if (!many || !words) return;
    if (!many.validity.valid) many.value = String(quantity);
    const written = { quantity: many.valueAsNumber, note: words.value.trim() };
    const queue = sending.current;
    const known = queue.last ?? { quantity, note };
    if (written.quantity === known.quantity && written.note === known.note) return;
    queue.last = written;
    queue.done = queue.done
      .then(() => onStack(written))
      .then(
        () => setError(undefined),
        (failure: unknown) => setError(errorText(failure)),
      )
      .finally(() => {
        if (queue.last === written) queue.last = undefined;
      });
  }
  const leaveOnEnter = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') event.currentTarget.blur();
  };
  return (
    <div className="sheet">
      {container && (
        <button type="button" className="button button-quiet panel-back" onClick={container.onBack}>
          <ArrowLeft aria-hidden />
          {copy.container.back(container.name)}
        </button>
      )}
      <header className="sheet-header">
        <TokenDisc {...lookOf(token)} />
        <div>
          <h3>{item.name}</h3>
          <p className="muted">{describeItem(item)}</p>
        </div>
      </header>
      <div className="stack-fields">
        <Field label={copy.compendium.quantity}>
          {(control) => (
            <input
              {...control}
              ref={quantityRef}
              key={quantity}
              type="number"
              required
              min={1}
              max={QUANTITY_MAX}
              defaultValue={quantity}
              onBlur={save}
              onKeyDown={leaveOnEnter}
            />
          )}
        </Field>
        <Field label={copy.inventory.note}>
          {(control) => (
            <input
              {...control}
              ref={noteRef}
              key={note}
              autoComplete="off"
              maxLength={CARD_NOTE_MAX}
              defaultValue={note}
              onBlur={save}
              onKeyDown={leaveOnEnter}
            />
          )}
        </Field>
      </div>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <PurseLine coins={token.coins ?? emptyPurse()} onSave={onCoins} onShare={onShareCoins} />
      {children}
      <ItemView item={item} {...actions} />
    </div>
  );
}

import type { Token } from '@app/shared';
import { useState } from 'react';
import { copy } from '../copy.js';
import { Dialog } from '../ui/Dialog.js';
import { NumberField } from '../ui/fields.js';
import { SelectField } from '../ui/SelectField.js';

const text = copy.dropping;

interface DropDialogProps {
  readonly itemName: string;
  /** How many they have. */
  readonly most: number;
  /** The chests and characters it may go to instead of the ground. */
  readonly takers: readonly Token[];
  /** The one it was dragged to, when nothing is left to choose about that. */
  readonly taker: Token | undefined;
  readonly onDrop: (quantity: number, taker: Token | undefined) => void;
  readonly onClose: () => void;
}

/** Where some of a stack goes, and how many; the rest stays on the sheet. */
export function DropDialog({
  itemName,
  most,
  takers,
  taker: dragged,
  onDrop,
  onClose,
}: DropDialogProps) {
  const [quantity, setQuantity] = useState(most);
  const [takerId, setTakerId] = useState('');
  const isReady = quantity >= 1 && quantity <= most;
  const taker = dragged ?? takers.find(({ id }) => id === takerId);
  const [title, action] = !taker
    ? [text.title(itemName), text.confirm]
    : taker.open === null
      ? [text.giveTitle(itemName, taker.name), text.give]
      : [text.storeTitle(itemName, taker.name), text.store];
  return (
    <Dialog title={title} onClose={onClose}>
      <form
        className="form"
        onSubmit={(event) => {
          event.preventDefault();
          if (isReady) onDrop(quantity, taker);
        }}
      >
        {takers.length > 0 && (
          <SelectField
            label={text.where}
            options={['', ...takers.map(({ id }) => id)]}
            nameOf={(id) => takers.find((one) => one.id === id)?.name ?? text.beside}
            value={taker?.id ?? ''}
            onValue={setTakerId}
          />
        )}
        {most > 1 && (
          <NumberField
            label={text.howMany(most)}
            inputMode="numeric"
            min={1}
            max={most}
            value={quantity}
            onValue={setQuantity}
          />
        )}
        <div className="form-actions">
          <button type="button" className="button" onClick={onClose}>
            {copy.common.cancel}
          </button>
          <button type="submit" className="button button-primary" disabled={!isReady}>
            {action}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

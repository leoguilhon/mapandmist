import { COINS, COINS_MAX, hasCoins, type Purse } from '@app/dnd5e';
import { Coins, HandCoins, PenLine } from 'lucide-react';
import { useState } from 'react';
import { formatPurse } from '../compendium/describe.js';
import { copy } from '../copy.js';
import { Dialog } from '../ui/Dialog.js';
import { NumberField } from '../ui/fields.js';
import { ToolButton } from '../ui/ToolButton.js';
import { useSubmit } from '../ui/use-submit.js';

const text = copy.inventory;

interface PurseProps {
  readonly coins: Purse;
  readonly onSave: (coins: Purse) => Promise<void>;
  /** Asks with whom to share them; left out when there is nobody. */
  readonly onShare?: (() => void) | undefined;
}

/** The coins that someone has or that lie with an item, and the way to change them. */
export function PurseLine({ coins, onSave, onShare }: PurseProps) {
  const [isEditing, setIsEditing] = useState(false);
  return (
    <>
      <div className="purse">
        <Coins aria-hidden />
        <span>
          <span className="visually-hidden">{text.coins}: </span>
          {formatPurse(coins) || text.noCoins}
        </span>
        <ToolButton icon={PenLine} label={text.editCoins} onClick={() => setIsEditing(true)} />
        {onShare && hasCoins(coins) && (
          <ToolButton icon={HandCoins} label={text.shareCoins} onClick={onShare} />
        )}
      </div>
      {isEditing && (
        <CoinsDialog coins={coins} onSave={onSave} onClose={() => setIsEditing(false)} />
      )}
    </>
  );
}

function CoinsDialog({ coins, onSave, onClose }: PurseProps & { readonly onClose: () => void }) {
  const [draft, setDraft] = useState(coins);
  const { busy, error, submit } = useSubmit();
  return (
    <Dialog title={text.coins} onClose={onClose}>
      <form
        className="form"
        onSubmit={(event) => {
          event.preventDefault();
          void submit(() => onSave(draft).then(onClose));
        }}
      >
        <div className="field-pair">
          <CoinFields coins={draft} onCoins={setDraft} />
        </div>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <div className="form-actions">
          <button type="button" className="button" onClick={onClose}>
            {copy.common.cancel}
          </button>
          <button type="submit" className="button button-primary" disabled={busy}>
            {copy.itemForm.saveChanges}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

interface CoinFieldsProps {
  readonly coins: Purse;
  readonly onCoins: (coins: Purse) => void;
  /** How many there may be of each. */
  readonly most?: Purse;
}

/** A field for every coin or, with a limit, for the ones there are. */
export function CoinFields({ coins, onCoins, most }: CoinFieldsProps) {
  return COINS.filter((coin) => !most || most[coin] > 0).map((coin) => (
    <NumberField
      key={coin}
      label={copy.items.coins[coin]}
      inputMode="numeric"
      min={0}
      max={most?.[coin] ?? COINS_MAX}
      value={coins[coin]}
      onValue={(count) => onCoins({ ...coins, [coin]: count })}
    />
  ));
}

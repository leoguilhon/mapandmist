import { emptyPurse, type Item, type ItemStack, type Purse } from '@app/dnd5e';
import type { Token } from '@app/shared';
import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';
import { PurseLine } from '../characters/PurseLine.js';
import { describeItem } from '../compendium/describe.js';
import { ItemView } from '../compendium/ItemView.js';
import { copy } from '../copy.js';
import type { TextActions } from '../text/RichText.js';
import { Fact } from '../ui/Fact.js';
import { lookOf, TokenDisc } from './TokenDisc.js';

interface ItemTokenSheetProps extends TextActions {
  readonly token: Token;
  readonly stack: ItemStack;
  readonly item: Item;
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
  onCoins,
  onShareCoins,
  container,
  children,
  ...actions
}: ItemTokenSheetProps) {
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
      {(quantity > 1 || note) && (
        <dl className="stat-facts">
          <Fact label={copy.compendium.quantity}>{quantity}</Fact>
          {note && <Fact label={copy.inventory.note}>{note}</Fact>}
        </dl>
      )}
      <PurseLine coins={token.coins ?? emptyPurse()} onSave={onCoins} onShare={onShareCoins} />
      {children}
      <ItemView item={item} {...actions} />
    </div>
  );
}

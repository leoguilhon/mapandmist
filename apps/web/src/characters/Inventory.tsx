import {
  ATTUNED_MAX,
  carryingCapacity,
  ITEM_CATEGORIES,
  weightOf,
  type Kit,
  type KitItem,
  type Purse,
} from '@app/dnd5e';
import type { Character } from '@app/shared';
import { Search } from 'lucide-react';
import { formatWeight } from '../compendium/describe.js';
import { copy } from '../copy.js';
import { byName } from '../language.js';
import { Equipment, placeName } from './Equipment.js';
import { ItemTile, type TileActions } from './ItemTile.js';
import { PurseLine } from './PurseLine.js';

const text = copy.inventory;

interface InventoryProps extends TileActions {
  readonly character: Character;
  readonly kit: Kit;
  readonly onCoins: (coins: Purse) => Promise<void>;
  /** Undefined while there is nobody to share coins with. */
  readonly onShareCoins: (() => void) | undefined;
  readonly onFind: () => void;
  readonly onWrite: () => void;
}

/** What a character wears and holds, around them, and what lies in the backpack. */
export function Inventory({
  character,
  kit,
  onCoins,
  onShareCoins,
  onFind,
  onWrite,
  ...actions
}: InventoryProps) {
  const items = kit.items.toSorted(byKind);
  const packed = items.filter(({ equipped }) => !equipped);
  const weight = weightOf(items);
  const capacity = carryingCapacity(character.sheet);
  const load = text.load(formatWeight(weight), formatWeight(capacity));
  return (
    <>
      <Equipment character={character} items={items} {...actions} />
      {items.filter(({ attuned }) => attuned).length > ATTUNED_MAX && (
        <p className="warning">{text.tooManyAttuned}</p>
      )}
      <section aria-label={text.backpack} className="backpack">
        <h4>{text.backpack}</h4>
        <PurseLine coins={character.state.coins} onSave={onCoins} onShare={onShareCoins} />
        {packed.length === 0 && (
          <p className="muted">{items.length === 0 ? text.empty : text.nothingLeft}</p>
        )}
        <ul className="item-tiles">
          {packed.map((held) => (
            <li key={held.id}>
              <ItemTile held={held} place={placeName(held.item)} {...actions} />
            </li>
          ))}
        </ul>
        {items.length > 0 && actions.onGrab && <p className="muted sheet-note">{text.dragHint}</p>}
        {items.length > 0 && (
          <div className={weight > capacity ? 'load load-over' : 'load'}>
            <progress value={Math.min(weight, capacity)} max={capacity} aria-hidden />
            <p className="muted sheet-note">{load}</p>
          </div>
        )}
        {weight > capacity && <p className="warning">{text.overloaded}</p>}
        <div className="sheet-actions">
          <button type="button" className="button" onClick={onFind}>
            <Search aria-hidden />
            {text.find}
          </button>
          <button type="button" className="button button-quiet" onClick={onWrite}>
            {text.write}
          </button>
        </div>
      </section>
    </>
  );
}

/** Weapons first, then armor and the rest, in the order of the rules. */
function byKind(a: KitItem, b: KitItem): number {
  const order = ({ item }: KitItem) => ITEM_CATEGORIES.indexOf(item.category);
  return order(a) - order(b) || byName(a.item, b.item);
}

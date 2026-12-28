import type { KitItem } from '@app/dnd5e';
import { symbolOfItem } from '@app/shared';
import { Plus, X } from 'lucide-react';
import { useEffect, useEffectEvent, useRef } from 'react';
import { describeItem } from '../compendium/describe.js';
import { copy } from '../copy.js';
import { Emblem } from '../symbols/Emblem.js';
import { allowDrag, type Drag } from '../ui/drag.js';
import { focusOnce } from '../ui/focus-once.js';

const text = copy.inventory;

/** What every tile of an inventory needs to know. */
export interface TileActions {
  readonly pictureOf: (held: KitItem) => string | undefined;
  /** The item that was open before the sheet, to go on from there. */
  readonly lastId: string | undefined;
  readonly onOpen: (id: string) => void;
  readonly onEquip: (id: string, equipped: boolean) => void;
  /** Someone drags one out of the sheet; undefined while there is nowhere to take it. */
  readonly onGrab?: ((held: KitItem, byTouch: boolean) => Drag | undefined) | undefined;
}

interface ItemTileProps extends TileActions {
  readonly held: KitItem;
  /** Where it is worn or held; without one it can only lie in the backpack. */
  readonly place?: string | undefined;
}

/** An item as a picture in the frame of its rarity, with the way to put it on or away. */
export function ItemTile({
  held,
  place,
  pictureOf,
  lastId,
  onOpen,
  onEquip,
  onGrab,
}: ItemTileProps) {
  const tile = useRef<HTMLDivElement>(null);
  const grab = useEffectEvent((byTouch: boolean) => onGrab?.(held, byTouch));
  useEffect(() => allowDrag(tile.current!, (byTouch) => grab(byTouch)), []);
  const { id, item, quantity, equipped, attuned, note } = held;
  const details = [
    equipped && place,
    describeItem(item),
    note,
    attuned && text.attuned.toLowerCase(),
  ];
  const toggle = equipped ? text.unequip(item.name) : text.equip(item.name);
  return (
    <div ref={tile} className={`item-tile rarity-${item.rarity ?? 'none'}`}>
      <button
        ref={id === lastId ? focusOnce : undefined}
        type="button"
        className="item-tile-open"
        title={[item.name, ...details].filter(Boolean).join(' · ')}
        onClick={() => onOpen(id)}
      >
        <span className="item-tile-frame">
          <Emblem kind="item" symbol={symbolOfItem(item)} imageId={pictureOf(held)} />
          {quantity !== 1 && (
            <span className="item-tile-count">
              <span className="visually-hidden">× </span>
              {quantity}
            </span>
          )}
          {attuned && <span className="item-tile-attuned" aria-hidden />}
        </span>
        <span className="item-tile-name">{item.name}</span>
        <span className="visually-hidden">{details.filter(Boolean).join(', ')}</span>
      </button>
      {(equipped || place) && (
        <button
          type="button"
          className="item-tile-toggle"
          aria-label={toggle}
          title={toggle}
          onClick={() => onEquip(id, !equipped)}
        >
          {equipped ? <X aria-hidden /> : <Plus aria-hidden />}
        </button>
      )}
    </div>
  );
}

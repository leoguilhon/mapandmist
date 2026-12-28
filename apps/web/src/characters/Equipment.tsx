import {
  armorClassOf,
  ATTUNED_MAX,
  wearPlaceOf,
  type Item,
  type KitItem,
  type WearPlace,
} from '@app/dnd5e';
import type { Character } from '@app/shared';
import { Gem, Hand, Shield, Shirt, UserRound, type LucideIcon } from 'lucide-react';
import { useState } from 'react';
import { api } from '../api.js';
import { copy } from '../copy.js';
import { Dialog } from '../ui/Dialog.js';
import { ItemTile, type TileActions } from './ItemTile.js';

const text = copy.inventory;

/** The places around the character, always there; what is worn elsewhere follows below. */
const LEFT = ['body', 'hand', 'ring'] as const;
const RIGHT = ['shield', 'hand', 'ring'] as const;
type FixedPlace = (typeof LEFT | typeof RIGHT)[number];

const PLACE_ICONS: Record<FixedPlace, LucideIcon> = {
  body: Shirt,
  shield: Shield,
  hand: Hand,
  ring: Gem,
};

/** What a place is called; undefined for what cannot be worn. */
export function placeName(item: Item): string | undefined {
  const place = wearPlaceOf(item);
  return place === null ? undefined : text.places[place];
}

interface EquipmentProps extends TileActions {
  readonly character: Character;
  readonly items: readonly KitItem[];
}

/** The character in the middle of what they wear and hold. */
export function Equipment({ character, items, ...actions }: EquipmentProps) {
  /** The free place that is being filled. */
  const [choosing, setChoosing] = useState<WearPlace>();
  const { name, sheet, portrait } = character;
  const inPlace = (place: WearPlace) =>
    items.filter(({ item, equipped }) => equipped && (wearPlaceOf(item) ?? 'other') === place);
  const fits = (place: WearPlace) =>
    items.filter(({ item, equipped }) => !equipped && wearPlaceOf(item) === place);
  const attuned = items.filter((held) => held.attuned).length;

  const column = (places: readonly FixedPlace[], side: 0 | 1) => (
    <ul className="equipment-places">
      {places.map((place) => {
        // The hands and the rings are on both sides, the rest on one.
        const held = inPlace(place)[LEFT.some((one) => one === place) ? side : 0];
        const label = text.places[place];
        const Icon = PLACE_ICONS[place];
        const free = (
          <>
            <span className="item-tile-frame">
              <Icon aria-hidden />
            </span>
            <span className="item-tile-name">{label}</span>
          </>
        );
        return (
          <li key={place}>
            {held ? (
              <ItemTile held={held} place={label} {...actions} />
            ) : fits(place).length > 0 ? (
              <button
                type="button"
                className="free-place free-place-fits"
                aria-label={text.choose(label)}
                title={text.choose(label)}
                onClick={() => setChoosing(place)}
              >
                {free}
              </button>
            ) : (
              <div className="free-place" title={text.free(label)}>
                {free}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );

  const besides = [
    ...[...inPlace('body').slice(1), ...inPlace('shield').slice(1)],
    ...[...inPlace('hand').slice(2), ...inPlace('ring').slice(2), ...inPlace('other')],
  ];
  return (
    <section aria-label={text.worn} className="equipment">
      <div className="equipment-doll">
        {column(LEFT, 0)}
        <div className="equipment-body">
          <div className="equipment-portrait">
            {portrait ? (
              <img src={api.imageUrl(portrait.imageId)} alt={name} />
            ) : (
              <UserRound aria-hidden />
            )}
          </div>
          <p className="equipment-armor" title={copy.sheet.armorClass}>
            <Shield aria-hidden />
            <span className="visually-hidden">{copy.sheet.armorClass}: </span>
            {armorClassOf(sheet, items).total}
          </p>
          <p className="equipment-attuned" title={text.attunedCount(attuned, ATTUNED_MAX)}>
            <span className="visually-hidden">{text.attunedCount(attuned, ATTUNED_MAX)}</span>
            {Array.from({ length: ATTUNED_MAX }, (_, index) => (
              <span key={index} className={index < attuned ? 'pip pip-lit' : 'pip'} aria-hidden />
            ))}
          </p>
        </div>
        {column(RIGHT, 1)}
      </div>
      {besides.length > 0 && (
        <>
          <h5>{text.places.other}</h5>
          <ul className="item-tiles">
            {besides.map((held) => (
              <li key={held.id}>
                <ItemTile held={held} place={placeName(held.item)} {...actions} />
              </li>
            ))}
          </ul>
        </>
      )}
      {choosing && (
        <Dialog title={text.places[choosing]} onClose={() => setChoosing(undefined)}>
          <ul className="item-tiles">
            {fits(choosing).map((held) => (
              <li key={held.id}>
                <ItemTile
                  held={held}
                  {...actions}
                  onGrab={undefined}
                  // Here the whole tile puts it on.
                  onOpen={(id) => {
                    actions.onEquip(id, true);
                    setChoosing(undefined);
                  }}
                />
              </li>
            ))}
          </ul>
        </Dialog>
      )}
    </section>
  );
}

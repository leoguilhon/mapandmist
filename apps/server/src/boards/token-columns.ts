import { artworkFile, artworkName, CREATURE_ARTWORK } from '@app/artwork';
import { ITEM_ARTWORK, openArtwork } from '@app/artwork/items';
import type { Item, ItemStack } from '@app/dnd5e';
import { findMonster } from '@app/dnd5e/monsters';
import { symbolOfItem, TOKEN_NAME_MAX, type TokenInput } from '@app/shared';
import type { Token as TokenRow } from '../generated/prisma/client.js';

/** Where the database keeps which creature a token is. */
export function creatureColumns(id: string | null) {
  const isMonster = id !== null && findMonster(id) !== undefined;
  return { monsterId: isMonster ? id : null, creatureId: isMonster ? null : id };
}

/**
 * Where the database keeps what a token shows: an uploaded picture by its id, and one
 * that comes with the platform by its name, which stays the same when it is drawn again.
 * One of something open is kept as if it were closed: the token says which of the two it is.
 */
export function pictureColumns(id: string | null) {
  const file = id === null ? undefined : artworkFile(id);
  const [folder, name] = file?.split('/') ?? [];
  const isItem = folder === 'items' || folder === 'open';
  const artwork = isItem ? `${ITEMS}${name}` : (id !== null && artworkName(id)) || null;
  return { imageId: artwork ? null : id, artwork };
}

/** Gold, for treasure; the white around what is selected stands out from it. */
const ITEM_COLOR = '#ffd166' satisfies TokenInput['color'];

const countOf = (quantity: number) => (quantity > 1 ? ` × ${quantity}` : '');

/** What some of an item is called. */
export function stackName({ name }: Pick<Item, 'name'>, quantity: number): string {
  const count = countOf(quantity);
  return name.slice(0, TOKEN_NAME_MAX - count.length).trim() + count;
}

/** The name when there are more or fewer of it; one that never told how many stays as it is. */
export function recounted(name: string, before: number, now: number): string {
  const count = countOf(before);
  if (before === now || !name.endsWith(count)) return name;
  return stackName({ name: name.slice(0, name.length - count.length) }, now);
}

/** What the token of an item is like at first: named and drawn after it. */
export function itemColumns(item: Item, quantity: number, pictureId: string | null) {
  return {
    name: stackName(item, quantity),
    size: 1,
    color: ITEM_COLOR,
    symbol: symbolOfItem(item),
    ...pictureColumns(pictureId),
  };
}

/** Whether an item holds others from the start; the game master may choose so for any. */
export const isChest = ({ item, basedOn }: ItemStack) => (basedOn ?? item) === 'chest';

/** Before the name of an item, which may be the one of a creature too. */
const ITEMS = 'items/';
const artworkId = (name: string) =>
  name.startsWith(ITEMS) ? ITEM_ARTWORK[name.slice(ITEMS.length)] : CREATURE_ARTWORK[name];

/** The id of the picture a token shows, whichever of the two it is. */
export function pictureIdOf({
  imageId,
  artwork,
  open,
}: Pick<TokenRow, 'imageId' | 'artwork' | 'open'>): string | null {
  const id = artwork && artworkId(artwork);
  return imageId ?? ((open && id ? openArtwork(id) : id) || null);
}

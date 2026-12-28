import { Item, ITEM_CATEGORIES, type ItemCategory } from '@app/dnd5e';
import { z } from 'zod';
import { PictureSubject } from './picture.js';

/** What stands for an item without a picture: weapons and armor have more than one. */
export const ITEM_SYMBOLS = [
  ...(['sword', 'bow', 'cuirass', 'shield'] as const),
  ...ITEM_CATEGORIES.filter(
    (category): category is Exclude<ItemCategory, 'weapon' | 'armor'> =>
      category !== 'weapon' && category !== 'armor',
  ),
];
export type ItemSymbol = (typeof ITEM_SYMBOLS)[number];

export function symbolOfItem({
  category,
  weapon,
  armor,
}: Pick<Item, 'category' | 'weapon' | 'armor'>): ItemSymbol {
  if (category === 'weapon') return weapon?.ranged ? 'bow' : 'sword';
  if (category === 'armor') return armor?.kind === 'shield' ? 'shield' : 'cuirass';
  return category;
}

/** Items the game master made for a campaign, besides those every campaign has. */

export const ITEMS_MAX = 200;

export const NewItemInput = z.strictObject({
  item: Item,
  /** What it was made from, whose looks it gets. */
  copyOf: PictureSubject.optional(),
});
export type NewItemInput = z.infer<typeof NewItemInput>;

/**
 * Only the game master receives these. Giving one to a character makes a copy, so
 * players only ever see what their characters have.
 */
export interface CampaignItem {
  readonly id: string;
  readonly item: Item;
  /** The item of the SRD whose picture it shows while it has none of its own. */
  readonly basedOn: string | null;
}

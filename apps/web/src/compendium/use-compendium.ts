import {
  EMPTY_KIT,
  kitOf,
  type CharacterState,
  type HeldItem,
  type ItemStack,
  type Kit,
  type KitItem,
} from '@app/dnd5e';
import type { SrdItem, SrdSpell } from '@app/dnd5e/compendium';
import { catalogOf } from '@app/dnd5e/compendium/library';
import type { CampaignItem, Pictures } from '@app/shared';
import { byName, language } from '../language.js';
import { useLoad } from '../ui/use-load.js';
import type { ListedItem } from './search.js';

export interface Compendium {
  /** What the SRD has, by name; undefined until it is here. */
  readonly srd:
    { readonly items: readonly SrdItem[]; readonly spells: readonly SrdSpell[] } | undefined;
  /** The items made for the campaign, by name; none for players, who only get copies. */
  readonly own: readonly ListedItem[];
  readonly findItem: (id: string) => ListedItem | undefined;
  readonly findSpell: (id: string) => SrdSpell | undefined;
  /** What a character has, with everything looked up; undefined until that can be known. */
  readonly kitOf: (state: CharacterState) => Kit | undefined;
  /** The image an item has in this campaign or, without one, the one of the platform. */
  readonly pictureOf: (id: string) => string | undefined;
  /** Whether the game master gave it that image. */
  readonly hasOwnPicture: (id: string) => boolean;
  /** Whether there is one of the platform to go back to. */
  readonly hasArtwork: (id: string) => boolean;
  /** What makes a copy of an item for a character look like it. */
  readonly looksOf: (id: string) => Pick<HeldItem, 'pictureId' | 'basedOn'>;
  /** The same for one a character has: copies keep the image they came with. */
  readonly pictureOfHeld: (held: KitItem) => string | undefined;
  /** The same for items on the map, which may stand open there. */
  readonly pictureOfStack: (stack: ItemStack, isOpen: boolean) => string | undefined;
  readonly failed: boolean;
  readonly retry: () => void;
}

/** Large files, which nothing on the map waits for. */
const LIBRARY = {
  en: () => import('@app/dnd5e/compendium/en'),
  pt: () => import('@app/dnd5e/compendium/pt'),
};

async function load() {
  const [{ LIBRARY: library }, { ITEM_ARTWORK: artwork, openArtwork }] = await Promise.all([
    LIBRARY[language](),
    import('@app/artwork/items'),
  ]);
  return {
    items: library.items.toSorted(byName),
    spells: library.spells.toSorted(byName),
    catalog: catalogOf(library),
    artwork,
    openArtwork,
  };
}

/** Every item and spell someone can look up or give to a character. */
export function useCompendium(
  items: readonly CampaignItem[] | undefined = [],
  pictures: Pictures['items'] | undefined = {},
): Compendium {
  const { result, retry } = useLoad(load);
  const srd = result.state === 'ready' ? result.data : undefined;
  const own = items.map(({ id, item }): ListedItem => ({ ...item, id })).toSorted(byName);
  /** The item of the SRD that one looks like: itself or what it was made from. */
  const originOf = (id: string) => {
    const made = items.find((item) => item.id === id);
    return made ? made.basedOn : id;
  };
  const artworkOf = (srdId: string | null | undefined) => (srdId ? srd?.artwork[srdId] : undefined);
  const pictureOf = (id: string) => pictures[id] ?? artworkOf(originOf(id));
  return {
    srd,
    own,
    findItem: (id) => [...own, ...(srd?.items ?? [])].find((item) => item.id === id),
    findSpell: (id) => srd?.spells.find((spell) => spell.id === id),
    kitOf: (state) => {
      if (srd) return kitOf(state, srd.catalog);
      // Someone who has nothing has it from the start.
      return state.items.length + state.spells.length === 0 ? EMPTY_KIT : undefined;
    },
    pictureOf,
    hasOwnPicture: (id) => pictures[id] !== undefined,
    hasArtwork: (id) => artworkOf(originOf(id)) !== undefined,
    looksOf: (id) => {
      const [pictureId, basedOn] = [pictures[id], originOf(id)];
      return { ...(pictureId && { pictureId }), ...(basedOn && { basedOn }) };
    },
    pictureOfHeld: ({ srdId, pictureId, basedOn }) =>
      srdId === null ? (pictureId ?? artworkOf(basedOn)) : pictureOf(srdId),
    pictureOfStack: ({ item, pictureId, basedOn }, isOpen) => {
      const id = typeof item === 'string' ? pictureOf(item) : (pictureId ?? artworkOf(basedOn));
      return id && isOpen ? (srd?.openArtwork(id) ?? id) : id;
    },
    failed: result.state === 'failed',
    retry,
  };
}

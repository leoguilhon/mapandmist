import pictures from './creatures.json' with { type: 'json' };
import { HERO_ARTWORK } from './hero-artwork.js';
import { ITEM_ARTWORK, OPEN_ITEM_ARTWORK } from './item-artwork.js';
import { STORY_ITEM_ARTWORK } from './story-item-artwork.js';

/**
 * The pictures that come with the platform, by the name of who they show: a monster of
 * the SRD, or a creature or a person of a ready campaign. Players receive the id of what
 * a token shows, so it says nothing about which creature that is; a picture drawn again
 * gets another one, so browsers may keep them. What has no picture shows its symbol.
 */
export const CREATURE_ARTWORK: Readonly<Record<string, string>> = pictures;

const names = new Map(Object.entries(CREATURE_ARTWORK).map(([name, id]) => [id, name]));

/** Which creature a picture is of; undefined for one that did not come with the platform. */
export const artworkName = (id: string): string | undefined => names.get(id);

const files = new Map(
  Object.entries({
    creatures: CREATURE_ARTWORK,
    heroes: HERO_ARTWORK,
    items: ITEM_ARTWORK,
    open: OPEN_ITEM_ARTWORK,
    story: STORY_ITEM_ARTWORK,
  }).flatMap(([folder, ids]) => Object.entries(ids).map(([name, id]) => [id, `${folder}/${name}`])),
);

/** Where a picture is in this package, without its extension. */
export const artworkFile = (id: string): string | undefined => files.get(id);

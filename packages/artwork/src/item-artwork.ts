import pictures from './items.json' with { type: 'json' };
import openPictures from './open.json' with { type: 'json' };

/**
 * The pictures of the items of the SRD, by their ids. Players know these items, so they
 * may have this list; the one of the creatures is in `index.ts`, which only the game
 * master loads.
 */
export const ITEM_ARTWORK: Readonly<Record<string, string>> = pictures;

/** The same items while they stand open on a map, for those that look closed otherwise. */
export const OPEN_ITEM_ARTWORK: Readonly<Record<string, string>> = openPictures;

const opened = new Map(
  Object.entries(OPEN_ITEM_ARTWORK).map(([name, id]) => [ITEM_ARTWORK[name], id]),
);

/** How a picture looks once what it shows is open; most stay the same. */
export const openArtwork = (id: string): string => opened.get(id) ?? id;

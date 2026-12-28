import pictures from './heroes.json' with { type: 'json' };

/** The portraits suggested for characters, by the names in `hero-descriptions.ts`. */
export const HERO_ARTWORK: Readonly<Record<string, string>> = pictures;

/** The square of them with the head, in parts of the picture: all are from the chest up. */
export const HERO_FACE = { x: 0.15, y: 0, size: 0.7 } as const;

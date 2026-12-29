import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { READY_CAMPAIGNS } from '@app/adventures';
import { SRD_LIBRARY } from '@app/dnd5e/compendium';
import { SRD_MONSTERS } from '@app/dnd5e/monsters';
import { describe, expect, it } from 'vitest';
import { CREATURES } from './descriptions.js';
import { HERO_ARTWORK } from './hero-artwork.js';
import { HEROES } from './hero-descriptions.js';
import { artworkFile, artworkName, CREATURE_ARTWORK } from './index.js';
import { ITEM_ARTWORK, openArtwork, OPEN_ITEM_ARTWORK } from './item-artwork.js';
import { ITEMS, OPEN_ITEMS, STORY_ITEMS } from './item-descriptions.js';
import { STORY_ITEM_ARTWORK } from './story-item-artwork.js';

const everyone = [
  ...SRD_MONSTERS.en.map(({ id }) => id),
  ...READY_CAMPAIGNS.en.flatMap(({ creatures }) => creatures.map(({ id }) => id)),
  ...READY_CAMPAIGNS.en
    .flatMap(({ scenes }) => scenes.flatMap(({ tokens }) => tokens))
    .flatMap(({ look }) => look ?? []),
];
const KINDS = [
  { folder: 'creatures', ids: CREATURE_ARTWORK, looks: CREATURES, shown: everyone },
  {
    ...{ folder: 'heroes', ids: HERO_ARTWORK, looks: HEROES },
    // The others are there to be chosen by whoever makes a character.
    shown: [
      ...Object.keys(HEROES),
      ...READY_CAMPAIGNS.en.flatMap(({ characters }) => characters.map(({ look }) => look)),
    ],
  },
  {
    ...{ folder: 'items', ids: ITEM_ARTWORK, looks: ITEMS },
    shown: SRD_LIBRARY.en.items.map(({ id }) => id),
  },
  {
    ...{ folder: 'open', ids: OPEN_ITEM_ARTWORK, looks: OPEN_ITEMS },
    // The others look open already, or nobody would open them.
    shown: ['chest', 'barrel', 'backpack'],
  },
  {
    ...{ folder: 'story', ids: STORY_ITEM_ARTWORK, looks: STORY_ITEMS },
    // The others look like something of the SRD.
    shown: READY_CAMPAIGNS.en.flatMap(({ items }) =>
      items.filter(({ basedOn }) => !basedOn).map(({ id }) => id),
    ),
  },
];

it('shows an item that opens in its other picture', () => {
  expect(openArtwork(ITEM_ARTWORK.chest!)).toBe(OPEN_ITEM_ARTWORK.chest);
  expect(openArtwork(ITEM_ARTWORK.sack!)).toBe(ITEM_ARTWORK.sack);
});

describe.each(READY_CAMPAIGNS.en)('everything in $id', ({ scenes, items, characters }) => {
  const hasPicture = (id: string) => {
    const { basedOn = id } = items.find((own) => own.id === id) ?? {};
    return basedOn in ITEM_ARTWORK || id in STORY_ITEM_ARTWORK;
  };

  it('has a picture', () => {
    const tokens = scenes.flatMap((scene) => scene.tokens);
    const found = scenes
      .flatMap(({ treasure }) => treasure)
      .flatMap((one) => [one, ...(one.inside ?? [])]);
    const missing = [
      ...tokens
        .filter(({ creature, look = creature, disguise }) =>
          disguise ? !(disguise in ITEM_ARTWORK) : !(look in CREATURE_ARTWORK),
        )
        .map(({ creature }) => creature),
      ...[...items, ...characters.flatMap((one) => one.items)]
        .map(({ id }) => id)
        .concat(found.map(({ item }) => item))
        .filter((id) => !hasPicture(id)),
      ...characters.filter(({ look }) => !(look in HERO_ARTWORK)).map(({ name }) => name),
    ];
    expect(missing).toEqual([]);
  });
});

describe.each(KINDS)('the pictures of $folder', ({ folder, ids, looks, shown }) => {
  const names = Object.keys(ids);
  const place = new URL(`../${folder}/`, import.meta.url);

  it('are described for all that the platform has', () => {
    expect(Object.keys(looks).toSorted()).toEqual([...new Set(shown)].toSorted());
    expect(names.filter((name) => !shown.includes(name))).toEqual([]);
  });

  it('have an id that changes with what they show, and does not tell what it is', async () => {
    expect(new Set(Object.values(ids)).size).toBe(names.length);
    await Promise.all(
      Object.entries(ids).map(async ([name, id]) => {
        const file = await readFile(new URL(`${name}.webp`, place));
        const hash = createHash('sha256').update(file).digest('hex');
        expect(id.slice(0, 13).replace('-', ''), name).toBe(hash.slice(0, 12));
        expect(artworkFile(id)).toBe(`${folder}/${name}`);
        expect(artworkName(id)).toBe(folder === 'creatures' ? name : undefined);
      }),
    );
  });

  it('are the only files, each with its small copy', async () => {
    const files = names.flatMap((name) => [`${name}.webp`, `${name}-small.webp`]);
    const found = (await readdir(place)).filter((file) => file !== '.gitkeep');
    expect(found.toSorted()).toEqual(files.toSorted());
  });
});

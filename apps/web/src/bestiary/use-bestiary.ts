import type { Monster } from '@app/dnd5e/monsters';
import type { Creature, Pictures } from '@app/shared';
import { byName, language } from '../language.js';
import { useLoad } from '../ui/use-load.js';
import type { Listed } from './search.js';

export interface Bestiary {
  /** The monsters of the SRD, by name; undefined until they are here. */
  readonly monsters: readonly Monster[] | undefined;
  /** The creatures made for the campaign. */
  readonly creatures: readonly Creature[];
  readonly find: (id: string | null) => Listed | undefined;
  /** The image a creature has in this campaign or, without one, the one of the platform. */
  readonly pictureOf: (id: string) => string | undefined;
  /** Whether the game master gave it that image. */
  readonly hasOwnPicture: (id: string) => boolean;
  /** Whether there is one of the platform to go back to. */
  readonly hasArtwork: (id: string) => boolean;
  readonly failed: boolean;
  readonly retry: () => void;
}

/** Large files, which players never need and never load. */
const MONSTERS = {
  en: () => import('@app/dnd5e/monsters/en'),
  pt: () => import('@app/dnd5e/monsters/pt'),
};

interface Loaded {
  readonly monsters: readonly Monster[];
  /** The ids of the pictures that come with the platform. */
  readonly artwork: Readonly<Record<string, string>>;
}

async function loadMonsters(): Promise<Loaded> {
  const [{ MONSTERS: monsters }, { CREATURE_ARTWORK: artwork }] = await Promise.all([
    MONSTERS[language](),
    import('@app/artwork'),
  ]);
  return { monsters: monsters.toSorted(byName), artwork };
}

const loadNothing = () => Promise.resolve<Loaded>({ monsters: [], artwork: {} });

/** Every creature a game master can put on the map. */
export function useBestiary(
  isGameMaster: boolean,
  creatures: readonly Creature[] | undefined = [],
  pictures: Pictures['creatures'] | undefined = {},
): Bestiary {
  const { result, retry } = useLoad(isGameMaster ? loadMonsters : loadNothing);
  const { monsters, artwork } = result.state === 'ready' ? result.data : {};
  const artworkOf = (id: string) => {
    const own = creatures.find((creature) => creature.id === id);
    const name = own ? own.artwork : id;
    return name === null ? undefined : artwork?.[name];
  };
  return {
    monsters,
    creatures,
    find: (id) =>
      id === null
        ? undefined
        : [...creatures, ...(monsters ?? [])].find((creature) => creature.id === id),
    pictureOf: (id) => pictures[id] ?? artworkOf(id),
    hasOwnPicture: (id) => pictures[id] !== undefined,
    hasArtwork: (id) => artworkOf(id) !== undefined,
    failed: result.state === 'failed',
    retry,
  };
}

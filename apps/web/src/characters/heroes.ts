import { heroOf, type Character, type Hero } from '@app/shared';

/**
 * Who someone can choose from: those offered to everyone and, for a game master, also the
 * characters that are nobody's, such as those of a campaign from before they were offered.
 */
export function heroesFor(
  heroes: readonly Hero[],
  characters: readonly Character[],
  isGameMaster: boolean,
): Hero[] {
  if (!isGameMaster) return [...heroes];
  const free = characters.filter(({ ownerId, offered }) => ownerId === null && !offered);
  return [...heroes, ...free.map(heroOf)];
}

/** Whether to ask someone who they are: they play, and have nobody to play with yet. */
export function mustChoose(
  userId: string,
  characters: readonly Character[] | undefined,
  heroes: readonly Hero[] | undefined,
): boolean {
  if (!characters || !heroes) return false;
  return !characters.some(({ ownerId }) => ownerId === userId);
}

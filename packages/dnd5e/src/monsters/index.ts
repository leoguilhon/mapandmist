import { DEFAULT_LANGUAGE, type Language } from '../language.js';
import { MONSTERS as EN } from './en.js';
import type { Monster } from './monster.js';
import { MONSTERS as PT } from './pt.js';

export type { Monster } from './monster.js';

/**
 * The monsters in every language: the same ones, with the same numbers. Apart from the
 * rest of the package because of their size; the web client loads only "monsters/en" or
 * "monsters/pt", and only for game masters. The tests check that the files have this shape.
 */
export const SRD_MONSTERS: Readonly<Record<Language, readonly Monster[]>> = { en: EN, pt: PT };

const mapOf = (monsters: readonly Monster[]) =>
  new Map(monsters.map((monster) => [monster.id, monster]));
const byId: Readonly<Record<Language, ReadonlyMap<string, Monster>>> = {
  en: mapOf(EN),
  pt: mapOf(PT),
};

/** The language only matters for what will be read. */
export function findMonster(id: string, language = DEFAULT_LANGUAGE): Monster | undefined {
  return byId[language].get(id);
}

import type { Catalog } from '../character-state.js';
import type { Language } from '../language.js';
import { LIBRARY as EN } from './en.js';
import { catalogOf, type Library } from './library.js';
import { LIBRARY as PT } from './pt.js';

export * from './library.js';

/**
 * The items and spells in every language: the same ones, with the same numbers. Apart
 * from the rest of the package because of their size; the web client loads only
 * "compendium/en" or "compendium/pt", when someone needs it. The tests check that the
 * files have these shapes.
 */
export const SRD_LIBRARY: Readonly<Record<Language, Library>> = { en: EN, pt: PT };

export const SRD_CATALOG: Readonly<Record<Language, Catalog>> = {
  en: catalogOf(EN),
  pt: catalogOf(PT),
};

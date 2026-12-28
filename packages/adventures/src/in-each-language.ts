import type { Language } from '@app/dnd5e';
import type { ReadyPage } from './ready-campaign.js';

/** Picks the words for the language being made. */
export type Say = (en: string, pt: string) => string;

/**
 * Makes something once for each language. What `say` does not choose, such as
 * positions and numbers, is the same in all of them.
 */
export function inEachLanguage<Thing>(
  make: (say: Say, language: Language) => Thing,
): Readonly<Record<Language, Thing>> {
  return { en: make((en) => en, 'en'), pt: make((_en, pt) => pt, 'pt') };
}

export type PageText = Pick<ReadyPage, 'chapter' | 'title' | 'text'>;

/** The pages in the order they are written, each with its pin on a map. */
export function pagesOf<Id extends string>(
  texts: Readonly<Record<Id, PageText>>,
  places: Partial<Record<Id, ReadyPage['place']>>,
): ReadyPage[] {
  return (Object.keys(texts) as Id[]).map((id) => {
    const place = places[id];
    return { id, ...texts[id], ...(place && { place }) };
  });
}

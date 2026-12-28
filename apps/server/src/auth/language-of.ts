import { DEFAULT_LANGUAGE, LANGUAGES, type Language } from '@app/dnd5e';

/** What someone reads; the default when the database holds one that no longer exists. */
export function languageOf({ language }: { readonly language: string }): Language {
  return LANGUAGES.find((known) => known === language) ?? DEFAULT_LANGUAGE;
}

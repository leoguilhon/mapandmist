import { DEFAULT_LANGUAGE, LANGUAGES, type Language } from '@app/dnd5e';

const KEY = 'language';
/** Where the choice of someone without a session waits for them to sign in. */
const CHOSEN = 'language-chosen';

/** Storage may be turned off in the browser, and does not exist in the tests. */
function read(storage: () => Storage, key: string): Language | undefined {
  try {
    const saved = storage().getItem(key);
    return LANGUAGES.find((known) => known === saved);
  } catch {
    return undefined;
  }
}

function keep(storage: () => Storage, key: string, value: Language): void {
  try {
    storage().setItem(key, value);
  } catch {
    // The page stays in the language it has.
  }
}

/**
 * The language of the page. It does not change while the page is open: changing it
 * loads the page again, so texts, lists and rules never mix two languages.
 */
export const language: Language = read(() => localStorage, KEY) ?? DEFAULT_LANGUAGE;

/** What each language calls itself. */
export const LANGUAGE_NAMES: Record<Language, string> = { en: 'English', pt: 'Português' };

/** For the formats of the browser and the `lang` of the page. */
export const locale = { en: 'en', pt: 'pt-BR' }[language];

const collator = new Intl.Collator(locale);
/** The alphabetical order of the language. */
export const compareNames = (a: string, b: string): number => collator.compare(a, b);
export const byName = (a: { readonly name: string }, b: { readonly name: string }): number =>
  compareNames(a.name, b.name);

/** Opens the page again in another language; false when the browser did not keep the choice. */
export function switchLanguage(next: Language): boolean {
  if (next === language) return false;
  keep(() => localStorage, KEY, next);
  // Without this, a browser that keeps nothing would load the page forever.
  if (read(() => localStorage, KEY) !== next) return false;
  window.location.reload();
  return true;
}

/** For someone who has not signed in: the account gets the choice when they do. */
export function chooseBeforeSigningIn(next: Language): boolean {
  keep(() => sessionStorage, CHOSEN, next);
  return switchLanguage(next);
}

/** What was chosen before signing in, if anything was. */
export const chosenLanguage = (): Language | undefined => read(() => sessionStorage, CHOSEN);

/**
 * Shows the page in the language of the account that is signed in. When that loads the
 * page again, this never answers, so nothing appears in the wrong language first.
 */
export async function inLanguageOf<Owner extends { readonly language: Language }>(
  account: Owner,
): Promise<Owner> {
  try {
    // The account has the choice now; the next one to sign in here has its own.
    sessionStorage.removeItem(CHOSEN);
  } catch {
    // Nothing was kept.
  }
  if (switchLanguage(account.language)) await new Promise<never>(() => undefined);
  return account;
}

/** The languages everything ready comes in: the interface, the SRD and the campaigns. */
export const LANGUAGES = ['en', 'pt'] as const;
export type Language = (typeof LANGUAGES)[number];

/** Everyone starts with this one, until they choose the other. */
export const DEFAULT_LANGUAGE: Language = 'en';

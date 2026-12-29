import { randomUUID } from 'node:crypto';
import { DEFAULT_LANGUAGE, type Belongings, type Language, type Sheet } from '@app/dnd5e';
import { SRD_CATALOG } from '@app/dnd5e/compendium';
import { createCharacter, mayCreate, type Creation } from '@app/dnd5e/creation';
import { creationWords } from '@app/dnd5e/creation-text';
import { refuse } from '../http/errors.js';

/** The sheet and the things of who was made step by step, in the language of who made them. */
export function created(
  creation: Creation,
  language: Language,
): { readonly sheet: Sheet; readonly belongings: Belongings } {
  if (!mayCreate(creation, SRD_CATALOG[DEFAULT_LANGUAGE])) throw refuse('invalid-request');
  return createCharacter(creation, creationWords(creation, language), randomUUID);
}

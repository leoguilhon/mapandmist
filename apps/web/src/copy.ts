import type { Check } from '@app/dnd5e';
import { en, type Copy } from './copy/en.js';
import { pt } from './copy/pt.js';
import { language } from './language.js';

/** Every text of the interface, in the language of the page. */
export const copy: Copy = { en, pt }[language];

/** The title of a roll from a sheet; `name` is the name of the attack or spell. */
export function checkTitle(check: Check, name: string): string {
  const { abilities, skills, abilityCheck, savingThrow } = copy.rules;
  switch (check.kind) {
    case 'ability':
      return abilityCheck(abilities[check.ability]);
    case 'save':
      return savingThrow(abilities[check.ability]);
    case 'skill':
      return skills[check.skill];
    case 'initiative':
      return copy.sheet.initiative;
    case 'attack':
    case 'spell-attack':
      return copy.statBlock.attackOf(name);
    case 'spell-roll':
      return check.critical ? copy.statBlock.criticalDamageOf(name) : name;
    case 'damage':
      return check.critical ? copy.statBlock.criticalDamageOf(name) : copy.statBlock.damageOf(name);
  }
}

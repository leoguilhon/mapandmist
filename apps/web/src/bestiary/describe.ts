import { experienceOf, type StatBlock } from '@app/dnd5e';
import { copy } from '../copy.js';
import { locale } from '../language.js';

const numbers = new Intl.NumberFormat(locale);

/** "Small humanoid (goblinoid), neutral evil", with what is filled in. */
export function describeCreature({ size, type, subtype, alignment }: StatBlock): string {
  const kind = copy.creatureKind(type, size) + (subtype && ` (${subtype})`);
  return alignment ? `${kind}, ${alignment}` : kind;
}

/** "1/4 (50 XP)" */
export function describeChallenge(statBlock: StatBlock): string {
  const experience = numbers.format(experienceOf(statBlock));
  return copy.statBlock.challengeWorth(statBlock.challenge, experience);
}

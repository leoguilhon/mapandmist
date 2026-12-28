import { SKILLS, type Sheet } from '@app/dnd5e';
import { copy } from '../copy.js';
import { compareNames } from '../language.js';

const { skills } = copy.rules;

/** In the alphabetical order of the interface. */
export const SKILLS_BY_NAME = [...SKILLS].sort((a, b) => compareNames(skills[a], skills[b]));

/** "Human · Fighter, level 5", with what is filled in. */
export function describe({
  race,
  className,
  level,
}: Pick<Sheet, 'race' | 'className' | 'level'>): string {
  const levelText = copy.characters.level(level);
  const classText = className ? `${className}, ${levelText}` : levelText;
  return race ? `${race} · ${classText}` : classText;
}

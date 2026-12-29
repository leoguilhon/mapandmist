import { HERO_ARTWORK, HERO_FACE } from '@app/artwork/heroes';
import type { Ability, ClassId } from '@app/dnd5e';
import {
  BUY_MAX,
  BUY_MIN,
  CLASS_STARTS,
  POINTS,
  pointsSpent,
  raceRules,
  spellCounts,
  suggest,
  suggestedSkills,
  suggestedSpells,
  type BackgroundId,
  type Creation,
  type RaceId,
} from '@app/dnd5e/creation';
import type { PortraitChoice } from './PortraitPicker.js';

/** What changes with a choice in the steps of a new character: the rest is suggested again. */

export const withRace = (choice: Creation, race: RaceId): Creation => {
  const { classId, background, scores, feminine, ancestry, style, kit, appearance } = choice;
  const next = { ...suggest(race, classId, background), scores };
  return {
    ...{ ...next, ...suggestedSpells(next) },
    ...{ feminine, ancestry, style, kit, appearance },
  };
};

/** Everything but who they are depends on the class. */
export const withClass = (
  { race, feminine, ancestry, appearance }: Creation,
  classId: ClassId,
): Creation => ({ ...suggest(race, classId), feminine, ancestry, appearance });

export const withBackground = (choice: Creation, background: BackgroundId): Creation => ({
  ...choice,
  background,
  ...suggestedSkills({ ...choice, background }),
});

/** Other scores may prepare more or fewer spells. */
export function withScores(
  choice: Creation,
  scores: Partial<Pick<Creation, 'scores' | 'freeIncreases'>>,
): Creation {
  const next = { ...choice, ...scores };
  const isSuggested = suggestedSpells(choice).spells.join() === choice.spells.join();
  return {
    ...next,
    spells: isSuggested
      ? suggestedSpells(next).spells
      : choice.spells.slice(0, spellCounts(next).spells),
  };
}

/** Whether the points allow a score one step up or down. */
export function mayMove({ scores }: Creation, ability: Ability, step: 1 | -1): boolean {
  const score = scores[ability] + step;
  if (score < BUY_MIN || score > BUY_MAX) return false;
  return pointsSpent({ ...scores, [ability]: score }) <= POINTS;
}

/** Whether a race makes someone better at what a class needs most. */
export function goesWith(race: RaceId, classId: ClassId): boolean {
  const { increases, freeIncreases } = raceRules(race);
  const [first] = CLASS_STARTS[classId].abilities;
  return race !== 'human' && ((increases[first!] ?? 0) > 0 || freeIncreases !== undefined);
}

/** How the names of the pictures in `@app/artwork` begin for each race. */
const LOOKS: Record<RaceId, string> = {
  ...{ human: 'human', 'high-elf': 'elf', 'hill-dwarf': 'dwarf', 'half-elf': 'half-elf' },
  ...{ 'lightfoot-halfling': 'halfling', 'rock-gnome': 'gnome', 'half-orc': 'half-orc' },
  ...{ dragonborn: 'dragonborn', tiefling: 'tiefling' },
};
const looks = Object.keys(HERO_ARTWORK);

export const lookOfRace = (race: RaceId): string =>
  looks.find((look) => look.startsWith(`${LOOKS[race]}-`))!;
export const lookOfClass = (classId: ClassId): string =>
  looks.find((look) => look.endsWith(`-${classId}`))!;

/** All of them are squares of this size. */
const LOOK_SIZE = { width: 600, height: 600 };

/** Someone of the race and the class or, without one, of the race. */
export function suggestedPortrait({ race, classId }: Creation): PortraitChoice {
  const both = `${LOOKS[race]}-${classId}`;
  const look = looks.includes(both) ? both : lookOfRace(race);
  return { look, crop: HERO_FACE, size: LOOK_SIZE };
}

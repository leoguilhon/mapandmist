import { randomInt, randomUUID } from 'node:crypto';
import {
  averageOf,
  changeState,
  DEFAULT_LANGUAGE,
  fitState,
  hitDieOf,
  levelUp,
  mayLevelUp,
  Sheet,
  type CharacterChange,
  type CharacterState,
  type LevelUp,
} from '@app/dnd5e';
import { SRD_CATALOG } from '@app/dnd5e/compendium';
import type { ErrorCode, LevelGain } from '@app/shared';

interface Grown {
  readonly sheet: Sheet;
  readonly state: CharacterState;
  readonly gain: LevelGain;
}

/** One level more, with what the person chose; the hit die is rolled here. */
export function grow(
  { sheet: before, state: was }: { readonly sheet: Sheet; readonly state: CharacterState },
  choice: LevelUp,
): Grown | ErrorCode {
  if (!mayLevelUp(before, choice)) return 'invalid-request';
  const hitDie = hitDieOf(choice);
  const die = choice.rolls ? randomInt(1, hitDie + 1) : averageOf(hitDie);
  const sheet = levelUp(before, choice, die);
  if (!Sheet.safeParse(sheet).success) return 'limit-reached';
  const hitPoints = sheet.maxHitPoints - before.maxHitPoints;
  let state = fitState(sheet, { ...was, hitPoints: Math.max(0, was.hitPoints + hitPoints) });
  const changes: CharacterChange[] = choice.spells.map((spell) => ({
    ...{ kind: 'add-spell', id: randomUUID(), spell, prepared: true },
  }));
  if (choice.rests) changes.push({ kind: 'long-rest' });
  for (const change of changes) {
    const next = changeState(sheet, state, change, SRD_CATALOG[DEFAULT_LANGUAGE]);
    if (typeof next === 'string') return next;
    state = next;
  }
  return { sheet, state, gain: { die, hitPoints } };
}

/** The picture a change gives to an item, if any. */
export function pictureIn(change: CharacterChange): string | undefined {
  if (change.kind === 'add-item') return change.pictureId;
  return change.kind === 'change-item' ? change.to.pictureId : undefined;
}

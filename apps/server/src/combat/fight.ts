import type { Combat, Combatant } from '@app/shared';
import { z } from 'zod';

/** A fight as it is kept: the combat people see, with what only the server needs. */
export const Fight = z.strictObject({
  round: z.int().min(0),
  turn: z.uuid().nullable(),
  combatants: z.array(
    z.strictObject({
      tokenId: z.uuid(),
      initiative: z.number().nullable(),
      /** What was added to the last roll; the higher one goes first in a tie. */
      modifier: z.int(),
      defeated: z.boolean(),
    }),
  ),
});
export type Fight = z.infer<typeof Fight>;
type Fighter = Fight['combatants'][number];

const NOBODY: Fight = { round: 0, turn: null, combatants: [] };

/** Puts tokens in the fight, or starts to prepare one. They go last until they roll. */
export function addTokens(fight: Fight | null, tokenIds: readonly string[]): Fight {
  const { combatants, ...rest } = fight ?? NOBODY;
  const known = new Set(combatants.map(({ tokenId }) => tokenId));
  const added = [...new Set(tokenIds)]
    .filter((tokenId) => !known.has(tokenId))
    .map((tokenId) => ({ tokenId, initiative: null, modifier: 0, defeated: false }));
  return { ...rest, combatants: [...combatants, ...added] };
}

/** Takes a token out; its turn goes to the next one. Null when nobody is left. */
export function removeToken(fight: Fight, tokenId: string): Fight | null {
  const index = fight.combatants.findIndex((fighter) => fighter.tokenId === tokenId);
  if (index === -1) return fight;
  const combatants = fight.combatants.filter((fighter) => fighter.tokenId !== tokenId);
  if (combatants.length === 0) return null;
  if (fight.turn !== tokenId) return { ...fight, combatants };
  const passed = nextTurn(fight);
  if (passed.turn !== tokenId) return { ...passed, combatants };
  // Everyone else is down, so whoever comes next in the order has the turn.
  return { ...fight, turn: combatants[index % combatants.length]!.tokenId, combatants };
}

export function changeFighter(
  fight: Fight,
  tokenId: string,
  changes: Partial<Omit<Fighter, 'tokenId'>>,
): Fight {
  const combatants = fight.combatants.map((fighter) =>
    fighter.tokenId === tokenId ? { ...fighter, ...changes } : fighter,
  );
  return { ...fight, combatants: combatants.sort(byInitiative) };
}

export function startFight(fight: Fight): Fight {
  if (fight.round > 0) return fight;
  const first = fight.combatants.find(({ defeated }) => !defeated) ?? fight.combatants[0];
  return { ...fight, round: 1, turn: first?.tokenId ?? null };
}

export const nextTurn = (fight: Fight): Fight => passTurn(fight, 1);

/** Goes back a turn, at most to the first one. */
export const previousTurn = (fight: Fight): Fight => passTurn(fight, -1);

/** What one person sees of a fight; null when it is nothing. */
export function seenBy(fight: Fight | null, sees: (tokenId: string) => boolean): Combat | null {
  const combatants = (fight?.combatants ?? [])
    .filter(({ tokenId }) => sees(tokenId))
    .map(({ tokenId, initiative, defeated }): Combatant => ({
      tokenId,
      initiative,
      defeated,
    }));
  if (!fight || combatants.length === 0) return null;
  const { round, turn } = fight;
  return { round, turn: turn !== null && sees(turn) ? turn : null, combatants };
}

/** Skips the defeated. A round ends after the last one in the order. */
function passTurn(fight: Fight, by: 1 | -1): Fight {
  const { combatants, turn, round } = fight;
  const count = combatants.length;
  const current = combatants.findIndex(({ tokenId }) => tokenId === turn);
  if (current === -1) return fight;
  for (let step = 1; step <= count; step += 1) {
    const place = current + step * by;
    const fighter = combatants[(place + count) % count]!;
    const reached = round + Math.floor(place / count);
    if (fighter.defeated) continue;
    return reached < 1 ? fight : { ...fight, turn: fighter.tokenId, round: reached };
  }
  return fight;
}

/** Highest first, whoever did not roll last. What is equal keeps its order. */
function byInitiative(a: Fighter, b: Fighter): number {
  if (a.initiative === null || b.initiative === null) {
    return Number(a.initiative === null) - Number(b.initiative === null);
  }
  return b.initiative - a.initiative || b.modifier - a.modifier;
}

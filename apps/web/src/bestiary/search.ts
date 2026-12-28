import type { Challenge, CreatureType } from '@app/dnd5e';
import type { Creature } from '@app/shared';
import { matches } from '../text/plain.js';

export interface BestiaryFilter {
  readonly query: string;
  /** Null for any. */
  readonly challenge: Challenge | null;
  readonly type: CreatureType | null;
}

/** A creature of the campaign, or a monster, which also has its name in the other language. */
export type Listed = Omit<Creature, 'artwork'> & { readonly otherName?: string };

export function filterCreatures<Item extends Listed>(
  creatures: readonly Item[],
  { query, challenge, type }: BestiaryFilter,
): Item[] {
  return creatures.filter(({ name, otherName = '', statBlock }) => {
    if (challenge !== null && statBlock.challenge !== challenge) return false;
    if (type !== null && statBlock.type !== type) return false;
    return matches(query, name, otherName);
  });
}

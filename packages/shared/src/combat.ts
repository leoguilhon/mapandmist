import { z } from 'zod';
import { TOKENS_MAX } from './board.js';

/**
 * The turn order of a fight. Each scene has its own, made of tokens on its map.
 * How initiative is rolled belongs to the campaign's rule system.
 */

export const INITIATIVE_MAX = 99;

export interface Combatant {
  readonly tokenId: string;
  /** Null until it is rolled. Decimals settle ties. */
  readonly initiative: number | null;
  /** Out of the fight: their turns are skipped. */
  readonly defeated: boolean;
}

export interface Combat {
  /** Zero until the fight starts. */
  readonly round: number;
  /** Whose turn it is; for players also null while it is someone they do not see. */
  readonly turn: string | null;
  /** In the order they act. Players only receive the ones they see. */
  readonly combatants: readonly Combatant[];
}

const TokenId = z.uuid();

/**
 * What someone does in a fight. Players roll for their own tokens and end their
 * own turns; the rest is for the game master.
 */
export const CombatMessage = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('add'), tokenIds: z.array(TokenId).min(1).max(TOKENS_MAX) }),
  z.strictObject({ kind: z.literal('remove'), tokenId: TokenId }),
  /** Null rolls for everyone without a player who still has no initiative. */
  z.strictObject({ kind: z.literal('roll'), tokenId: TokenId.nullable() }),
  z.strictObject({
    kind: z.literal('set'),
    tokenId: TokenId,
    initiative: z.number().min(-INITIATIVE_MAX).max(INITIATIVE_MAX).nullable(),
  }),
  z.strictObject({ kind: z.literal('defeat'), tokenId: TokenId, defeated: z.boolean() }),
  z.strictObject({ kind: z.literal('start') }),
  /** `turn` is the turn that ends, so two people ending it at once skip nobody. */
  z.strictObject({ kind: z.literal('next'), turn: TokenId }),
  z.strictObject({ kind: z.literal('previous'), turn: TokenId }),
  z.strictObject({ kind: z.literal('end') }),
]);
export type CombatMessage = z.infer<typeof CombatMessage>;

/** Who acts after the current turn, among those this person sees. */
export function upNext({ round, turn, combatants }: Combat): string | undefined {
  const current = combatants.findIndex(({ tokenId }) => tokenId === turn);
  if (round === 0 || current === -1) return undefined;
  const others = [...combatants.slice(current + 1), ...combatants.slice(0, current)];
  return others.find(({ defeated }) => !defeated)?.tokenId;
}

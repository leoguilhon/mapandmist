import { StatBlock } from '@app/dnd5e';
import { z } from 'zod';

/** Creatures the game master made for a campaign, besides the monsters every campaign has. */

export const CREATURE_NAME_MAX = 60;
export const CREATURES_MAX = 100;

/** A creature of the campaign by its UUID, or a monster of the SRD by its name in English. */
export const CreatureId = z.union([
  z.uuid(),
  z
    .string()
    .max(CREATURE_NAME_MAX)
    .regex(/^[a-z]+(-[a-z]+)*$/),
]);

export const CreatureInput = z.strictObject({
  name: z.string().trim().min(1).max(CREATURE_NAME_MAX),
  statBlock: StatBlock,
});
export type CreatureInput = z.infer<typeof CreatureInput>;

export const NewCreatureInput = CreatureInput.extend({
  /** What it was made from, whose looks it gets. */
  copyOf: CreatureId.optional(),
});
export type NewCreatureInput = z.infer<typeof NewCreatureInput>;

/** Only the game master receives a creature; the players see its tokens. */
export interface Creature extends CreatureInput {
  readonly id: string;
  /** The name of the picture of the platform it has while it gets no other. */
  readonly artwork: string | null;
}

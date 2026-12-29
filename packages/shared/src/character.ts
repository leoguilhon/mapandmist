import { hasCoins, Purse, Sheet, type CharacterState } from '@app/dnd5e';
import { Creation } from '@app/dnd5e/creation';
import { z } from 'zod';
import { Crop } from './crop.js';

/** Characters of a campaign. The sheet belongs to the campaign's rule system: D&D 5e for now. */

export const CHARACTER_NAME_MAX = 60;
export const CHARACTERS_MAX = 100;

export const CharacterInput = z.strictObject({
  name: z.string().trim().min(1).max(CHARACTER_NAME_MAX),
  /** Whose character it is; null for one only the game master uses. */
  ownerId: z.uuid().nullable(),
  sheet: Sheet,
  /** Whether players may choose it as theirs; only the game master says so. */
  offered: z.boolean().optional(),
});
export type CharacterInput = z.infer<typeof CharacterInput>;

/** The same made step by step: the server works the sheet out of what was chosen. */
export const NewCharacterInput = CharacterInput.omit({ sheet: true }).extend({
  creation: Creation,
});
export type NewCharacterInput = z.infer<typeof NewCharacterInput>;

/** A character of someone's profile who goes to a campaign, as a copy. */
export const SavedCharacterInput = z.strictObject({
  savedId: z.uuid(),
  /** Whether the items and coins come too; the spells they know always do. */
  withItems: z.boolean(),
});
export type SavedCharacterInput = z.infer<typeof SavedCharacterInput>;

/** A picture of a character, and the square of it that shows on lists and on the map. */
export interface Portrait {
  readonly imageId: string;
  readonly faceId: string;
  readonly crop: Crop;
}

/** One of the portraits that come with the platform, by its name, and the square of it to show. */
export const SuggestedPortrait = z.strictObject({ look: z.string().min(1).max(60), crop: Crop });
export type SuggestedPortrait = z.infer<typeof SuggestedPortrait>;

/** Only its owner and the game master receive a character. */
export interface Character extends CharacterInput {
  readonly id: string;
  readonly offered: boolean;
  readonly state: CharacterState;
  readonly portrait: Portrait | null;
}

/** A character the game master offers to the players: everyone at the table sees this much. */
export interface Hero extends Pick<Sheet, 'race' | 'className' | 'level' | 'appearance'> {
  readonly id: string;
  readonly name: string;
  readonly portrait: Portrait | null;
  /** Who plays it; null while anyone may choose it. */
  readonly ownerId: string | null;
}

export const heroOf = ({ id, name, portrait, ownerId, sheet }: Character): Hero => {
  const { race, className, level, appearance } = sheet;
  return { id, name, portrait, ownerId, race, className, level, appearance };
};

/** Someone starts to play a character, instead of any other they had been offered. */
export const PlayInput = z.strictObject({
  /**
   * Whether nobody else plays: the tokens of the other characters are hidden, and this one
   * comes in where they were. Only for the game master.
   */
  alone: z.boolean(),
});
export type PlayInput = z.infer<typeof PlayInput>;

/** What someone got from going up a level. */
export interface LevelGain {
  /** What the hit die gave, on the dice or on average. */
  readonly die: number;
  readonly hitPoints: number;
}

/** Whom players may share with: a character of one of them, of which all they know is this. */
export type PartyMember = Pick<Character, 'id' | 'name'>;

/** The characters who share coins with the one who has them. */
export const Sharers = z.array(z.uuid()).max(CHARACTERS_MAX);

/** A character shares coins they have, and keeps their part. */
export const ShareMessage = z.strictObject({
  characterId: z.uuid(),
  coins: Purse.refine(hasCoins),
  among: Sharers.min(1),
});
export type ShareMessage = z.infer<typeof ShareMessage>;

/** What the tokens of a character show, unless they have a picture of their own. */
export const faceOf = (character: Pick<Character, 'portrait'> | undefined): string | null =>
  character?.portrait?.faceId ?? null;

/**
 * What a token shows after it became something else, from the pictures of what it was and
 * of what it is now: a picture of its own stays.
 */
export const followLook = (shown: string | null, before: string | null, after: string | null) =>
  shown === null || shown === before ? after : shown;

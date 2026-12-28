import { hasCoins, Purse, Sheet, type CharacterState } from '@app/dnd5e';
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
});
export type CharacterInput = z.infer<typeof CharacterInput>;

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
  readonly state: CharacterState;
  readonly portrait: Portrait | null;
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

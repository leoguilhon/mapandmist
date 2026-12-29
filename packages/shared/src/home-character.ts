import { Sheet } from '@app/dnd5e';
import { Creation } from '@app/dnd5e/creation';
import { z } from 'zod';
import { CHARACTER_NAME_MAX, type Character, type Portrait } from './character.js';
import type { Looks } from './profile.js';

/** Characters of a person, on no campaign: made, changed and shared away from any table. */

export const GALLERY_PAGE = 24;

export const HomeCharacterInput = z.strictObject({
  name: z.string().trim().min(1).max(CHARACTER_NAME_MAX),
  sheet: Sheet,
});
export type HomeCharacterInput = z.infer<typeof HomeCharacterInput>;

/** One made step by step: the server works the sheet out of what was chosen. */
export const GuidedCharacterInput = z.strictObject({
  name: HomeCharacterInput.shape.name,
  creation: Creation,
});
export type GuidedCharacterInput = z.infer<typeof GuidedCharacterInput>;

/** The whole of one, for its owner. It is always rested, as nobody plays it here. */
export interface HomeCharacter extends Character {
  /** The campaign it was copied from; null for one made here or copied from the gallery. */
  readonly campaignName: string | null;
  /** Whether it still follows the one of the campaign. The first change made here ends that. */
  readonly linked: boolean;
  readonly inGallery: boolean;
}

export const GalleryChoice = z.strictObject({ inGallery: z.boolean() });
export type GalleryChoice = z.infer<typeof GalleryChoice>;

export const GalleryQuery = z.strictObject({
  search: z.string().trim().max(CHARACTER_NAME_MAX).default(''),
  page: z.coerce.number().int().min(0).max(1000).default(0),
});
export type GalleryQuery = z.infer<typeof GalleryQuery>;

/** What anyone may see of a character in the gallery before copying it. */
export interface GalleryCharacter extends Pick<
  Sheet,
  'race' | 'className' | 'level' | 'appearance'
> {
  /** For one that comes with the platform, its look. */
  readonly id: string;
  readonly name: string;
  readonly portrait: Pick<Portrait, 'imageId' | 'faceId'> | null;
  /** Null for one that comes with the platform. */
  readonly by: (Looks & { readonly displayName: string }) | null;
  readonly isOwn: boolean;
}

export interface Gallery {
  /** Those of the ready campaigns, in the language of who asks. Only on the first page. */
  readonly ready: readonly GalleryCharacter[];
  readonly characters: readonly GalleryCharacter[];
  /** Whether there is another page. */
  readonly more: boolean;
}

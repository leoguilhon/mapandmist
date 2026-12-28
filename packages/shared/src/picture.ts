import { SrdId } from '@app/dnd5e';
import { z } from 'zod';

/** Pictures a game master gives to the creatures and items of a campaign. */

export const PICTURE_KINDS = ['creatures', 'items'] as const;
export const PictureKind = z.enum(PICTURE_KINDS);
export type PictureKind = z.infer<typeof PictureKind>;

/** One the game master made by its UUID, or one of the SRD by its name in English. */
export const PictureSubject = z.union([z.uuid(), SrdId]);

/**
 * The ids of the images, by the id of what they show. Players only receive the ones of
 * the items of the SRD: the others would tell what the game master has prepared.
 */
export type Pictures = Readonly<Record<PictureKind, Readonly<Record<string, string>>>>;

import type { Purse, Sheet } from '@app/dnd5e';
import { z } from 'zod';
import { DISPLAY_NAME_MAX } from './account.js';

/** What people tell and show about themselves, to those they play with. */

export const BIO_MAX = 400;
export const SAVED_CHARACTERS_MAX = 50;

/** How someone usually plays. */
export const PLAY_STYLES = ['player', 'gm', 'both'] as const;
export type PlayStyle = (typeof PLAY_STYLES)[number];

/** The color someone has on their profile and around their picture. */
export const ACCENTS = ['cyan', 'violet', 'magenta', 'lime', 'amber', 'ember'] as const;
export type Accent = (typeof ACCENTS)[number];
export const DEFAULT_ACCENT: Accent = 'cyan';

export const ProfileInput = z.strictObject({
  displayName: z.string().trim().min(2).max(DISPLAY_NAME_MAX),
  bio: z.string().trim().max(BIO_MAX),
  /** Null to go by the campaigns they have. */
  playStyle: z.enum(PLAY_STYLES).nullable(),
});
export type ProfileInput = z.infer<typeof ProfileInput>;

export const PreferencesInput = z.strictObject({
  accent: z.enum(ACCENTS),
  /** Whether the people of their campaigns may open their profile. */
  profileShared: z.boolean(),
});
export type PreferencesInput = z.infer<typeof PreferencesInput>;

/** One of the portraits that come with the platform, by its name. */
export const AvatarLook = z.strictObject({ look: z.string().min(1).max(60) });
export type AvatarLook = z.infer<typeof AvatarLook>;

/** How someone looks wherever their name is. */
export interface Looks {
  readonly avatarId: string | null;
  readonly accent: Accent;
}

/**
 * Counted from what is still there: the ones of a deleted campaign go with it. Other
 * people only get what was never secret.
 */
export interface Stats {
  readonly campaignsAsGm: number;
  readonly campaignsAsPlayer: number;
  /** Other people in the same campaigns. */
  readonly companions: number;
  /** Times at the table, told apart by a pause of some hours. */
  readonly sessions: number;
  readonly characters: number;
  readonly savedCharacters: number;
  readonly rolls: number;
  /** How often each face came up in rolls with one d20 that counts, from 1 to 20. */
  readonly d20: readonly number[];
  readonly spells: number;
  /** Null for other people, who do not know what a game master has prepared. */
  readonly maps: number | null;
}

/** What each achievement counts, and how much of it is needed. */
const count = (of: (stats: Stats) => number, goal: number) => ({ of, goal });
export const ACHIEVEMENTS = {
  'first-roll': count(({ rolls }) => rolls, 1),
  adventurer: count(({ campaignsAsPlayer }) => campaignsAsPlayer, 1),
  storyteller: count(({ campaignsAsGm }) => campaignsAsGm, 1),
  'natural-20': count(({ d20 }) => d20[19] ?? 0, 1),
  'natural-1': count(({ d20 }) => d20[0] ?? 0, 1),
  'first-spell': count(({ spells }) => spells, 1),
  'both-sides': count(
    ({ campaignsAsGm, campaignsAsPlayer }) =>
      Math.min(1, campaignsAsGm) + Math.min(1, campaignsAsPlayer),
    2,
  ),
  'hall-of-heroes': count(({ savedCharacters }) => savedCharacters, 1),
  'full-party': count(({ companions }) => companions, 4),
  'many-faces': count(({ characters }) => characters, 3),
  regular: count(({ sessions }) => sessions, 10),
  cartographer: count(({ maps }) => maps ?? 0, 10),
  'lucky-star': count(({ d20 }) => d20[19] ?? 0, 20),
  archmage: count(({ spells }) => spells, 100),
  'dice-storm': count(({ rolls }) => rolls, 500),
  veteran: count(({ sessions }) => sessions, 50),
} as const satisfies Record<string, ReturnType<typeof count>>;
export type Achievement = keyof typeof ACHIEVEMENTS;
/** In the order they are shown, from the first ones most people get. */
export const ACHIEVEMENT_CODES = Object.keys(ACHIEVEMENTS) as Achievement[];

/** The ones these numbers are enough for. */
export function achievedWith(stats: Stats): Achievement[] {
  return ACHIEVEMENT_CODES.filter(
    (code) => ACHIEVEMENTS[code].of(stats) >= ACHIEVEMENTS[code].goal,
  );
}

/** An achievement stays, whatever happens to what it was given for. */
export interface Achieved {
  readonly code: Achievement;
  /** ISO 8601. */
  readonly at: string;
}

type Calling = Pick<Sheet, 'race' | 'className' | 'level'>;

/** A copy of a character on a profile, which outlives the campaign. */
export interface SavedCharacter extends Calling {
  readonly id: string;
  readonly name: string;
  /** Null for one that was not copied from a campaign. */
  readonly campaignName: string | null;
  /** Whether anyone may copy it, for its owner; null for other people. */
  readonly inGallery: boolean | null;
  readonly portrait: { readonly imageId: string; readonly faceId: string } | null;
  /** ISO 8601. */
  readonly savedAt: string;
  /** What they had when they were copied, for their owner; null for other people. */
  readonly owns: { readonly items: number; readonly coins: Purse } | null;
  /**
   * The character it was copied from, for its owner; null once there is none, and for
   * other people.
   */
  readonly origin: {
    readonly characterId: string;
    readonly campaignId: string;
    /** Whether the character has changed since. */
    readonly changed: boolean;
  } | null;
}

/** A character of a campaign that is not on the profile of its owner. */
export interface UnsavedCharacter extends Calling {
  readonly characterId: string;
  readonly campaignId: string;
  readonly name: string;
  readonly campaignName: string;
  readonly faceId: string | null;
}

export interface Profile extends Looks {
  readonly id: string;
  readonly displayName: string;
  readonly bio: string;
  /** What they said or else what their campaigns tell; null without either. */
  readonly playStyle: PlayStyle | null;
  /** ISO 8601. */
  readonly memberSince: string;
  readonly stats: Stats;
  readonly achievements: readonly Achieved[];
  readonly characters: readonly SavedCharacter[];
}

/** What people get about themselves. */
export interface OwnProfile extends Profile {
  /** What they said about how they play, if anything. */
  readonly chosenStyle: PlayStyle | null;
  readonly profileShared: boolean;
  readonly unsaved: readonly UnsavedCharacter[];
}

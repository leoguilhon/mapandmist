import { FORMULA_MAX, parseFormula, type RollResult } from '@app/dice';
import {
  Check,
  ROLL_MODES,
  SPELL_LEVEL_MAX,
  type Ability,
  type KnownSpell,
  type Purse,
  type RollMode,
} from '@app/dnd5e';
import { z } from 'zod';

/** The chat of a campaign, which is also the history of its rolls. */

export const MESSAGE_MAX = 1000;
export const ROLL_LABEL_MAX = 60;
/** How many messages are sent at a time, newest first. */
export const CHAT_PAGE = 50;

/**
 * Who gets a message besides its author and the game master, who gets them all:
 * everyone, nobody else ("gm"), or one player, whom only the game master can choose.
 */
export const Audience = z.union([z.enum(['everyone', 'gm']), z.uuid()]);
export type Audience = z.infer<typeof Audience>;

/** The chat has two sides: what everyone reads, and what is private. */
export const CHAT_SIDES = ['everyone', 'private'] as const;
export type ChatSide = (typeof CHAT_SIDES)[number];

export function sideOf(to: Audience): ChatSide {
  return to === 'everyone' ? 'everyone' : 'private';
}

export const SayMessage = z.strictObject({
  text: z.string().trim().min(1).max(MESSAGE_MAX),
  to: Audience,
});
export type SayMessage = z.infer<typeof SayMessage>;

/** The fastest a hand lets go of dice, in dice widths, or about centimeters, per second. */
export const THROW_SPEED_MAX = 45;
/** The fastest a hand turns them around, in radians per second. */
export const THROW_TWIST_MAX = 20;

/**
 * How dice left someone's hand, for everyone who may see the roll to watch them. It says how
 * they move and nothing of what they show: the server rolls the numbers without looking at it.
 */
export const DiceThrow = z.strictObject({
  /** Tells the dice of one hand apart, so that they do not all move alike. */
  seed: z.int().min(0).max(0xffffffff),
  /** Where, from the left and from the bottom of the table, each side of which counts as 1. */
  x: z.number().min(0).max(1),
  y: z.number().min(0).max(1),
  /** How fast to the right and up. */
  vx: z.number().min(-THROW_SPEED_MAX).max(THROW_SPEED_MAX),
  vy: z.number().min(-THROW_SPEED_MAX).max(THROW_SPEED_MAX),
  /** How far the hand had shaken them, and how fast its path was turning, in radians. */
  turned: z.number().min(0).max(10_000),
  twist: z.number().min(-THROW_TWIST_MAX).max(THROW_TWIST_MAX),
});
export type DiceThrow = z.infer<typeof DiceThrow>;

/** A roll someone typed or put together. */
export const RollMessage = z.strictObject({
  formula: z
    .string()
    .max(FORMULA_MAX)
    .refine((text) => parseFormula(text) !== undefined),
  /** What the roll is for; may be empty. */
  label: z.string().trim().max(ROLL_LABEL_MAX),
  /** The token it is for, which only the game master can say; null for none. */
  tokenId: z.uuid().nullable(),
  mode: z.enum(ROLL_MODES),
  to: Audience,
  /** Left out when nobody threw anything. */
  thrown: DiceThrow.optional(),
});
export type RollMessage = z.infer<typeof RollMessage>;

/** A roll from a sheet: the server takes the numbers from the sheet it has. */
export const CheckMessage = z.strictObject({
  characterId: z.uuid(),
  check: Check,
  mode: z.enum(ROLL_MODES),
  to: Audience,
  thrown: DiceThrow.optional(),
});
export type CheckMessage = z.infer<typeof CheckMessage>;

/** Casting a spell of a character, which tells the table and spends the slot. */
export const CastMessage = z.strictObject({
  characterId: z.uuid(),
  /** Which of the spells the character knows. */
  spellId: z.uuid(),
  /** The level of the slot; null to spend none, as for cantrips and rituals. */
  slot: z.int().min(1).max(SPELL_LEVEL_MAX).nullable(),
  to: Audience,
});
export type CastMessage = z.infer<typeof CastMessage>;

export interface TextContent {
  readonly kind: 'text';
  readonly text: string;
}

export interface RollContent {
  readonly kind: 'roll';
  /** What was typed for it, or the name of the attack; may be empty. */
  readonly label: string;
  /** What of the sheet was rolled; null for a free roll. */
  readonly check: Check | null;
  /** Damage type of an attack; may be empty. */
  readonly note: string;
  readonly mode: RollMode;
  readonly result: RollResult;
}

export interface CastContent {
  readonly kind: 'cast';
  readonly name: string;
  /** As the character has it: the id of one of the SRD, or a copy of any other. */
  readonly spell: KnownSpell['spell'];
  /** The level it was cast at; 0 for a cantrip. */
  readonly level: number;
  /** What to resist it with, if anything. */
  readonly save: { readonly ability: Ability; readonly dc: number } | null;
}

/** How coins were shared. */
export interface CoinShare {
  /** The names of the characters who got some. */
  readonly among: readonly string[];
  readonly each: Purse;
  /** What could not be shared, which the one who shared kept; all zero for nothing. */
  readonly left: Purse;
}

/** Someone took something from the map. */
export interface TakeContent {
  readonly kind: 'take';
  /** The names it had there; none for only coins. */
  readonly names: readonly string[];
  /** What it lay in. */
  readonly from?: string;
  /** All the coins that came with it. */
  readonly coins?: Purse;
  readonly share?: CoinShare;
}

/** Someone put something they had on the map. */
export interface DropContent {
  readonly kind: 'drop';
  /** What it is called there. */
  readonly name: string;
  /** What it lies in. */
  readonly into?: string;
}

/** Someone gave something they had to another character. */
export interface GiveContent {
  readonly kind: 'give';
  readonly name: string;
  /** What their token is called. */
  readonly to: string;
}

/** Someone opened a chest or something like it. */
export interface OpenContent {
  readonly kind: 'open';
  readonly name: string;
}

/** Someone shared coins they had. */
export interface ShareContent {
  readonly kind: 'share';
  readonly coins: Purse;
  readonly share: CoinShare;
}

export interface ChatMessage {
  /** Ordered by time. */
  readonly id: string;
  /** ISO 8601. */
  readonly at: string;
  /** Null when the account no longer exists. */
  readonly authorId: string | null;
  readonly authorName: string;
  /** The character or creature that rolled, cast, opened, took, dropped, gave or shared something. */
  readonly speaker: string | null;
  readonly to: Audience;
  readonly content:
    | TextContent
    | RollContent
    | CastContent
    | OpenContent
    | TakeContent
    | DropContent
    | GiveContent
    | ShareContent;
}

/** A roll whose dice someone threw by hand. */
export interface ThrownRoll {
  readonly message: ChatMessage;
  readonly thrown: DiceThrow;
}

/** Messages in the order they were sent. */
export interface ChatPage {
  readonly messages: readonly ChatMessage[];
  /** Whether there are earlier ones. */
  readonly more: boolean;
}

/** Each side has its own history, so what is said to everyone does not bury the private one. */
export type Chat = Readonly<Record<ChatSide, ChatPage>>;

import { LANGUAGES, type Language } from '@app/dnd5e';
import { z } from 'zod';
import type { Looks } from './profile.js';
import type { CampaignMember, CampaignRole, CoverBiome, RuleSystem } from './campaign.js';

export const TABLE_NAME_MAX = 60;
export const TABLE_DESCRIPTION_MAX = 600;
export const TABLE_SEATS_MAX = 20;
export const TABLE_SEATS_DEFAULT = 5;
export const TABLE_SEARCH_MAX = 60;
export const REQUEST_MESSAGE_MAX = 300;
/** How many answers someone may wait for at the same time. */
export const WAITING_REQUESTS_MAX = 20;

/**
 * Who may join without an invite. A private table is only for who has the link; an open
 * one is in the list of public tables, and anyone takes a seat while there is one; a
 * closed one is in the list too, but its owner or game master accepts who asks to join.
 */
export const TABLE_ACCESS = ['private', 'open', 'closed'] as const;
export type TableAccess = (typeof TABLE_ACCESS)[number];

/** A table as a group of people; what goes on while they play is in `table.ts`. */
export const TableInput = z.strictObject({
  name: z.string().trim().min(1).max(TABLE_NAME_MAX),
  description: z.string().trim().max(TABLE_DESCRIPTION_MAX),
  access: z.enum(TABLE_ACCESS),
  /** How many players fit. The game master takes no seat. */
  seats: z.int().min(1).max(TABLE_SEATS_MAX),
  /** What the group speaks. */
  language: z.enum(LANGUAGES),
});
export type TableInput = z.infer<typeof TableInput>;

/** What a table plays: a campaign of its game master, or nothing for now. */
export const TableCampaignInput = z.strictObject({ campaignId: z.uuid().nullable() });
export type TableCampaignInput = z.infer<typeof TableCampaignInput>;

export const NewTableInput = z.strictObject({ ...TableInput.shape, ...TableCampaignInput.shape });
export type NewTableInput = z.infer<typeof NewTableInput>;

/** Asking to join a closed table. The message is optional. */
export const JoinRequestInput = z.strictObject({
  message: z.string().trim().max(REQUEST_MESSAGE_MAX),
});
export type JoinRequestInput = z.infer<typeof JoinRequestInput>;

export const JoinAnswerInput = z.strictObject({ accept: z.boolean() });
export type JoinAnswerInput = z.infer<typeof JoinAnswerInput>;

/** Who takes care of the table and who runs its games, which may be the same person. */
export const RolesInput = z.strictObject({
  ownerId: z.uuid(),
  gameMasterId: z.uuid(),
  /**
   * Whether an owner who stops being the game master takes along a copy of the campaigns
   * they brought. When someone else stops, they always get one.
   */
  keepCopy: z.boolean(),
});
export type RolesInput = z.infer<typeof RolesInput>;

/** Leaving a table or removing someone, as the address carries it. */
export const LeaveQuery = z.strictObject({
  /** A game master who leaves takes along a copy of the campaigns they brought. */
  keepCopy: z.literal('1').optional(),
});
export type LeaveQuery = z.infer<typeof LeaveQuery>;

/** Someone who waits for an answer, as those who may give it see them. */
export interface JoinRequest extends Looks {
  readonly userId: string;
  readonly displayName: string;
  readonly message: string;
  /** Whether their profile can be opened. */
  readonly profileShared: boolean;
}

/** A request, as who made it sees it. */
export interface OwnRequest {
  readonly tableId: string;
  readonly tableName: string;
  /** Null while it waits. */
  readonly answer: 'accepted' | 'refused' | null;
  /** Whether the page of the table opens for them. */
  readonly isReachable: boolean;
}

/** What anyone at the table may know of a campaign. */
export interface CampaignCard {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly system: RuleSystem;
  readonly coverBiome: CoverBiome;
  readonly coverSeed: number;
  /** The picture in place of the generated cover, or null for that one. */
  readonly coverId: string | null;
}

export interface TableSummary {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  /** The role of the person asking, and whether the table is theirs. */
  readonly role: CampaignRole;
  readonly isOwner: boolean;
  readonly memberCount: number;
  readonly access: TableAccess;
  readonly language: Language;
  readonly seats: number;
  /** Seats without a player. */
  readonly openSeats: number;
  /** How many people wait for an answer. Only who may give it knows. */
  readonly waiting?: number;
  /** What it plays now. */
  readonly campaign: CampaignCard | null;
}

export interface TableDetail extends TableSummary {
  readonly ownerId: string;
  readonly members: readonly CampaignMember[];
  /** The code of the invite link, or null without one. Only who may invite receives it. */
  readonly inviteCode?: string | null;
  /** The campaigns it keeps for later. Only the game master knows of them. */
  readonly kept?: readonly CampaignCard[];
  /** Who asked to join, first come first. Only who may answer receives it. */
  readonly requests?: readonly JoinRequest[];
  /** Whether the person asking brought campaigns here and runs them, so they may take a copy. */
  readonly mayKeepCopy: boolean;
}

/** What is asked of the list of public tables, as the address carries it. */
export const PublicTablesQuery = z.strictObject({
  search: z.string().trim().max(TABLE_SEARCH_MAX).default(''),
  language: z.enum(LANGUAGES).optional(),
  /** How one joins: right away or by asking. */
  access: z.enum(['open', 'closed']).optional(),
  /** Only tables with a seat left. */
  free: z.literal('1').optional(),
  page: z.coerce.number().int().min(0).max(1000).default(0),
});
export type PublicTablesQuery = z.infer<typeof PublicTablesQuery>;

/** What of a campaign is told to people outside its table. */
export type CampaignTeaser = Omit<CampaignCard, 'id' | 'description'>;

/** What anyone may know of a public table: nothing of its players or of what they play. */
export interface PublicTable {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly language: Language;
  readonly access: Exclude<TableAccess, 'private'>;
  readonly gameMaster: Looks & { readonly displayName: string };
  readonly campaign: CampaignTeaser | null;
  readonly seats: number;
  readonly openSeats: number;
  /** The game master and at least one player are there right now. */
  readonly isLive: boolean;
  /** What the person asking is to it. Someone refused or removed needs an invite. */
  readonly standing: 'member' | 'waiting' | 'refused' | 'outside';
}

export interface PublicTables {
  readonly tables: readonly PublicTable[];
  /** Whether there is another page. */
  readonly more: boolean;
}

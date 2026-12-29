import type { CampaignTeaser } from './group.js';

/** What anyone holding an invite link learns before joining. */
export interface InvitePreview {
  readonly tableName: string;
  readonly gameMaster: string;
  /** What the table plays, if it has chosen. */
  readonly campaign: CampaignTeaser | null;
  /** Whether every seat is taken. */
  readonly isFull: boolean;
}

export interface JoinedTable {
  readonly tableId: string;
}

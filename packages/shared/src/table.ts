import {
  ViewMessage,
  type Board,
  type DropMessage,
  type HealthMessage,
  type MoveMessage,
  type OpenMessage,
  type SceneList,
  type TakeMessage,
  type Token,
  type TokenMoved,
} from './board.js';
import type { Character, Hero, PartyMember, ShareMessage } from './character.js';
import type {
  CastMessage,
  ChatMessage,
  Chat,
  CheckMessage,
  RollMessage,
  SayMessage,
  ThrownRoll,
} from './chat.js';
import type { Combat, CombatMessage } from './combat.js';
import type { Creature } from './creature.js';
import type { ErrorCode } from './errors.js';
import type { CampaignItem } from './item.js';
import type { Pictures } from './picture.js';
import type { StoryPage } from './story.js';

/** The live room of a campaign: who is there now, the board and what changed. */
export const TABLE_ROOM = 'table';

/** Messages from the server to the people at a table. */
export interface TableMessages {
  /** The ids of everyone with the campaign open, sent whenever it changes. */
  readonly online: readonly string[];
  /** The campaign or its group changed: ask the API for it again. */
  readonly changed: null;
  /** Everything this person sees on the table, sent whenever anything but a position changes. */
  readonly board: Board | null;
  /** A token moved. */
  readonly moved: TokenMoved;
  /** A token changed or came out of the fog, or null when it went into it. */
  readonly token: { readonly id: string; readonly token: Token | null };
  /** The fight on the board changed, or ended with null. */
  readonly combat: Combat | null;
  /** Only to the game master. */
  readonly scenes: SceneList;
  /** The latest messages this person may read, sent once when they sit down. */
  readonly chat: Chat;
  /** Someone wrote or rolled. */
  readonly said: ChatMessage;
  /** The same for a roll thrown by hand, in place of `said` and only to those who may read it. */
  readonly thrown: ThrownRoll;
  /** What this person last asked for was not done. */
  readonly refused: ErrorCode;
  /** Every character this person may open. */
  readonly characters: readonly Character[];
  /** One character changed; null when it is gone or no longer theirs to open. */
  readonly character: { readonly id: string; readonly character: Character | null };
  /** The characters of the players, by name, for everyone to share with. */
  readonly party: readonly PartyMember[];
  /** The characters offered to the players, for everyone to choose from. */
  readonly heroes: readonly Hero[];
  /** Every creature made for the campaign; only to the game master, like the next one. */
  readonly creatures: readonly Creature[];
  /** One creature changed; null when it is gone. */
  readonly creature: { readonly id: string; readonly creature: Creature | null };
  /** Every item made for the campaign; only to the game master, like the next one. */
  readonly items: readonly CampaignItem[];
  /** One item changed; null when it is gone. */
  readonly item: { readonly id: string; readonly item: CampaignItem | null };
  /** Every picture of a creature or an item this person may see, sent whenever one changes. */
  readonly pictures: Pictures;
  /** The whole story in its order; only to the game master, like the next one. */
  readonly story: readonly StoryPage[];
  /** One page changed. */
  readonly page: StoryPage;
}

/** Messages from the people at a table to the server. */
export interface TableRequests {
  readonly move: MoveMessage;
  /** Only from the game master. */
  readonly view: ViewMessage;
  readonly say: SayMessage;
  readonly roll: RollMessage;
  readonly check: CheckMessage;
  readonly cast: CastMessage;
  readonly combat: CombatMessage;
  readonly open: OpenMessage;
  readonly take: TakeMessage;
  readonly drop: DropMessage;
  readonly share: ShareMessage;
  /** Only from the game master. */
  readonly health: HealthMessage;
}

/** More messages than this in a second close the connection; dragging sends about 20. */
export const TABLE_REQUESTS_PER_SECOND = 60;

/** Closes the connection of someone who no longer has a place at the table. */
export const TABLE_CLOSED = 4403;
/** Someone's role changed: the client comes back and is seated again with the new one. */
export const TABLE_ROLE_CHANGED = 4404;

/** Asking for a place; a game master who comes back goes on with the scene they had. */
export const SeatInput = ViewMessage;
export type SeatInput = ViewMessage;

/** A place the server reserved; the client only passes it on to connect. */
export interface TableSeat {
  readonly name: string;
  readonly roomId: string;
  readonly sessionId: string;
  readonly processId: string;
}

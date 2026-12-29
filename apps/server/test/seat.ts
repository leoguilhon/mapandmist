import { Client, type Room } from '@colyseus/sdk';
import type {
  Board,
  CampaignItem,
  Character,
  ChatMessage,
  Chat,
  Combat,
  Creature,
  ErrorCode,
  Hero,
  PartyMember,
  Pictures,
  SceneList,
  StoryPage,
  TableMessages,
  TableSeat,
  ThrownRoll,
  TokenMoved,
} from '@app/shared';
import { expect } from 'vitest';
import type { Api, Person } from './api.js';

export async function reserve(
  api: Api,
  person: Person,
  campaignId: string,
  sceneId: string | null = null,
): Promise<TableSeat> {
  const reply = await api.call<TableSeat>('POST', `/campaigns/${campaignId}/seat`, {
    body: { sceneId },
    cookie: person.cookie,
  });
  expect(reply.status).toBe(201);
  return reply.body;
}

export function connect(api: Api, seat: TableSeat, cookie: string | undefined): Promise<Room> {
  const client = new Client(api.origin, { headers: cookie ? { cookie } : {} });
  return client.consumeSeatReservation(seat as never);
}

interface Told {
  online: string[];
  changes: number;
  closed: number | undefined;
  /** The last board; undefined until the first one arrives. */
  board: Board | null | undefined;
  /** How many boards arrived. */
  boards: number;
  moves: TokenMoved[];
  /** Tokens that came out of the fog or went into it. */
  sights: TableMessages['token'][];
  /** The last fight, from the board or after it; undefined until the first board. */
  combat: Combat | null | undefined;
  scenes: SceneList | undefined;
  /** The latest messages when sitting down; undefined until they arrive. */
  chat: Chat | undefined;
  said: ChatMessage[];
  /** Rolls that came with the way their dice were thrown. */
  thrown: ThrownRoll[];
  refused: ErrorCode[];
  characters: readonly Character[] | undefined;
  /** Every change of a single character. */
  sheets: TableMessages['character'][];
  /** The characters of the players; undefined until they arrive. */
  party: readonly PartyMember[] | undefined;
  /** The characters to choose from; undefined until they arrive. */
  heroes: readonly Hero[] | undefined;
  /** The creatures of the campaign; undefined for those who do not get them. */
  creatures: readonly Creature[] | undefined;
  /** Every change of a single creature. */
  creatureChanges: TableMessages['creature'][];
  /** The items of the campaign; undefined for those who do not get them. */
  items: readonly CampaignItem[] | undefined;
  /** Every change of a single item. */
  itemChanges: TableMessages['item'][];
  /** What creatures and items look like, as far as this person knows. */
  pictures: Pictures | undefined;
  /** The story; undefined for those who do not get it. */
  story: readonly StoryPage[] | undefined;
  /** Every change of a single page. */
  pageChanges: StoryPage[];
}

/** Someone with the campaign open, and what they were told so far. */
export async function sit(
  api: Api,
  person: Person,
  campaignId: string,
  viewing: string | null = null,
) {
  const seat = await reserve(api, person, campaignId, viewing);
  const room = await connect(api, seat, person.cookie);
  room.reconnection.enabled = false;
  const told: Told = {
    online: [],
    changes: 0,
    closed: undefined,
    board: undefined,
    boards: 0,
    moves: [],
    sights: [],
    combat: undefined,
    scenes: undefined,
    chat: undefined,
    said: [],
    thrown: [],
    refused: [],
    characters: undefined,
    sheets: [],
    party: undefined,
    heroes: undefined,
    creatures: undefined,
    creatureChanges: [],
    items: undefined,
    itemChanges: [],
    pictures: undefined,
    story: undefined,
    pageChanges: [],
  };
  room.onMessage('online', (ids: string[]) => (told.online = ids));
  room.onMessage('changed', () => (told.changes += 1));
  room.onMessage('board', (board: Board | null) => {
    told.board = board;
    told.boards += 1;
    told.combat = board?.combat ?? null;
  });
  room.onMessage('token', (change: TableMessages['token']) => told.sights.push(change));
  room.onMessage('combat', (combat: Combat | null) => (told.combat = combat));
  room.onMessage('moved', (move: TokenMoved) => told.moves.push(move));
  room.onMessage('scenes', (scenes: SceneList) => (told.scenes = scenes));
  room.onMessage('chat', (chat: Chat) => (told.chat = chat));
  room.onMessage('said', (message: ChatMessage) => told.said.push(message));
  room.onMessage('thrown', (roll: ThrownRoll) => told.thrown.push(roll));
  room.onMessage('refused', (code: ErrorCode) => told.refused.push(code));
  room.onMessage('characters', (list: Character[]) => (told.characters = list));
  room.onMessage('character', (change: TableMessages['character']) => told.sheets.push(change));
  room.onMessage('party', (party: PartyMember[]) => (told.party = party));
  room.onMessage('heroes', (heroes: Hero[]) => (told.heroes = heroes));
  room.onMessage('creatures', (list: Creature[]) => (told.creatures = list));
  room.onMessage('creature', (change: TableMessages['creature']) =>
    told.creatureChanges.push(change),
  );
  room.onMessage('items', (list: CampaignItem[]) => (told.items = list));
  room.onMessage('item', (change: TableMessages['item']) => told.itemChanges.push(change));
  room.onMessage('pictures', (pictures: Pictures) => (told.pictures = pictures));
  room.onMessage('story', (pages: StoryPage[]) => (told.story = pages));
  room.onMessage('page', (page: StoryPage) => told.pageChanges.push(page));
  room.onLeave((code) => (told.closed = code));
  return { room, told };
}

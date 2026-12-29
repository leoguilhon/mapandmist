import { Client, type Room } from '@colyseus/sdk';
import { TABLE_CLOSED, type TableMessages, type TableRequests } from '@app/shared';
import { api, ApiError } from '../api.js';

const FIRST_RETRY_MS = 1000;
const LONGEST_RETRY_MS = 15_000;

export interface TableListener {
  /** Who is there now; undefined while the connection is lost. */
  readonly onOnline: (userIds: readonly string[] | undefined) => void;
  /** The campaign changed, or may have while the connection was lost. */
  readonly onChanged: () => void;
  readonly onBoard: (board: TableMessages['board']) => void;
  readonly onMoved: (move: TableMessages['moved']) => void;
  readonly onToken: (change: TableMessages['token']) => void;
  readonly onCombat: (combat: TableMessages['combat']) => void;
  readonly onScenes: (scenes: TableMessages['scenes']) => void;
  readonly onChat: (chat: TableMessages['chat']) => void;
  readonly onSaid: (message: TableMessages['said']) => void;
  readonly onThrown: (roll: TableMessages['thrown']) => void;
  readonly onRefused: (code: TableMessages['refused']) => void;
  readonly onCharacters: (characters: TableMessages['characters']) => void;
  readonly onCharacter: (change: TableMessages['character']) => void;
  readonly onParty: (party: TableMessages['party']) => void;
  readonly onHeroes: (heroes: TableMessages['heroes']) => void;
  readonly onCreatures: (creatures: TableMessages['creatures']) => void;
  readonly onCreature: (change: TableMessages['creature']) => void;
  readonly onItems: (items: TableMessages['items']) => void;
  readonly onItem: (change: TableMessages['item']) => void;
  readonly onPictures: (pictures: TableMessages['pictures']) => void;
  readonly onStory: (story: TableMessages['story']) => void;
  readonly onPage: (page: TableMessages['page']) => void;
}

export interface TableConnection {
  /** Lost while there is no connection; the board comes again with the next one. */
  readonly move: (move: TableRequests['move']) => void;
  /** Kept when the connection comes back. */
  readonly view: (sceneId: string | null) => void;
  /** False when there is no connection to send it through. */
  readonly send: <Type extends Exclude<keyof TableRequests, 'move' | 'view'>>(
    type: Type,
    message: TableRequests[Type],
  ) => boolean;
  readonly leave: () => void;
}

/**
 * Takes a seat at the campaign's live table and keeps it, coming back with a new
 * seat whenever the connection drops.
 */
export function joinTable(campaignId: string, listener: TableListener): TableConnection {
  // On the page's own origin, so the session cookie goes along.
  const client = new Client(`${window.location.origin}/rooms`);
  let left = false;
  let wasConnected = false;
  let failures = 0;
  let retry: ReturnType<typeof setTimeout> | undefined;
  let current: Room | undefined;
  let viewing: string | null = null;

  const leaveRoom = (room: Room) => void room.leave().catch(() => undefined);

  function send<Type extends keyof TableRequests>(
    type: Type,
    message: TableRequests[Type],
  ): boolean {
    current?.send(type, message);
    return current !== undefined;
  }

  async function connect(): Promise<void> {
    const seat = await api.takeSeat(campaignId, { sceneId: viewing });
    if (left) return;
    const room = await client.consumeSeatReservation(seat as never);
    // A lost connection needs a new seat, which only the API gives.
    room.reconnection.enabled = false;
    if (left) return leaveRoom(room);

    function on<Type extends keyof TableMessages>(
      type: Type,
      handle: (message: TableMessages[Type]) => void,
    ): void {
      room.onMessage(type, (message: TableMessages[Type]) => {
        if (!left) handle(message);
      });
    }
    on('online', listener.onOnline);
    on('changed', listener.onChanged);
    on('board', listener.onBoard);
    on('moved', listener.onMoved);
    on('token', listener.onToken);
    on('combat', listener.onCombat);
    on('scenes', listener.onScenes);
    on('chat', listener.onChat);
    on('said', listener.onSaid);
    on('thrown', listener.onThrown);
    on('refused', listener.onRefused);
    on('characters', listener.onCharacters);
    on('character', listener.onCharacter);
    on('party', listener.onParty);
    on('heroes', listener.onHeroes);
    on('creatures', listener.onCreatures);
    on('creature', listener.onCreature);
    on('items', listener.onItems);
    on('item', listener.onItem);
    on('pictures', listener.onPictures);
    on('story', listener.onStory);
    on('page', listener.onPage);
    room.onLeave((code) => {
      current = undefined;
      if (left) return;
      listener.onOnline(undefined);
      // Closed on purpose: the campaign page finds out why.
      if (code === TABLE_CLOSED) listener.onChanged();
      else tryAgain();
    });
    current = room;
    failures = 0;
    if (wasConnected) listener.onChanged();
    wasConnected = true;
  }

  function start(): void {
    connect().catch((error: unknown) => {
      if (left) return;
      const refused = error instanceof ApiError && error.code !== 'server-error';
      if (refused) listener.onChanged();
      else tryAgain();
    });
  }

  function tryAgain(): void {
    const wait = Math.min(LONGEST_RETRY_MS, FIRST_RETRY_MS * 2 ** failures);
    failures += 1;
    // Spread out, so a restarted server does not get everyone at once.
    retry = setTimeout(start, wait * (0.75 + Math.random() * 0.5));
  }

  start();
  return {
    move: (move) => void send('move', move),
    view: (sceneId) => {
      viewing = sceneId;
      send('view', { sceneId });
    },
    send,
    leave: () => {
      left = true;
      clearTimeout(retry);
      if (current) leaveRoom(current);
    },
  };
}

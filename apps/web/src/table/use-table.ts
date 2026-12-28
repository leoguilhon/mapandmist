import type {
  Board,
  CampaignItem,
  Character,
  ChatMessage,
  ChatPage,
  Creature,
  ErrorCode,
  PartyMember,
  Pictures,
  SceneList,
  StoryPage,
  TableMessages,
  TableRequests,
  TokenMoved,
} from '@app/shared';
import { useCallback, useEffect, useEffectEvent, useRef, useState } from 'react';
import { api } from '../api.js';
import { byName } from '../language.js';
import { joinTable, type TableConnection } from './connection.js';

export interface TablePresence {
  /** The ids of everyone with the campaign open; undefined while that is unknown. */
  readonly online: ReadonlySet<string> | undefined;
  /** True after a connection was lost, until it is back. */
  readonly reconnecting: boolean;
}

export interface Table extends TablePresence {
  /** Null when there is no map to see; undefined until that is known. */
  readonly board: Board | null | undefined;
  /** Only for the game master. */
  readonly scenes: SceneList | undefined;
  readonly move: (move: TableRequests['move']) => void;
  readonly view: (sceneId: string) => void;
  /** Undefined until the first messages arrive. */
  readonly chat: ChatPage | undefined;
  readonly loadEarlier: () => Promise<void>;
  /** The characters this person may open, by name; undefined until they arrive. */
  readonly characters: readonly Character[] | undefined;
  /** The characters of the players, by name. */
  readonly party: readonly PartyMember[];
  /** The creatures made for the campaign, by name; only for the game master. */
  readonly creatures: readonly Creature[] | undefined;
  /** The items made for the campaign; only for the game master. */
  readonly items: readonly CampaignItem[] | undefined;
  /** The pictures of creatures and items, as far as this person may see them. */
  readonly pictures: Pictures | undefined;
  /** The pages of the story, in their order; only for the game master. */
  readonly story: readonly StoryPage[] | undefined;
  /** Writes, rolls, acts in a fight, takes something and so on; false when there is no connection. */
  readonly send: TableConnection['send'];
}

interface TableEvents {
  readonly onChanged: () => void;
  /** Called in the order things happened, which the state above cannot promise. */
  readonly onBoard?: (board: Board | null) => void;
  readonly onMoved?: (move: TokenMoved) => void;
  readonly onToken?: (change: TableMessages['token']) => void;
  readonly onSaid?: (message: ChatMessage) => void;
  /** The server did not do what was asked last. */
  readonly onRefused?: (code: ErrorCode) => void;
}

const CONNECTING: TablePresence = { online: undefined, reconnecting: false };

/** Sits at the campaign's live table while the component is on screen. */
export function useTable(campaignId: string, events: TableEvents): Table {
  const [presence, setPresence] = useState(CONNECTING);
  const [board, setBoard] = useState<Board | null>();
  const [scenes, setScenes] = useState<SceneList>();
  const [chat, setChat] = useState<ChatPage>();
  const [characters, setCharacters] = useState<readonly Character[]>();
  const [party, setParty] = useState<readonly PartyMember[]>([]);
  const [creatures, setCreatures] = useState<readonly Creature[]>();
  const [items, setItems] = useState<readonly CampaignItem[]>();
  const [pictures, setPictures] = useState<Pictures>();
  const [story, setStory] = useState<readonly StoryPage[]>();
  const connection = useRef<TableConnection>(undefined);
  const handleChanged = useEffectEvent(events.onChanged);
  const handleBoard = useEffectEvent((next: Board | null) => events.onBoard?.(next));
  const handleMoved = useEffectEvent((move: TokenMoved) => events.onMoved?.(move));
  const handleToken = useEffectEvent((change: TableMessages['token']) => events.onToken?.(change));
  const handleSaid = useEffectEvent((message: ChatMessage) => events.onSaid?.(message));
  const handleRefused = useEffectEvent((code: ErrorCode) => events.onRefused?.(code));

  useEffect(() => {
    const joined = joinTable(campaignId, {
      onOnline: (userIds) =>
        setPresence({
          online: userIds && new Set(userIds),
          reconnecting: userIds === undefined,
        }),
      onChanged: () => handleChanged(),
      onBoard: (next) => {
        handleBoard(next);
        setBoard(next);
      },
      onMoved: (move) => handleMoved(move),
      onToken: (change) => {
        handleToken(change);
        setBoard((current) => current && { ...current, tokens: withToken(current, change) });
      },
      onCombat: (combat) => setBoard((current) => current && { ...current, combat }),
      onScenes: setScenes,
      onChat: setChat,
      onSaid: (message) => {
        setChat((page) => page && { ...page, messages: [...page.messages, message] });
        handleSaid(message);
      },
      onRefused: (code) => handleRefused(code),
      onCharacters: setCharacters,
      onCharacter: ({ id, character }) => setCharacters((list) => withChange(list, id, character)),
      onParty: (members) => setParty(members.toSorted(byName)),
      onCreatures: setCreatures,
      onCreature: ({ id, creature }) => setCreatures((list) => withChange(list, id, creature)),
      onItems: setItems,
      onItem: ({ id, item }) =>
        setItems((list = []) => {
          const others = list.filter((other) => other.id !== id);
          return item ? [...others, item] : others;
        }),
      onPictures: setPictures,
      onStory: setStory,
      onPage: (page) =>
        setStory((pages) => pages?.map((other) => (other.id === page.id ? page : other))),
    });
    connection.current = joined;
    return () => joined.leave();
  }, [campaignId]);

  const move = useCallback((next: TableRequests['move']) => connection.current?.move(next), []);
  const view = useCallback((sceneId: string) => connection.current?.view(sceneId), []);
  const send = useCallback<TableConnection['send']>(
    (type, message) => connection.current?.send(type, message) ?? false,
    [],
  );
  const first = chat?.messages[0]?.id;
  const loadEarlier = async () => {
    if (!first) return;
    const { messages, more } = await api.earlierMessages(campaignId, first);
    setChat((page) =>
      // Unless a new connection brought other messages in the meantime.
      page?.messages[0]?.id === first ? { messages: [...messages, ...page.messages], more } : page,
    );
  };
  return {
    ...presence,
    ...{ board, scenes, move, view, chat, loadEarlier, characters, party },
    ...{ creatures, items, pictures, story, send },
  };
}

function withToken({ tokens }: Board, { id, token }: TableMessages['token']) {
  if (!token) return tokens.filter((other) => other.id !== id);
  // One that only changed keeps its place in the drawing order.
  const isNew = !tokens.some((other) => other.id === id);
  return isNew ? [...tokens, token] : tokens.map((other) => (other.id === id ? token : other));
}

/** A list by name after one of its items changed or, with null, went away. */
function withChange<Item extends { readonly id: string; readonly name: string }>(
  list: readonly Item[] = [],
  id: string,
  item: Item | null,
): readonly Item[] {
  const others = list.filter((other) => other.id !== id);
  return item ? [...others, item].sort(byName) : others;
}

import {
  sideOf,
  type Board,
  type CampaignItem,
  type Character,
  type Chat,
  type ChatMessage,
  type ChatSide,
  type Creature,
  type ErrorCode,
  type Hero,
  type PartyMember,
  type Pictures,
  type SceneList,
  type StoryPage,
  type TableMessages,
  type TableRequests,
  type ThrownRoll,
  type TokenMoved,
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
  readonly chat: Chat | undefined;
  readonly loadEarlier: (side: ChatSide) => Promise<void>;
  /** Rolls whose dice are still in the air; they are not in the chat yet, to give nothing away. */
  readonly rolling: readonly ThrownRoll[];
  /** The dice of such a message lie still: now it is said. */
  readonly settle: (messageId: string) => void;
  /** The characters this person may open, by name; undefined until they arrive. */
  readonly characters: readonly Character[] | undefined;
  /** The characters of the players, by name. */
  readonly party: readonly PartyMember[];
  /** The characters to choose from, taken or not; undefined until they arrive. */
  readonly heroes: readonly Hero[] | undefined;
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

/** Sits at the campaign's live table while the component is on screen; without one, waits. */
export function useTable(campaignId: string | null, events: TableEvents): Table {
  const [presence, setPresence] = useState(CONNECTING);
  const [board, setBoard] = useState<Board | null>();
  const [scenes, setScenes] = useState<SceneList>();
  const [chat, setChat] = useState<Chat>();
  const [rolling, setRolling] = useState<readonly ThrownRoll[]>([]);
  const [characters, setCharacters] = useState<readonly Character[]>();
  const [party, setParty] = useState<readonly PartyMember[]>([]);
  const [heroes, setHeroes] = useState<readonly Hero[]>();
  const [creatures, setCreatures] = useState<readonly Creature[]>();
  const [items, setItems] = useState<readonly CampaignItem[]>();
  const [pictures, setPictures] = useState<Pictures>();
  const [story, setStory] = useState<readonly StoryPage[]>();
  const connection = useRef<TableConnection>(undefined);
  const settling = useRef<(messageId: string) => void>(undefined);
  const handleChanged = useEffectEvent(events.onChanged);
  const handleBoard = useEffectEvent((next: Board | null) => events.onBoard?.(next));
  const handleMoved = useEffectEvent((move: TokenMoved) => events.onMoved?.(move));
  const handleToken = useEffectEvent((change: TableMessages['token']) => events.onToken?.(change));
  const handleSaid = useEffectEvent((message: ChatMessage) => events.onSaid?.(message));
  const handleRefused = useEffectEvent((code: ErrorCode) => events.onRefused?.(code));

  useEffect(() => {
    if (!campaignId) return;
    const hear = (message: ChatMessage) => {
      const side = sideOf(message.to);
      // After a new connection the history may have it already.
      setChat((all) =>
        !all || all[side].messages.some(({ id }) => id === message.id)
          ? all
          : { ...all, [side]: { ...all[side], messages: [...all[side].messages, message] } },
      );
      handleSaid(message);
    };
    const inTheAir = new Map<string, ChatMessage>();
    settling.current = (id) => {
      const message = inTheAir.get(id);
      if (!message) return;
      inTheAir.delete(id);
      setRolling((rolls) => rolls.filter((roll) => roll.message.id !== id));
      hear(message);
    };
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
      onSaid: hear,
      onThrown: (roll) => {
        inTheAir.set(roll.message.id, roll.message);
        setRolling((rolls) => [...rolls, roll]);
      },
      onRefused: (code) => handleRefused(code),
      onCharacters: setCharacters,
      onCharacter: ({ id, character }) => setCharacters((list) => withChange(list, id, character)),
      onParty: (members) => setParty(members.toSorted(byName)),
      onHeroes: setHeroes,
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
  const settle = useCallback((messageId: string) => settling.current?.(messageId), []);
  const loadEarlier = async (side: ChatSide) => {
    const first = chat?.[side].messages[0]?.id;
    if (!first || !campaignId) return;
    const { messages, more } = await api.earlierMessages(campaignId, side, first);
    setChat((all) =>
      // Unless a new connection brought other messages in the meantime.
      all?.[side].messages[0]?.id === first
        ? { ...all, [side]: { messages: [...messages, ...all[side].messages], more } }
        : all,
    );
  };
  return {
    ...presence,
    ...{ board, scenes, move, view, chat, loadEarlier, characters, party, heroes },
    ...{ creatures, items, pictures, story, send, rolling, settle },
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

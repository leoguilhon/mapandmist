import { CHAT_SIDES, sideOf, type Audience, type CampaignDetail, type ChatSide } from '@app/shared';
import { useState } from 'react';

type BySide<Value> = Readonly<Record<ChatSide, Value>>;

/** The side of the chat on screen, and what is kept apart for each of them. */
export interface ChatSides {
  readonly side: ChatSide;
  /** Changes only when someone asks for it, never below what they are writing. */
  readonly show: (side: ChatSide) => void;
  /** Who gets what is written on this side. */
  readonly audience: Audience;
  readonly setAudience: (to: Audience) => void;
  readonly draft: string;
  readonly setDraft: (draft: string) => void;
  /** How many messages of others arrived on each side while it was not on screen. */
  readonly unread: BySide<number>;
  readonly addUnread: (side: ChatSide) => void;
}

/** What was chosen, unless it was a player who left: that must not reach everyone instead. */
export function knownAudience(to: Audience, { members }: Pick<CampaignDetail, 'members'>) {
  const isKnown = sideOf(to) === 'everyone' || members.some(({ userId }) => userId === to);
  return isKnown ? to : 'gm';
}

export function useChatSides(campaign: CampaignDetail): ChatSides {
  const [side, setSide] = useState<ChatSide>('everyone');
  const [secretTo, setSecretTo] = useState<Audience>('gm');
  const [drafts, setDrafts] = useState<BySide<string>>({ everyone: '', private: '' });
  const [unread, setUnread] = useState<BySide<number>>({ everyone: 0, private: 0 });
  return {
    side,
    show: (next) => {
      setSide(next);
      setUnread((counts) => ({ ...counts, [next]: 0 }));
    },
    audience: side === 'everyone' ? 'everyone' : knownAudience(secretTo, campaign),
    setAudience: setSecretTo,
    draft: drafts[side],
    setDraft: (draft) => setDrafts((others) => ({ ...others, [side]: draft })),
    unread,
    addUnread: (where) => setUnread((counts) => ({ ...counts, [where]: counts[where] + 1 })),
  };
}

export function allUnread(unread: BySide<number>): number {
  return CHAT_SIDES.reduce((count, side) => count + unread[side], 0);
}

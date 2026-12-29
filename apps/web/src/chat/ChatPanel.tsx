import type { Spell } from '@app/dnd5e';
import {
  CHAT_SIDES,
  MESSAGE_MAX,
  type CampaignDetail,
  type Chat,
  type ChatSide,
} from '@app/shared';
import { Lock, SendHorizontal, UsersRound } from 'lucide-react';
import { useRef, useState } from 'react';
import { copy } from '../copy.js';
import { Loading } from '../ui/Notice.js';
import { useSubmit } from '../ui/use-submit.js';
import { addDie, parseCommand } from './command.js';
import { Message } from './Message.js';
import { RollOptions } from './RollOptions.js';
import type { ChatSides } from './use-chat-sides.js';
import type { Rolls } from './use-rolls.js';

const text = copy.chat;
const DICE = [4, 6, 8, 10, 12, 20, 100];
const ICONS = { everyone: UsersRound, private: Lock };

interface ChatPanelProps {
  readonly campaign: CampaignDetail;
  readonly chat: Chat | undefined;
  readonly loadEarlier: (side: ChatSide) => Promise<void>;
  /** For the text of the spells that were cast. */
  readonly findSpell: (id: string) => Spell | undefined;
  readonly rolls: Rolls;
  readonly connected: boolean;
  /** Kept outside, so closing the panel does not lose what was typed. */
  readonly sides: ChatSides;
}

/**
 * The conversation of the table with its rolls, and the place to write and roll. The side that
 * is open says both what one reads and who gets what one writes.
 */
export function ChatPanel({
  campaign,
  chat,
  loadEarlier,
  findSpell,
  rolls,
  connected,
  sides,
}: ChatPanelProps) {
  const { side, audience, draft } = sides;
  const page = chat?.[side];
  const logRef = useRef<HTMLDivElement>(null);
  const [problem, setProblem] = useState<string>();
  const { busy, error, submit } = useSubmit();

  function write(next: string) {
    sides.setDraft(next);
    setProblem(undefined);
  }

  function show(next: ChatSide) {
    sides.show(next);
    setProblem(undefined);
  }

  function send() {
    if (!connected || !draft.trim()) return;
    const command = parseCommand(draft);
    if (command.kind === 'invalid-formula') return setProblem(text.invalidFormula);
    if (command.kind === 'unknown-command') return setProblem(text.unknownCommand);
    const sent =
      command.kind === 'say'
        ? rolls.say(command.text, audience)
        : rolls.roll({ ...command, to: audience });
    if (!sent) return;
    write('');
    // The end of the conversation, because the log is laid out from the bottom.
    logRef.current?.scrollTo({ top: 0 });
  }

  return (
    <div className="chat">
      <div className="segments shelves chat-sides" role="group" aria-label={text.to}>
        {CHAT_SIDES.map((one) => {
          const Icon = ICONS[one];
          const unread = sides.unread[one];
          return (
            <button
              key={one}
              type="button"
              aria-pressed={side === one}
              aria-label={unread ? `${text.sides[one]}: ${text.unread(unread)}` : undefined}
              onClick={() => show(one)}
            >
              <Icon aria-hidden />
              {text.sides[one]}
              {unread > 0 && <span className="badge">{unread}</span>}
            </button>
          );
        })}
      </div>
      {/* Each side opens at its latest message. */}
      <div
        key={side}
        ref={logRef}
        className="chat-log"
        tabIndex={0}
        role="log"
        aria-label={`${text.title}: ${text.sides[side]}`}
      >
        <div className="chat-messages">
          {page?.more && (
            <button
              type="button"
              className="button"
              disabled={busy}
              onClick={() => void submit(() => loadEarlier(side))}
            >
              {text.earlier}
            </button>
          )}
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          {!page && <Loading />}
          {page?.messages.length === 0 && (
            <p className="muted">
              {side === 'everyone'
                ? text.empty
                : campaign.role === 'gm'
                  ? text.emptyPrivateGameMaster
                  : text.emptyPrivate}
            </p>
          )}
          {page?.messages.map((message) => (
            <Message
              key={message.id}
              message={message}
              members={campaign.members}
              findSpell={findSpell}
            />
          ))}
        </div>
      </div>
      <form
        className="composer"
        onSubmit={(event) => {
          event.preventDefault();
          send();
        }}
      >
        <div className="dice" role="group" aria-label={text.dice}>
          {DICE.map((sides) => (
            <button
              key={sides}
              type="button"
              aria-label={text.addDie(sides)}
              title={text.addDie(sides)}
              onClick={() => write(addDie(draft, sides))}
            >
              d{sides}
            </button>
          ))}
        </div>
        <RollOptions
          choice={{ ...rolls.choice, to: audience }}
          onChange={({ to, ...others }) => {
            if (to !== audience) sides.setAudience(to);
            rolls.setChoice({ ...others, to: rolls.choice.to });
          }}
          campaign={campaign}
          side={side}
        />
        {problem && (
          <p className="form-error" role="alert">
            {problem}
          </p>
        )}
        <div className="composer-line">
          <textarea
            aria-label={text.message}
            rows={1}
            maxLength={MESSAGE_MAX}
            placeholder={side === 'everyone' ? text.placeholder : text.secretPlaceholder}
            value={draft}
            onChange={(event) => write(event.target.value)}
            onKeyDown={(event) => {
              if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return;
              event.preventDefault();
              send();
            }}
          />
          <button
            type="submit"
            className="icon-button composer-send"
            aria-label={text.send}
            title={text.send}
            disabled={!connected || !draft.trim()}
          >
            <SendHorizontal aria-hidden />
          </button>
        </div>
      </form>
    </div>
  );
}

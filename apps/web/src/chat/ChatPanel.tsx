import type { Spell } from '@app/dnd5e';
import type { CampaignDetail, ChatPage } from '@app/shared';
import { MESSAGE_MAX } from '@app/shared';
import { SendHorizontal } from 'lucide-react';
import { useRef, useState } from 'react';
import { copy } from '../copy.js';
import { Loading } from '../ui/Notice.js';
import { useSubmit } from '../ui/use-submit.js';
import { addDie, parseCommand } from './command.js';
import { Message } from './Message.js';
import { RollOptions } from './RollOptions.js';
import type { Rolls } from './use-rolls.js';

const text = copy.chat;
const DICE = [4, 6, 8, 10, 12, 20, 100];

interface ChatPanelProps {
  readonly campaign: CampaignDetail;
  readonly chat: ChatPage | undefined;
  readonly loadEarlier: () => Promise<void>;
  /** For the text of the spells that were cast. */
  readonly findSpell: (id: string) => Spell | undefined;
  readonly rolls: Rolls;
  readonly connected: boolean;
  /** Kept outside, so closing the panel does not lose what was typed. */
  readonly draft: string;
  readonly onDraft: (draft: string) => void;
}

/** The conversation of the table with its rolls, and the place to write and roll. */
export function ChatPanel({
  campaign,
  chat,
  loadEarlier,
  findSpell,
  rolls,
  connected,
  draft,
  onDraft,
}: ChatPanelProps) {
  const logRef = useRef<HTMLDivElement>(null);
  const [problem, setProblem] = useState<string>();
  const { busy, error, submit } = useSubmit();

  function write(next: string) {
    onDraft(next);
    setProblem(undefined);
  }

  function send() {
    if (!connected || !draft.trim()) return;
    const command = parseCommand(draft);
    if (command.kind === 'invalid-formula') return setProblem(text.invalidFormula);
    if (command.kind === 'unknown-command') return setProblem(text.unknownCommand);
    const sent = command.kind === 'say' ? rolls.say(command.text) : rolls.roll(command);
    if (!sent) return;
    write('');
    // The end of the conversation, because the log is laid out from the bottom.
    logRef.current?.scrollTo({ top: 0 });
  }

  return (
    <div className="chat">
      <div ref={logRef} className="chat-log" tabIndex={0} role="log" aria-label={text.title}>
        <div className="chat-messages">
          {chat?.more && (
            <button
              type="button"
              className="button"
              disabled={busy}
              onClick={() => void submit(loadEarlier)}
            >
              {text.earlier}
            </button>
          )}
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          {!chat && <Loading />}
          {chat?.messages.length === 0 && <p className="muted">{text.empty}</p>}
          {chat?.messages.map((message) => (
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
        <RollOptions choice={rolls.choice} onChange={rolls.setChoice} campaign={campaign} />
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
            placeholder={rolls.choice.to === 'everyone' ? text.placeholder : text.secretPlaceholder}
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

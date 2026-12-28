import { naturalD20, type RolledTerm } from '@app/dice';
import { hasCoins, type Spell } from '@app/dnd5e';
import type {
  CampaignDetail,
  CastContent,
  ChatMessage,
  DropContent,
  GiveContent,
  OpenContent,
  RollContent,
  ShareContent,
  TakeContent,
} from '@app/shared';
import { Lock } from 'lucide-react';
import { Fragment } from 'react';
import { useAccount } from '../account/account-context.js';
import { formatPurse, levelName } from '../compendium/describe.js';
import { SpellView } from '../compendium/SpellView.js';
import { checkTitle, copy } from '../copy.js';
import { locale } from '../language.js';
import { Emblem } from '../symbols/Emblem.js';

const text = copy.chat;
const time = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' });
const names = new Intl.ListFormat(locale);
const dayAndTime = new Intl.DateTimeFormat(locale, { dateStyle: 'short', timeStyle: 'short' });

interface MessageProps {
  readonly message: ChatMessage;
  readonly members: CampaignDetail['members'];
  /** For the text of a spell that was cast; without it only the name shows. */
  readonly findSpell?: (id: string) => Spell | undefined;
}

/** Something said or rolled, with who did it and who else can see it. */
export function Message({ message, members, findSpell }: MessageProps) {
  const { at, authorId, authorName, speaker, to, content } = message;
  const account = useAccount();
  const role = members.find(({ userId }) => userId === authorId)?.role;
  const date = new Date(at);
  const isToday = date.toDateString() === new Date().toDateString();
  return (
    <article className={to === 'everyone' ? 'message' : 'message message-private'}>
      <header>
        <strong className={role && `role-${role}`}>{speaker ?? authorName}</strong>
        {speaker && <span className="muted">{authorName}</span>}
        <time dateTime={at}>{(isToday ? time : dayAndTime).format(date)}</time>
      </header>
      {to !== 'everyone' && (
        <p className="message-audience">
          <Lock aria-hidden />
          {audienceText(message, members, account.id)}
        </p>
      )}
      {content.kind === 'text' ? (
        <p className="message-text">{content.text}</p>
      ) : content.kind === 'roll' ? (
        <Roll roll={content} />
      ) : content.kind === 'cast' ? (
        <Cast cast={content} findSpell={findSpell} />
      ) : (
        <Deed content={content} />
      )}
    </article>
  );
}

/** Who else sees a private message, for the person reading it. */
function audienceText(
  { to, authorId }: ChatMessage,
  members: CampaignDetail['members'],
  readerId: string,
): string {
  const find = (id: string | null) => members.find(({ userId }) => userId === id);
  if (to === readerId) return text.seenByYouToo;
  if (to !== 'gm') return text.seenByPlayer(find(to)?.displayName ?? text.someone);
  if (authorId !== readerId) return text.seenByGameMaster;
  return find(readerId)?.role === 'gm' ? text.seenByYou : text.seenByYouToo;
}

interface CastProps {
  readonly cast: CastContent;
  readonly findSpell: MessageProps['findSpell'];
}

/** What someone did with a chest, an item or coins. */
function Deed({
  content,
}: {
  readonly content: OpenContent | TakeContent | DropContent | GiveContent | ShareContent;
}) {
  if (content.kind === 'open') return <p className="message-text">{text.opens(content.name)}</p>;
  if (content.kind === 'drop' || content.kind === 'give') {
    const { name } = content;
    const [deed, goal] =
      content.kind === 'give'
        ? [text.gives(name), text.givenTo(content.to)]
        : content.into === undefined
          ? [text.drops(name)]
          : [text.stores(name), text.storedIn(content.into)];
    return (
      <>
        <p className="message-text">{deed}</p>
        {goal && <p className="muted">{goal}</p>}
      </>
    );
  }
  const { coins, share } = content;
  const purse = coins ? [formatPurse(coins)] : [];
  return (
    <>
      <p className="message-text">
        {content.kind === 'share'
          ? text.shares(purse.join())
          : text.takes([...content.names, ...purse].join(', '))}
      </p>
      {content.kind === 'take' && content.from && (
        <p className="muted">{text.takenFrom(content.from)}</p>
      )}
      {share && (
        <p className="muted">
          {text.sharedAmong(names.format(share.among), formatPurse(share.each))}
          {hasCoins(share.left) && ` ${text.leftOver(formatPurse(share.left))}`}
        </p>
      )}
    </>
  );
}

/** A spell someone cast, with its text for whoever does not know it. */
function Cast({ cast: { name, spell: written, level, save }, findSpell }: CastProps) {
  const spell = findSpell && (typeof written === 'string' ? findSpell(written) : written);
  const details = [
    levelName(level),
    save && text.resist(copy.rules.abilities[save.ability], save.dc),
  ];
  return (
    <div className="roll cast-card">
      {spell && <Emblem kind="spell" symbol={spell.school} />}
      <div className="roll-body">
        <p className="roll-title">{text.casts(name)}</p>
        <p className="muted">{details.filter(Boolean).join(' · ')}</p>
        {spell && (
          <details>
            <summary>{text.readSpell}</summary>
            <SpellView
              spell={spell}
              connected={false}
              openerOf={() => undefined}
              onRoll={() => undefined}
              rollTitle={copy.compendium.roll}
            />
          </details>
        )}
      </div>
    </div>
  );
}

function Roll({ roll: { label, check, note, mode, result } }: { readonly roll: RollContent }) {
  const natural = naturalD20(result);
  const isExtreme = natural === 1 || natural === 20;
  const title = check ? checkTitle(check, label) : label;
  const details = [mode !== 'normal' && text.modes[mode], note, !check && result.formula];
  return (
    <div className={isExtreme ? `roll roll-natural-${natural}` : 'roll'}>
      <div className="roll-body">
        {title && <p className="roll-title">{title}</p>}
        <p className="muted">{details.filter(Boolean).join(' · ')}</p>
        <p className="roll-dice">
          {result.terms.map((term, index) => (
            <TermDice key={index} term={term} first={index === 0} />
          ))}
        </p>
        {isExtreme && (
          <p className="roll-natural">
            {natural === 20 && (check?.kind === 'attack' || check?.kind === 'spell-attack')
              ? text.critical
              : text.natural(natural)}
          </p>
        )}
      </div>
      <p className="roll-total">
        <span className="visually-hidden">{text.total}: </span>
        {result.total}
      </p>
    </div>
  );
}

/** The numbers on the dice; the ones that do not count are crossed out. */
function TermDice({ term, first }: { readonly term: RolledTerm; readonly first: boolean }) {
  const sign = term.sign === -1 ? '−' : first ? '' : '+';
  if (term.kind === 'number') return <span>{`${sign} ${term.value}`}</span>;
  return (
    <Fragment>
      {sign && <span>{sign}</span>}
      {term.dice.map(({ value, kept }, index) =>
        kept ? (
          <span key={index} className="die" title={`d${term.sides}`}>
            {value}
          </span>
        ) : (
          <s key={index} className="die" title={`d${term.sides}, ${text.dropped}`}>
            {value}
          </s>
        ),
      )}
    </Fragment>
  );
}

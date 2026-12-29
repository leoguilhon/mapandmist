import type { Formula } from '@app/dice';
import type { StoryPage, StoryPlace } from '@app/shared';
import { ArrowLeft, ArrowRight, MapPin, MapPinOff, MapPinPlus, Pencil } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { copy } from '../copy.js';
import { ToolButton } from '../ui/ToolButton.js';
import { RichText, type Spoilers } from '../text/RichText.js';

const text = copy.story;

interface PageViewProps {
  readonly page: StoryPage;
  readonly before: StoryPage | undefined;
  readonly after: StoryPage | undefined;
  /** The map its pin is on. */
  readonly sceneName: string | undefined;
  readonly onOpen: (pageId: string) => void;
  readonly onBack: () => void;
  readonly onEdit: () => void;
  readonly onFind: (place: StoryPlace) => void;
  /** Undefined without a map to put it on. */
  readonly onPlace: (() => void) | undefined;
  readonly onTakeAway: () => void;
  readonly openerOf: (name: string) => (() => void) | undefined;
  readonly onRoll: (formula: Formula) => void;
  readonly onSay: (message: string) => boolean;
  readonly connected: boolean;
  /** Whether everything a link can open is here, to tell which open nothing. */
  readonly marksMissing: boolean;
  readonly spoilers: Spoilers | undefined;
}

/** One page of the story, to read at the table. */
export function PageView({
  page: { chapter, title, text: written, place },
  before,
  after,
  sceneName,
  onOpen,
  onBack,
  onEdit,
  onFind,
  onPlace,
  onTakeAway,
  ...actions
}: PageViewProps) {
  const ref = useRef<HTMLElement>(null);
  // Another page starts at its top, where the focus of screen readers goes too.
  useEffect(() => {
    ref.current?.closest('.table-panel')?.scrollTo(0, 0);
    ref.current?.focus({ preventScroll: true });
  }, []);
  return (
    <article ref={ref} className="sheet story-page" tabIndex={-1} aria-label={title}>
      <header className="sheet-header">
        <button
          type="button"
          className="icon-button"
          aria-label={text.back}
          title={text.back}
          onClick={onBack}
        >
          <ArrowLeft aria-hidden />
        </button>
        <div>
          <h3>{title}</h3>
          {chapter && <p className="muted">{chapter}</p>}
        </div>
      </header>
      <div className="sheet-actions">
        {place ? (
          <button type="button" className="button" onClick={() => onFind(place)}>
            <MapPin aria-hidden />
            {text.find}
          </button>
        ) : (
          <button type="button" className="button" disabled={!onPlace} onClick={onPlace}>
            <MapPinPlus aria-hidden />
            {text.place}
          </button>
        )}
        <button type="button" className="button" onClick={onEdit}>
          <Pencil aria-hidden />
          {text.edit}
        </button>
        {place && <ToolButton icon={MapPinOff} label={text.takeAway} onClick={onTakeAway} />}
      </div>
      {sceneName && <p className="muted page-place">{text.placeOn(sceneName)}</p>}
      {written ? (
        <RichText {...actions} rollTitle={text.roll}>
          {written}
        </RichText>
      ) : (
        <p className="muted">{text.blank}</p>
      )}
      <nav className="page-turn" aria-label={text.turn}>
        {before && (
          <button type="button" className="button button-quiet" onClick={() => onOpen(before.id)}>
            <ArrowLeft aria-hidden />
            <span className="visually-hidden">{text.before}: </span>
            <span className="page-turn-title">{before.title}</span>
          </button>
        )}
        {after && (
          <button
            type="button"
            className="button button-quiet page-turn-after"
            onClick={() => onOpen(after.id)}
          >
            <span className="visually-hidden">{text.after}: </span>
            <span className="page-turn-title">{after.title}</span>
            <ArrowRight aria-hidden />
          </button>
        )}
      </nav>
    </article>
  );
}

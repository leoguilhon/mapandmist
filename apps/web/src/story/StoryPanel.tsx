import type { SceneList, StoryPage, StoryPageInput, StoryPlace } from '@app/shared';
import { ArrowDown, ArrowUp, ArrowUpDown, Plus } from 'lucide-react';
import { useState } from 'react';
import { api } from '../api.js';
import type { Rolls } from '../chat/use-rolls.js';
import { copy } from '../copy.js';
import { ConfirmDialog } from '../ui/ConfirmDialog.js';
import { Loading } from '../ui/Notice.js';
import { focusOnce } from '../ui/focus-once.js';
import { ToolButton } from '../ui/ToolButton.js';
import { useSubmit } from '../ui/use-submit.js';
import { PageForm } from './PageForm.js';
import { chaptersOf, moveChapter, movePage, pinLabel } from './pages.js';
import { PageView } from './PageView.js';

const text = copy.story;

interface StoryPanelProps {
  readonly campaignId: string;
  /** Undefined until it arrives. */
  readonly story: readonly StoryPage[] | undefined;
  readonly openPage: StoryPage | undefined;
  /** Null goes back to the list. */
  readonly onOpen: (pageId: string | null) => void;
  readonly scenes: SceneList | undefined;
  /** The map on screen. */
  readonly sceneId: string | undefined;
  /** Where a new pin goes; undefined without a map. */
  readonly newPlace: () => StoryPlace | undefined;
  /** Shows where on a map something is. */
  readonly onFind: (place: StoryPlace) => void;
  readonly showPins: boolean;
  readonly onShowPins: (show: boolean) => void;
  /** Opens a page or a creature by its name; undefined when nothing has that name. */
  readonly openerOf: (name: string) => (() => void) | undefined;
  readonly rolls: Rolls;
  /** Writes to everyone at the table. */
  readonly onSay: (message: string) => boolean;
  readonly connected: boolean;
}

/** What the game master reads while running the campaign: every page, or the one that is open. */
export function StoryPanel({
  campaignId,
  story,
  openPage,
  onOpen,
  scenes,
  sceneId,
  newPlace,
  onFind,
  showPins,
  onShowPins,
  openerOf,
  rolls,
  onSay,
  connected,
}: StoryPanelProps) {
  const [dialog, setDialog] = useState<'create' | 'edit' | 'remove'>();
  const [ordering, setOrdering] = useState(false);
  /** The page that was open before the list, to go on from there. */
  const [lastId, setLastId] = useState<string>();
  const { busy, error, submit } = useSubmit();
  const chapters = chaptersOf(story ?? []);
  // One after the other as they are listed, even when a page changed its chapter.
  const pages = chapters.flatMap((chapter) => chapter.pages);
  const closeDialog = () => setDialog(undefined);

  async function save(input: StoryPageInput) {
    if (dialog === 'edit' && openPage) await api.updatePage(campaignId, openPage.id, input);
    else onOpen((await api.addPage(campaignId, input)).id);
    closeDialog();
  }
  const setPlace = (page: StoryPage, place: StoryPlace | null) =>
    void submit(() => api.placePage(campaignId, page.id, place));
  const reorder = (pageIds: string[] | undefined) =>
    pageIds && void submit(() => api.orderPages(campaignId, pageIds));
  const arrows = (name: string, move: (step: -1 | 1) => string[] | undefined) => (
    <>
      <ToolButton
        icon={ArrowUp}
        label={text.moveUp(name)}
        disabled={!move(-1)}
        onClick={() => !busy && reorder(move(-1))}
      />
      <ToolButton
        icon={ArrowDown}
        label={text.moveDown(name)}
        disabled={!move(1)}
        onClick={() => !busy && reorder(move(1))}
      />
    </>
  );

  return (
    <>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      {openPage ? (
        <PageView
          key={openPage.id}
          page={openPage}
          before={pages[pages.indexOf(openPage) - 1]}
          after={pages[pages.indexOf(openPage) + 1]}
          sceneName={scenes?.scenes.find(({ id }) => id === openPage.place?.sceneId)?.name}
          onOpen={onOpen}
          onBack={() => {
            setLastId(openPage.id);
            onOpen(null);
          }}
          onEdit={() => setDialog('edit')}
          onFind={onFind}
          onPlace={
            sceneId === undefined
              ? undefined
              : () => {
                  const place = newPlace();
                  if (place) setPlace(openPage, place);
                }
          }
          onTakeAway={() => setPlace(openPage, null)}
          openerOf={openerOf}
          onRoll={(formula) => rolls.roll({ formula, label: openPage.title, secret: true })}
          onSay={onSay}
          connected={connected}
        />
      ) : (
        <>
          <div className="panel-actions">
            <button
              type="button"
              className="button button-primary"
              onClick={() => setDialog('create')}
            >
              <Plus aria-hidden />
              {text.create}
            </button>
            {pages.length > 1 && (
              <button
                type="button"
                className={ordering ? 'button' : 'button button-quiet'}
                aria-pressed={ordering}
                onClick={() => setOrdering(!ordering)}
              >
                <ArrowUpDown aria-hidden />
                {ordering ? text.ordered : text.order}
              </button>
            )}
          </div>
          {!story && <Loading />}
          {story?.length === 0 && <p className="muted">{text.empty}</p>}
          {chapters.map(({ name, pages: inside }) => (
            <section key={name} aria-label={name || text.noChapter}>
              {(name || chapters.length > 1) && (
                <header className="chapter">
                  <h3>{name || text.noChapter}</h3>
                  {ordering && arrows(name || text.noChapter, (by) => moveChapter(pages, name, by))}
                </header>
              )}
              <ul className="token-list">
                {inside.map(({ id, title, place }) => (
                  <li key={id} className="creature-row">
                    <button
                      ref={id === lastId ? focusOnce : undefined}
                      type="button"
                      className="token-row page-row"
                      onClick={() => onOpen(id)}
                    >
                      <PinMark
                        title={title}
                        state={!place ? 'none' : place.sceneId === sceneId ? 'here' : 'elsewhere'}
                      />
                      <span className="token-row-name">{title.replace(/^\d{1,3}[.)]\s*/, '')}</span>
                    </button>
                    {ordering && arrows(title, (by) => movePage(pages, id, by))}
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {pages.some(({ place }) => place) && (
            <label className="check">
              <input
                type="checkbox"
                checked={showPins}
                onChange={(event) => onShowPins(event.target.checked)}
              />
              {text.showPins}
            </label>
          )}
          {pages.length > 0 && <p className="muted">{text.secret}</p>}
        </>
      )}
      {(dialog === 'create' || (dialog === 'edit' && openPage)) && (
        <PageForm
          page={dialog === 'edit' ? openPage : undefined}
          chapters={chapters.map(({ name }) => name)}
          onSave={save}
          onRemove={() => setDialog('remove')}
          onClose={closeDialog}
        />
      )}
      {dialog === 'remove' && openPage && (
        <ConfirmDialog
          title={copy.pageRemoval.title(openPage.title)}
          body={copy.pageRemoval.body}
          confirm={copy.pageRemoval.confirm}
          onClose={closeDialog}
          onConfirm={async () => {
            await api.removePage(campaignId, openPage.id);
            onOpen(null);
            closeDialog();
          }}
        />
      )}
    </>
  );
}

interface PinMarkProps {
  readonly title: string;
  /** Whether its pin is on the map on screen, on another one or nowhere. */
  readonly state: 'here' | 'elsewhere' | 'none';
}

function PinMark({ title, state }: PinMarkProps) {
  // The number of the page shows even without a pin.
  const label = state === 'none' && !/^\d/.test(title) ? '' : pinLabel(title);
  return <span className={`pin-mark pin-${state}`}>{label}</span>;
}

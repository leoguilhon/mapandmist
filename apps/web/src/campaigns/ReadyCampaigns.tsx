import type { ReadyCampaignSummary } from '@app/shared';
import { BookOpen, UserRound, UsersRound } from 'lucide-react';
import { useId, useState } from 'react';
import { useNavigate } from 'react-router';
import { api, errorText } from '../api.js';
import { READY_ART } from '../brand/art.js';
import { keepPlayerView } from '../board/player-view.js';
import { copy } from '../copy.js';
import { language } from '../language.js';
import { useMadeCampaign } from '../groups/campaign-pick.js';
import { Dialog } from '../ui/Dialog.js';
import { LoadError, Loading } from '../ui/Notice.js';
import { useLoad } from '../ui/use-load.js';
import { useSubmit } from '../ui/use-submit.js';

const text = copy.ready;

interface ReadyCampaignsProps {
  /** On a page of their own, or below something else. */
  readonly as: 'h1' | 'h2';
}

/** The campaigns that come ready to play, for whoever wants to be their game master. */
export function ReadyCampaigns({ as: Title }: ReadyCampaignsProps) {
  const { result, retry } = useLoad(api.readyCampaigns);
  const [chosen, setChosen] = useState<ReadyCampaignSummary>();
  return (
    <section className="ready" aria-labelledby="ready-title">
      <header>
        <Title id="ready-title">{text.title}</Title>
        <p className="muted">{text.intro}</p>
      </header>
      {result.state === 'loading' && <Loading />}
      {result.state === 'failed' && <LoadError message={errorText(result.error)} onRetry={retry} />}
      {result.state === 'ready' && (
        <ul className="ready-list">
          {result.data.map((ready) => (
            <li key={ready.id} className="ready-card">
              <Cover ready={ready} />
              <div className="campaign-card-body">
                <h3>
                  <button type="button" onClick={() => setChosen(ready)}>
                    {ready.name}
                  </button>
                </h3>
                <Facts ready={ready} />
                <p className="muted">{ready.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
      {chosen && <ReadyDialog ready={chosen} onClose={() => setChosen(undefined)} />}
    </section>
  );
}

/** Its illustration, in the light of the site; the maps keep the colors they have at the table. */
function Cover({ ready: { id, maps } }: { readonly ready: ReadyCampaignSummary }) {
  const art = READY_ART[id] ?? (maps[0] && api.readyMapUrl(id, maps[0].id));
  return art ? <img className="ready-cover" src={art} alt="" loading="lazy" /> : null;
}

function Facts({ ready: { levels, players, sessions } }: { readonly ready: ReadyCampaignSummary }) {
  return (
    <p className="facts">
      <span>{text.levels(levels)}</span>
      <span>{text.players(players)}</span>
      <span>{text.sessions(sessions)}</span>
    </p>
  );
}

interface ReadyDialogProps {
  readonly ready: ReadyCampaignSummary;
  readonly onClose: () => void;
}

/** What is in a ready campaign, and the two ways to start with a copy of it. */
function ReadyDialog({ ready, onClose }: ReadyDialogProps) {
  const navigate = useNavigate();
  const id = useId();
  const { busy, error, submit } = useSubmit();
  const madeCampaign = useMadeCampaign();
  /** The story can do without a game master, so nothing here may give it away. */
  const canPlayAlone = ready.players[0] === 1;
  const make = () => madeCampaign({ value: `ready:${ready.id}`, newName: '' });
  const start = () =>
    void submit(async () => {
      const { id } = await api.createTable({
        ...{ name: ready.name, description: '', language },
        // As many seats as the story is for; the door opens later, if they want.
        ...{ access: 'private', seats: ready.players[1] },
        campaignId: await make(),
      });
      await navigate(`/tables/${id}`);
    });
  const playAlone = () =>
    void submit(async () => {
      const campaignId = await make();
      if (campaignId) keepPlayerView(campaignId, true);
      await navigate(`/campaigns/${campaignId}/table`, { state: { readStory: true } });
    });
  const prepare = () =>
    void submit(async () => {
      // The story is the first thing its game master needs.
      await navigate(`/campaigns/${await make()}/table`, { state: { readStory: true } });
    });
  return (
    <Dialog title={ready.name} onClose={onClose}>
      <div className="form ready-details">
        <Cover ready={ready} />
        <Facts ready={ready} />
        <p>{ready.summary}</p>
        <p className="secret-note">{canPlayAlone ? text.noSpoilers : text.spoilers}</p>
        {!canPlayAlone && (
          <section>
            <h3>{text.maps}</h3>
            <ul className="ready-maps">
              {ready.maps.map(({ id, name }) => (
                <li key={id}>
                  <img src={api.readyMapUrl(ready.id, id)} alt="" loading="lazy" />
                  {name}
                </li>
              ))}
            </ul>
          </section>
        )}
        <section>
          <h3>{text.story(ready.pageCount)}</h3>
          <ol className="ready-chapters">
            {ready.chapters.map((chapter) => (
              <li key={chapter}>{chapter}</li>
            ))}
          </ol>
        </section>
        <section>
          <h3>{text.characters}</h3>
          <p>{ready.characters.join(', ')}</p>
        </section>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <section>
          <h3>{text.choose}</h3>
          <ul className="ready-ways">
            {canPlayAlone && (
              <li>
                <button
                  type="button"
                  className="button button-primary"
                  disabled={busy}
                  aria-describedby={`${id}-alone`}
                  onClick={playAlone}
                >
                  <UserRound aria-hidden />
                  {text.alone}
                </button>
                <p id={`${id}-alone`}>{text.aloneHint}</p>
              </li>
            )}
            <li>
              <button
                type="button"
                className={canPlayAlone ? 'button' : 'button button-primary'}
                disabled={busy}
                aria-describedby={`${id}-start`}
                onClick={start}
              >
                <UsersRound aria-hidden />
                {text.start}
              </button>
              <p id={`${id}-start`}>{text.startHint}</p>
            </li>
            <li>
              <button
                type="button"
                className="button"
                disabled={busy}
                aria-describedby={`${id}-prepare`}
                onClick={prepare}
              >
                <BookOpen aria-hidden />
                {text.prepare}
              </button>
              <p id={`${id}-prepare`}>{text.prepareHint}</p>
            </li>
          </ul>
          <p className="field-hint" role="status">
            {busy ? text.copying : canPlayAlone ? text.whichever : text.either}
          </p>
        </section>
      </div>
    </Dialog>
  );
}

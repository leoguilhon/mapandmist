import { useCallback } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { api, ApiError, errorText } from '../api.js';
import { copy } from '../copy.js';
import { CoverMap } from '../map/CoverMap.js';
import { LoadError, Loading } from '../ui/Notice.js';
import { useLoad } from '../ui/use-load.js';
import { useSubmit } from '../ui/use-submit.js';

const text = copy.invite;

/** Where an invite link leads someone who is signed in. */
export function InvitePage() {
  const { code = '' } = useParams();
  const navigate = useNavigate();
  const { result, retry } = useLoad(useCallback(() => api.invite(code), [code]));
  const { busy, error, submit } = useSubmit();

  if (result.state === 'loading') return <Loading />;
  if (result.state === 'failed') {
    const invalid = result.error instanceof ApiError && result.error.code === 'invite-not-found';
    return (
      <main className="page">
        {invalid ? (
          <div className="notice">
            <h1>{text.invalidTitle}</h1>
            <p>{errorText(result.error)}</p>
            <Link className="button" to="/">
              {text.toCampaigns}
            </Link>
          </div>
        ) : (
          <LoadError message={errorText(result.error)} onRetry={retry} />
        )}
      </main>
    );
  }

  const { campaignName, gameMaster, system, coverBiome, coverSeed } = result.data;
  return (
    <main className="page">
      <section className="hero">
        <CoverMap biome={coverBiome} seed={coverSeed} />
        <div className="hero-body">
          <p>{text.from(gameMaster)}</p>
          <h1>{campaignName}</h1>
          <p>{copy.systems[system]}</p>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button
            type="button"
            className="button button-primary"
            disabled={busy}
            onClick={() =>
              void submit(async () => {
                const { campaignId } = await api.join(code);
                await navigate(`/campaigns/${campaignId}`, { replace: true });
              })
            }
          >
            {text.join}
          </button>
        </div>
      </section>
    </main>
  );
}

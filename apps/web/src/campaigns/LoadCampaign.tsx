import type { CampaignDetail } from '@app/shared';
import { ArrowLeft } from 'lucide-react';
import { useCallback, type ReactNode } from 'react';
import { Link, useParams } from 'react-router';
import { api, ApiError, errorText } from '../api.js';
import { copy } from '../copy.js';
import { LoadError, Loading } from '../ui/Notice.js';
import { useLoad } from '../ui/use-load.js';

const text = copy.campaigns;

export interface LoadedCampaign {
  readonly campaign: CampaignDetail;
  readonly onChange: (campaign: CampaignDetail) => void;
  /** Something changed elsewhere: load the campaign again. */
  readonly onRefresh: () => void;
}

/** Loads the campaign of the page's address, and says so when there is none. */
export function LoadCampaign({ children }: { children: (loaded: LoadedCampaign) => ReactNode }) {
  const { id = '' } = useParams();
  const { result, retry, refresh, replace } = useLoad(useCallback(() => api.campaign(id), [id]));

  if (result.state === 'ready') {
    return children({ campaign: result.data, onChange: replace, onRefresh: refresh });
  }
  const missing =
    result.state === 'failed' &&
    result.error instanceof ApiError &&
    result.error.code === 'not-found';
  return (
    <main className="page">
      <Link className="back-link" to="/">
        <ArrowLeft aria-hidden />
        {text.back}
      </Link>
      {result.state === 'loading' && <Loading />}
      {missing && (
        <div className="notice">
          <h1>{text.missingTitle}</h1>
          <p>{text.missingBody}</p>
        </div>
      )}
      {result.state === 'failed' && !missing && (
        <LoadError message={errorText(result.error)} onRetry={retry} />
      )}
    </main>
  );
}

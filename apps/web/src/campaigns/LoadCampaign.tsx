import type { CampaignDetail } from '@app/shared';
import { ArrowLeft } from 'lucide-react';
import { useCallback, useRef, type ReactNode } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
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

const isMissing = (error: unknown) => error instanceof ApiError && error.code === 'not-found';

/** Loads the campaign of the page's address, and says so when there is none. */
export function LoadCampaign({ children }: { children: (loaded: LoadedCampaign) => ReactNode }) {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const tableId = useRef<string>(undefined);
  const load = useCallback(async () => {
    try {
      const campaign = await api.campaign(id);
      tableId.current = campaign.table?.id;
      return campaign;
    } catch (error) {
      // The table went on to something else: the lobby tells what.
      if (isMissing(error) && tableId.current) {
        await navigate(`/tables/${tableId.current}`, { replace: true });
      }
      throw error;
    }
  }, [id, navigate]);
  const { result, retry, refresh, replace } = useLoad(load);

  if (result.state === 'ready') {
    return children({ campaign: result.data, onChange: replace, onRefresh: refresh });
  }
  const missing = result.state === 'failed' && isMissing(result.error);
  return (
    <main className="page">
      <Link className="back-link" to="/">
        <ArrowLeft aria-hidden />
        {copy.tables.back}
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

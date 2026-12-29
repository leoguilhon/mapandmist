import type { CampaignSummary } from '@app/shared';
import { Plus } from 'lucide-react';
import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { api, errorText } from '../api.js';
import { copy } from '../copy.js';
import { LoadError, Loading } from '../ui/Notice.js';
import { useLoad } from '../ui/use-load.js';
import { CampaignCover } from './CampaignCover.js';
import { CampaignForm } from './CampaignForm.js';

const text = copy.campaigns;

/** The campaigns the person runs, at a table or still being prepared. */
export function CampaignsPage() {
  const navigate = useNavigate();
  const { result, retry } = useLoad(api.campaigns);
  const [creating, setCreating] = useState(false);
  /** Made, but still without its cover: trying again must not make another one. */
  const madeId = useRef<string>(undefined);
  const campaigns =
    result.state === 'ready' ? result.data.filter(({ role }) => role === 'gm') : undefined;

  return (
    <main className="page">
      <header className="page-header">
        <div>
          <h1>{text.title}</h1>
          <p className="muted">{text.intro}</p>
        </div>
        <button type="button" className="button button-primary" onClick={() => setCreating(true)}>
          <Plus aria-hidden />
          {text.create}
        </button>
      </header>
      {result.state === 'loading' && <Loading />}
      {result.state === 'failed' && <LoadError message={errorText(result.error)} onRetry={retry} />}
      {campaigns?.length === 0 && (
        <div className="notice">
          <h2>{text.emptyTitle}</h2>
          <p>{text.emptyBody}</p>
          <Link className="button" to="/adventures">
            {copy.ready.title}
          </Link>
        </div>
      )}
      <ul className="campaigns">
        {campaigns?.map((campaign) => (
          <CampaignCard key={campaign.id} campaign={campaign} />
        ))}
      </ul>
      {creating && (
        <CampaignForm
          onClose={() => {
            setCreating(false);
            if (madeId.current) retry();
            madeId.current = undefined;
          }}
          onSave={async (input, cover) => {
            const { id } = madeId.current
              ? await api.updateCampaign(madeId.current, input)
              : await api.createCampaign(input);
            madeId.current = id;
            if (cover) await api.setCover(id, cover);
            await navigate(`/campaigns/${id}`);
          }}
        />
      )}
    </main>
  );
}

function CampaignCard({ campaign }: { readonly campaign: CampaignSummary }) {
  return (
    <li className="campaign-card campaign-card-gm">
      <CampaignCover campaign={campaign} />
      <div className="campaign-card-body">
        <p className="facts">
          <span>{copy.systems[campaign.system]}</span>
          <span>{text.whereabouts(campaign.table)}</span>
        </p>
        <h2>
          <Link to={`/campaigns/${campaign.id}`}>{campaign.name}</Link>
        </h2>
        {campaign.description && <p className="campaign-card-text">{campaign.description}</p>}
      </div>
    </li>
  );
}

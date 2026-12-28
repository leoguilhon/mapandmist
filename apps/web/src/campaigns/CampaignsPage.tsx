import type { CampaignSummary } from '@app/shared';
import { Map, Plus, UsersRound } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAccount } from '../account/account-context.js';
import { api, errorText } from '../api.js';
import { TABLE_ART } from '../brand/art.js';
import { copy } from '../copy.js';
import { CoverMap } from '../map/CoverMap.js';
import { LoadError, Loading } from '../ui/Notice.js';
import { useLoad } from '../ui/use-load.js';
import { CampaignForm } from './CampaignForm.js';
import { ReadyCampaigns } from './ReadyCampaigns.js';

const text = copy.campaigns;

/** The home page: every campaign the person runs or plays, last changed first. */
export function CampaignsPage() {
  const navigate = useNavigate();
  const { displayName } = useAccount();
  const { result, retry } = useLoad(api.campaigns);
  const [creating, setCreating] = useState(false);

  const createButton = (isMain: boolean) => (
    <button
      type="button"
      className={isMain ? 'button button-primary' : 'button'}
      onClick={() => setCreating(true)}
    >
      <Plus aria-hidden />
      {text.create}
    </button>
  );
  const campaigns = result.state === 'ready' ? result.data : undefined;
  const last = campaigns?.[0];

  return (
    <main className="page">
      {result.state === 'loading' && <Loading />}
      {result.state === 'failed' && <LoadError message={errorText(result.error)} onRetry={retry} />}
      {campaigns && !last && (
        <>
          <Welcome title={text.emptyTitle} line={text.emptyBody}>
            {createButton(true)}
          </Welcome>
          <ReadyCampaigns as="h2" />
        </>
      )}
      {campaigns && last && (
        <>
          <Welcome title={copy.home.greeting(displayName)} line={copy.home.line}>
            <Link className="button button-primary" to={`/campaigns/${last.id}/table`}>
              <Map aria-hidden />
              <span className="button-text">{copy.home.resume(last.name)}</span>
            </Link>
            {createButton(false)}
          </Welcome>
          <header className="page-header">
            <h2>{text.title}</h2>
          </header>
          <ul className="campaigns">
            {campaigns.map((campaign) => (
              <CampaignCard key={campaign.id} campaign={campaign} />
            ))}
          </ul>
        </>
      )}
      {creating && (
        <CampaignForm
          onClose={() => setCreating(false)}
          onSave={async (input) => {
            const { id } = await api.createCampaign(input);
            await navigate(`/campaigns/${id}`);
          }}
        />
      )}
    </main>
  );
}

interface WelcomeProps {
  readonly title: string;
  readonly line: string;
  readonly children: ReactNode;
}

function Welcome({ title, line, children }: WelcomeProps) {
  return (
    <section className="welcome">
      <img src={TABLE_ART} alt="" />
      <div className="welcome-body">
        <h1>{title}</h1>
        <p>{line}</p>
        <div className="welcome-actions">{children}</div>
      </div>
    </section>
  );
}

function CampaignCard({ campaign }: { readonly campaign: CampaignSummary }) {
  return (
    <li className={`campaign-card campaign-card-${campaign.role}`}>
      <CoverMap biome={campaign.coverBiome} seed={campaign.coverSeed} />
      <div className="campaign-card-body">
        <p className="facts">
          <span className={`role role-${campaign.role}`}>{copy.roles[campaign.role]}</span>
          <span>{copy.systems[campaign.system]}</span>
          <span className="fact-icon">
            <UsersRound aria-hidden />
            {text.people(campaign.memberCount)}
          </span>
        </p>
        <h3>
          <Link to={`/campaigns/${campaign.id}`}>{campaign.name}</Link>
        </h3>
        {campaign.description && <p className="campaign-card-text">{campaign.description}</p>}
      </div>
    </li>
  );
}

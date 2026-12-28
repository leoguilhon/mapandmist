import { ArrowLeft, Map, Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { api } from '../api.js';
import { copy } from '../copy.js';
import { CoverMap } from '../map/CoverMap.js';
import { useTable } from '../table/use-table.js';
import { ConfirmDialog } from '../ui/ConfirmDialog.js';
import { CampaignForm } from './CampaignForm.js';
import { GroupPanel } from './GroupPanel.js';
import { InvitePanel } from './InvitePanel.js';
import { LoadCampaign, type LoadedCampaign } from './LoadCampaign.js';

const text = copy.campaigns;

export function CampaignPage() {
  return <LoadCampaign>{(loaded) => <Campaign {...loaded} />}</LoadCampaign>;
}

function Campaign({ campaign, onChange, onRefresh }: LoadedCampaign) {
  const navigate = useNavigate();
  const presence = useTable(campaign.id, { onChanged: onRefresh });
  const [dialog, setDialog] = useState<'edit' | 'remove'>();
  const close = () => setDialog(undefined);

  return (
    <main className="page">
      <Link className="back-link" to="/">
        <ArrowLeft aria-hidden />
        {text.back}
      </Link>
      <header className="campaign-banner">
        <CoverMap biome={campaign.coverBiome} seed={campaign.coverSeed} />
        <div className="campaign-banner-body">
          <h1>{campaign.name}</h1>
          <p className="facts">
            <span className={`role role-${campaign.role}`}>{copy.roles[campaign.role]}</span>
            <span>{copy.systems[campaign.system]}</span>
            {campaign.acceptsSaved && <span>{text.acceptsSaved}</span>}
          </p>
          <Link className="button button-primary" to="table">
            <Map aria-hidden />
            {text.openTable}
          </Link>
        </div>
      </header>
      <div className="campaign-columns">
        <p className={campaign.description ? 'campaign-text' : 'campaign-text muted'}>
          {campaign.description || text.noDescription}
        </p>
        <aside className="campaign-side">
          <GroupPanel campaign={campaign} presence={presence} onChanged={onRefresh} />
          {campaign.role === 'gm' && <InvitePanel campaign={campaign} onChange={onChange} />}
          {campaign.role === 'gm' && (
            <div className="campaign-actions">
              <button type="button" className="button" onClick={() => setDialog('edit')}>
                <Pencil aria-hidden />
                {text.edit}
              </button>
              <button
                type="button"
                className="button button-danger"
                onClick={() => setDialog('remove')}
              >
                <Trash2 aria-hidden />
                {text.remove}
              </button>
            </div>
          )}
        </aside>
      </div>
      {dialog === 'edit' && (
        <CampaignForm
          campaign={campaign}
          onClose={close}
          onSave={async (input) => {
            onChange(await api.updateCampaign(campaign.id, input));
            close();
          }}
        />
      )}
      {dialog === 'remove' && (
        <ConfirmDialog
          title={copy.removal.title(campaign.name)}
          body={copy.removal.body}
          confirm={copy.removal.confirm}
          onClose={close}
          onConfirm={async () => {
            await api.removeCampaign(campaign.id);
            await navigate('/', { replace: true });
          }}
        />
      )}
    </main>
  );
}

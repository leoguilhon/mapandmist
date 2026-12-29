import { ArrowLeft, Map, Pencil, Trash2, UsersRound } from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router';
import { api } from '../api.js';
import { copy } from '../copy.js';
import { TableForm } from '../groups/TableForm.js';
import { ConfirmDialog } from '../ui/ConfirmDialog.js';
import { CampaignCover } from './CampaignCover.js';
import { CampaignForm } from './CampaignForm.js';
import { LoadCampaign, type LoadedCampaign } from './LoadCampaign.js';

const text = copy.campaigns;

/** Where a game master prepares a campaign; the players meet at its table. */
export function CampaignPage() {
  return (
    <LoadCampaign>
      {(loaded) => {
        const { role, table } = loaded.campaign;
        if (role === 'player' && table) return <Navigate to={`/tables/${table.id}`} replace />;
        return <Campaign {...loaded} />;
      }}
    </LoadCampaign>
  );
}

function Campaign({ campaign, onChange }: LoadedCampaign) {
  const navigate = useNavigate();
  const { table } = campaign;
  const [dialog, setDialog] = useState<'edit' | 'remove' | 'table'>();
  const close = () => setDialog(undefined);

  return (
    <main className="page">
      <Link className="back-link" to="/campaigns">
        <ArrowLeft aria-hidden />
        {text.back}
      </Link>
      <header className="campaign-banner">
        <CampaignCover campaign={campaign} />
        <div className="campaign-banner-body">
          <h1>{campaign.name}</h1>
          <p className="facts">
            <span>{copy.systems[campaign.system]}</span>
            {campaign.acceptsSaved && <span>{text.acceptsSaved}</span>}
          </p>
          <Link className="button button-primary" to="table">
            <Map aria-hidden />
            {text.prepare}
          </Link>
        </div>
      </header>
      <div className="campaign-columns">
        <p className={campaign.description ? 'campaign-text' : 'campaign-text muted'}>
          {campaign.description || text.noDescription}
        </p>
        <aside className="campaign-side">
          <section className="group">
            <h2>{text.tableTitle}</h2>
            <p className="muted">{text.tableBody(table)}</p>
            {table ? (
              <Link className="button" to={`/tables/${table.id}`}>
                <UsersRound aria-hidden />
                {text.toTable}
              </Link>
            ) : (
              <button type="button" className="button" onClick={() => setDialog('table')}>
                <UsersRound aria-hidden />
                {copy.tables.create}
              </button>
            )}
          </section>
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
        </aside>
      </div>
      {dialog === 'edit' && (
        <CampaignForm
          campaign={campaign}
          onClose={close}
          onSave={async (input, cover) => {
            const saved = await api.updateCampaign(campaign.id, input);
            onChange(cover === undefined ? saved : await api.setCover(campaign.id, cover));
            close();
          }}
        />
      )}
      {dialog === 'table' && (
        <TableForm
          campaign={campaign}
          onClose={close}
          onSaved={({ id }) => void navigate(`/tables/${id}`)}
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
            await navigate(table ? `/tables/${table.id}` : '/campaigns', { replace: true });
          }}
        />
      )}
    </main>
  );
}

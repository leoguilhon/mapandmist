import type { PublicTable, TableDetail } from '@app/shared';
import { ArrowLeftRight, Crown, Pencil, Play, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { api, ApiError, errorText } from '../api.js';
import { useAccount } from '../account/account-context.js';
import { mustChoose } from '../characters/heroes.js';
import { copy } from '../copy.js';
import { useTable } from '../table/use-table.js';
import { ConfirmDialog } from '../ui/ConfirmDialog.js';
import { LoadError, Loading } from '../ui/Notice.js';
import { useLoad } from '../ui/use-load.js';
import { useSubmit } from '../ui/use-submit.js';
import { BackLink } from './BackLink.js';
import { GroupPanel } from './GroupPanel.js';
import { HeroList } from './HeroList.js';
import { InvitePanel } from './InvitePanel.js';
import { PublicTableView } from './PublicTableView.js';
import { RequestsPanel } from './RequestsPanel.js';
import { RolesDialog } from './RolesDialog.js';
import { SwitchDialog } from './SwitchDialog.js';
import { TableCover } from './TableCover.js';
import { TableForm } from './TableForm.js';

const text = copy.tables;

/** Only a campaign has a live connection; until there is one, the table is looked up again. */
const WAITING_MS = 10_000;

/** The table for who is at it, or what a public one shows to everyone else. */
async function loadTable(id: string): Promise<TableDetail | PublicTable> {
  try {
    return await api.table(id);
  } catch (error) {
    if (error instanceof ApiError && error.code === 'not-found') return api.publicTable(id);
    throw error;
  }
}

/**
 * The lobby of a table: where the group meets before and between games. Playing has a
 * screen of its own, which the main button opens. At the same address, people who are not
 * at a public table find its page and the way in.
 */
export function LobbyPage() {
  const { id = '' } = useParams();
  const { result, retry, refresh, replace } = useLoad(useCallback(() => loadTable(id), [id]));

  if (result.state === 'ready') {
    const table = result.data;
    if (!('members' in table)) return <PublicTableView table={table} onChanged={refresh} />;
    return (
      <Lobby
        // Another campaign is another connection, and so is another role in it.
        key={`${table.campaign?.id} ${table.role}`}
        table={table}
        onChange={replace}
        onRefresh={refresh}
      />
    );
  }
  const missing =
    result.state === 'failed' &&
    result.error instanceof ApiError &&
    result.error.code === 'not-found';
  return (
    <main className="page">
      <BackLink />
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

interface LobbyProps {
  readonly table: TableDetail;
  readonly onChange: (table: TableDetail) => void;
  /** Something changed elsewhere: load the table again. */
  readonly onRefresh: () => void;
}

function Lobby({ table, onChange, onRefresh }: LobbyProps) {
  const navigate = useNavigate();
  const account = useAccount();
  const { campaign } = table;
  const isGameMaster = table.role === 'gm';
  const presence = useTable(campaign?.id ?? null, { onChanged: onRefresh });
  const [dialog, setDialog] = useState<'edit' | 'remove' | 'roles' | 'switch'>();
  const close = () => setDialog(undefined);

  const isWaiting = campaign === null;
  useEffect(() => {
    if (!isWaiting) return;
    const timer = setInterval(onRefresh, WAITING_MS);
    return () => clearInterval(timer);
  }, [isWaiting, onRefresh]);

  return (
    <main className="page">
      <BackLink />
      <header className="campaign-banner">
        <TableCover campaign={campaign} />
        <div className="campaign-banner-body">
          <h1>{table.name}</h1>
          <p className="facts">
            <span className={`role role-${table.role}`}>{copy.roles[table.role]}</span>
            <span>{campaign ? text.playing(campaign.name) : text.noCampaign}</span>
            {campaign && <span>{copy.systems[campaign.system]}</span>}
            <span>{text.access[table.access]}</span>
            <span>{text.seats.left(table.openSeats, table.seats)}</span>
          </p>
          {campaign && (
            <Link className="button button-primary" to={`/campaigns/${campaign.id}/table`}>
              <Play aria-hidden />
              {text.play}
            </Link>
          )}
          {!campaign && isGameMaster && (
            <button
              type="button"
              className="button button-primary"
              onClick={() => setDialog('switch')}
            >
              {text.choose}
            </button>
          )}
        </div>
      </header>
      <div className="campaign-columns">
        <div className="lobby-main">
          {table.requests && table.requests.length > 0 && (
            <RequestsPanel table={table} requests={table.requests} onChanged={onRefresh} />
          )}
          {table.description && <p className="campaign-text">{table.description}</p>}
          <section className="group">
            <h2>{text.campaignTitle}</h2>
            {campaign ? (
              <>
                <h3>{campaign.name}</h3>
                <p className={campaign.description ? 'campaign-text' : 'muted'}>
                  {campaign.description || copy.campaigns.noDescription}
                </p>
              </>
            ) : (
              <p className="muted">{isGameMaster ? text.chooseHint : text.waiting}</p>
            )}
            {campaign && isGameMaster && (
              <div className="campaign-actions">
                <button type="button" className="button" onClick={() => setDialog('switch')}>
                  <ArrowLeftRight aria-hidden />
                  {text.switch}
                </button>
                <Link className="button" to={`/campaigns/${campaign.id}`}>
                  {text.details}
                </Link>
              </div>
            )}
          </section>
          {presence.heroes && (
            <HeroList
              table={table}
              heroes={presence.heroes}
              mustChoose={mustChoose(account.id, presence.characters, presence.heroes)}
            />
          )}
          {table.kept && table.kept.length > 0 && <Kept table={table} onChange={onChange} />}
        </div>
        <aside className="campaign-side">
          <GroupPanel table={table} presence={presence} onChanged={onRefresh} />
          {table.inviteCode !== undefined && <InvitePanel table={table} onChange={onChange} />}
          {table.isOwner && (
            <div className="campaign-actions">
              <button type="button" className="button" onClick={() => setDialog('edit')}>
                <Pencil aria-hidden />
                {text.edit}
              </button>
              {table.members.length > 1 && (
                <button type="button" className="button" onClick={() => setDialog('roles')}>
                  <Crown aria-hidden />
                  {text.roles.title}
                </button>
              )}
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
        <TableForm
          table={table}
          onClose={close}
          onSaved={(saved) => {
            onChange(saved);
            close();
          }}
        />
      )}
      {dialog === 'roles' && (
        <RolesDialog
          table={table}
          onClose={close}
          onSaved={(saved) => {
            onChange(saved);
            close();
          }}
        />
      )}
      {dialog === 'switch' && (
        <SwitchDialog
          table={table}
          onClose={close}
          onSwitched={(switched) => {
            onChange(switched);
            close();
          }}
        />
      )}
      {dialog === 'remove' && (
        <ConfirmDialog
          title={text.removal.title(table.name)}
          body={text.removal.body}
          confirm={text.removal.confirm}
          onClose={close}
          onConfirm={async () => {
            await api.removeTable(table.id);
            await navigate('/', { replace: true });
          }}
        />
      )}
    </main>
  );
}

/** The campaigns the table played before, which only the game master sees. */
function Kept({ table, onChange }: Pick<LobbyProps, 'table' | 'onChange'>) {
  const { busy, error, submit } = useSubmit();
  return (
    <section className="group">
      <h2>{text.keptTitle}</h2>
      <p className="muted">{text.keptHint}</p>
      <ul className="kept">
        {table.kept?.map(({ id, name }) => (
          <li key={id}>
            <Link to={`/campaigns/${id}`}>{name}</Link>
            <span className="campaign-actions">
              <button
                type="button"
                className="button"
                disabled={busy}
                aria-label={text.resumeNamed(name)}
                onClick={() =>
                  void submit(async () => onChange(await api.playCampaign(table.id, id)))
                }
              >
                {text.resume}
              </button>
              <button
                type="button"
                className="button"
                disabled={busy}
                aria-label={text.releaseNamed(name)}
                onClick={() =>
                  void submit(async () => onChange(await api.releaseCampaign(table.id, id)))
                }
              >
                {text.release}
              </button>
            </span>
          </li>
        ))}
      </ul>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}

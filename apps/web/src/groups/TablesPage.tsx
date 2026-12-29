import type { OwnRequest, TableSummary } from '@app/shared';
import { Globe, Plus, Search, UsersRound } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAccount } from '../account/account-context.js';
import { api, errorText } from '../api.js';
import { TABLE_ART } from '../brand/art.js';
import { ReadyCampaigns } from '../campaigns/ReadyCampaigns.js';
import { copy } from '../copy.js';
import { LoadError, Loading } from '../ui/Notice.js';
import { useLoad } from '../ui/use-load.js';
import { Notices } from './Notices.js';
import { TableCover } from './TableCover.js';
import { TableForm } from './TableForm.js';

const text = copy.tables;

async function loadHome(): Promise<{
  readonly tables: readonly TableSummary[];
  readonly requests: readonly OwnRequest[];
}> {
  const [tables, requests] = await Promise.all([api.tables(), api.requests()]);
  return { tables, requests };
}

/** The home page: every table the person runs or plays at, last changed first. */
export function TablesPage() {
  const navigate = useNavigate();
  const { displayName } = useAccount();
  const { result, retry, refresh } = useLoad(loadHome);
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
  const tables = result.state === 'ready' ? result.data.tables : undefined;
  const last = tables?.[0];
  const notices = result.state === 'ready' && <Notices {...result.data} onChanged={refresh} />;

  return (
    <main className="page">
      {result.state === 'loading' && <Loading />}
      {result.state === 'failed' && <LoadError message={errorText(result.error)} onRetry={retry} />}
      {tables && !last && (
        <>
          <Welcome title={text.emptyTitle} line={text.emptyBody}>
            {createButton(true)}
            <Link className="button" to="/find">
              <Search aria-hidden />
              {text.find.action}
            </Link>
          </Welcome>
          {notices}
          <ReadyCampaigns as="h2" />
        </>
      )}
      {tables && last && (
        <>
          <Welcome title={copy.home.greeting(displayName)} line={copy.home.line}>
            <Link className="button button-primary" to={`/tables/${last.id}`}>
              <UsersRound aria-hidden />
              <span className="button-text">{copy.home.resume(last.name)}</span>
            </Link>
            {createButton(false)}
          </Welcome>
          {notices}
          <header className="page-header">
            <h2>{text.title}</h2>
          </header>
          <ul className="campaigns">
            {tables.map((table) => (
              <TableCard key={table.id} table={table} />
            ))}
          </ul>
        </>
      )}
      {creating && (
        <TableForm
          onClose={() => setCreating(false)}
          onSaved={({ id }) => void navigate(`/tables/${id}`)}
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

function TableCard({ table }: { readonly table: TableSummary }) {
  return (
    <li className={`campaign-card campaign-card-${table.role}`}>
      <TableCover campaign={table.campaign} />
      <div className="campaign-card-body">
        <p className="facts">
          <span className={`role role-${table.role}`}>{copy.roles[table.role]}</span>
          <span className="fact-icon">
            <UsersRound aria-hidden />
            {text.people(table.memberCount)}
          </span>
          {table.access !== 'private' && (
            <span className="fact-icon">
              <Globe aria-hidden />
              {text.publicTable}
            </span>
          )}
        </p>
        <h3>
          <Link to={`/tables/${table.id}`}>{table.name}</Link>
        </h3>
        <p className="campaign-card-text">
          {table.campaign ? text.playing(table.campaign.name) : text.noCampaign}
        </p>
      </div>
    </li>
  );
}

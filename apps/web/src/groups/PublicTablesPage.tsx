import { LANGUAGES } from '@app/dnd5e';
import { TABLE_SEARCH_MAX, type PublicTable } from '@app/shared';
import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { api, errorText } from '../api.js';
import { copy } from '../copy.js';
import { LANGUAGE_NAMES } from '../language.js';
import { Field } from '../ui/Field.js';
import { LoadError, Loading } from '../ui/Notice.js';
import { useLoad } from '../ui/use-load.js';
import { useSubmit } from '../ui/use-submit.js';
import { PublicTableFacts } from './PublicTableFacts.js';
import { TableCover } from './TableCover.js';

const text = copy.tables;

const WAYS = ['open', 'closed'] as const;

/** How long to wait for the next letter before searching. */
const TYPING_MS = 300;

/**
 * Every public table, to search and choose from. The filters are in the address, so going
 * back from a table finds the list as it was.
 */
export function PublicTablesPage() {
  const [params, setParams] = useSearchParams();
  const search = params.get('search') ?? '';
  const language = LANGUAGES.find((known) => known === params.get('language'));
  const access = WAYS.find((known) => known === params.get('access'));
  const free = params.get('free') === '1';
  const [typed, setTyped] = useState(search);

  const filter = useCallback(
    (name: string, value: string) =>
      setParams(
        (current) => {
          const next = new URLSearchParams(current);
          if (value) next.set(name, value);
          else next.delete(name);
          return next;
        },
        { replace: true },
      ),
    [setParams],
  );
  const wanted = typed.trim();
  useEffect(() => {
    if (wanted === search) return;
    const timer = setTimeout(() => filter('search', wanted), TYPING_MS);
    return () => clearTimeout(timer);
  }, [wanted, search, filter]);

  return (
    <main className="page">
      <header className="page-header">
        <div>
          <h1>{text.find.title}</h1>
          <p className="muted">{text.find.intro}</p>
        </div>
      </header>
      <form
        className="find-filters"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          filter('search', wanted);
        }}
      >
        <Field label={text.find.search}>
          {(control) => (
            <input
              {...control}
              type="search"
              autoComplete="off"
              maxLength={TABLE_SEARCH_MAX}
              placeholder={text.find.searchPlaceholder}
              value={typed}
              onChange={({ target }) => setTyped(target.value)}
            />
          )}
        </Field>
        <Field label={text.find.language}>
          {(control) => (
            <select
              {...control}
              value={language ?? ''}
              onChange={({ target }) => filter('language', target.value)}
            >
              <option value="">{text.find.anyLanguage}</option>
              {LANGUAGES.map((option) => (
                <option key={option} value={option} lang={option}>
                  {LANGUAGE_NAMES[option]}
                </option>
              ))}
            </select>
          )}
        </Field>
        <Field label={text.find.way}>
          {(control) => (
            <select
              {...control}
              value={access ?? ''}
              onChange={({ target }) => filter('access', target.value)}
            >
              <option value="">{text.find.anyWay}</option>
              {WAYS.map((option) => (
                <option key={option} value={option}>
                  {text.find.ways[option]}
                </option>
              ))}
            </select>
          )}
        </Field>
        <label className="check">
          <input
            type="checkbox"
            checked={free}
            onChange={({ target }) => filter('free', target.checked ? '1' : '')}
          />
          {text.find.free}
        </label>
      </form>
      <Results
        // Another search starts again from its first page.
        key={JSON.stringify([search, language, access, free])}
        filter={{ search, language, access, free }}
      />
    </main>
  );
}

type Filter = Omit<Parameters<typeof api.publicTables>[0], 'page'>;

function Results({ filter: { search, language, access, free } }: { readonly filter: Filter }) {
  const load = useCallback(
    (page: number) => api.publicTables({ search, language, access, free, page }),
    [search, language, access, free],
  );
  const { result, retry, replace } = useLoad(useCallback(() => load(0), [load]));
  const [pages, setPages] = useState(1);
  const { busy, error, submit } = useSubmit();

  if (result.state === 'loading') return <Loading />;
  if (result.state === 'failed') {
    return <LoadError message={errorText(result.error)} onRetry={retry} />;
  }
  const { tables, more } = result.data;
  if (tables.length === 0) {
    return (
      <div className="notice">
        <h2>{text.find.noneTitle}</h2>
        <p>{text.find.none}</p>
      </div>
    );
  }
  const loadMore = () =>
    void submit(async () => {
      const next = await load(pages);
      const known = new Set(tables.map(({ id }) => id));
      // A table created in the meantime pushes others to the next page.
      const others = next.tables.filter(({ id }) => !known.has(id));
      replace({ tables: [...tables, ...others], more: next.more });
      setPages(pages + 1);
    });
  return (
    <>
      <ul className="campaigns">
        {tables.map((table) => (
          <PublicTableCard key={table.id} table={table} />
        ))}
      </ul>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      {more && (
        <button type="button" className="button find-more" disabled={busy} onClick={loadMore}>
          {text.find.more}
        </button>
      )}
    </>
  );
}

function PublicTableCard({ table }: { readonly table: PublicTable }) {
  return (
    <li className="campaign-card">
      <TableCover campaign={table.campaign} />
      <div className="campaign-card-body">
        <PublicTableFacts table={table} />
        <h2>
          <Link to={`/tables/${table.id}`}>{table.name}</Link>
        </h2>
        <p className="muted">
          {table.campaign ? text.playing(table.campaign.name) : text.noCampaign}
        </p>
        {table.description && <p className="campaign-card-text">{table.description}</p>}
        <p className="muted">
          {table.standing === 'member' && text.find.yours}
          {table.standing === 'waiting' && text.find.asked}
          {(table.standing === 'outside' || table.standing === 'refused') &&
            text.find.runBy(table.gameMaster.displayName)}
        </p>
      </div>
    </li>
  );
}

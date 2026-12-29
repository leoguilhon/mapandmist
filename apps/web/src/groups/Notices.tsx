import type { OwnRequest, TableSummary } from '@app/shared';
import { Bell, X } from 'lucide-react';
import { Link } from 'react-router';
import { api } from '../api.js';
import { copy } from '../copy.js';
import { useSubmit } from '../ui/use-submit.js';

const text = copy.requests;

interface NoticesProps {
  readonly tables: readonly TableSummary[];
  readonly requests: readonly OwnRequest[];
  readonly onChanged: () => void;
}

/** What waits for an answer: from this person, and from the tables they asked to join. */
export function Notices({ tables, requests, onChanged }: NoticesProps) {
  const { busy, error, submit } = useSubmit();
  const asked = tables.filter(({ waiting }) => waiting);
  if (asked.length + requests.length === 0) return null;

  const putAway = (tableId: string) =>
    void submit(async () => {
      await api.withdrawRequest(tableId);
      onChanged();
    });

  return (
    <section className="notices" aria-labelledby="notices-title">
      <h2 id="notices-title">
        <Bell aria-hidden />
        {text.notices}
      </h2>
      <ul>
        {asked.map(({ id, name, waiting = 0 }) => (
          <li key={id}>
            <p>{text.waitingAt(waiting, name)}</p>
            <Link className="button" to={`/tables/${id}`} aria-label={text.answerAt(name)}>
              {text.answer}
            </Link>
          </li>
        ))}
        {requests.map(({ tableId, tableName, answer, isReachable }) => (
          <li key={tableId}>
            <p>{text.states[answer ?? 'waiting'](tableName)}</p>
            <span className="campaign-actions">
              {isReachable && answer !== 'refused' && (
                <Link
                  className="button"
                  to={`/tables/${tableId}`}
                  aria-label={text.openNamed(tableName)}
                >
                  {text.open}
                </Link>
              )}
              {answer ? (
                <button
                  type="button"
                  className="icon-button"
                  disabled={busy}
                  aria-label={text.putAwayNamed(tableName)}
                  title={text.putAwayNamed(tableName)}
                  onClick={() => putAway(tableId)}
                >
                  <X aria-hidden />
                </button>
              ) : (
                <button
                  type="button"
                  className="button"
                  disabled={busy}
                  aria-label={text.withdrawNamed(tableName)}
                  onClick={() => putAway(tableId)}
                >
                  {text.withdraw}
                </button>
              )}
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

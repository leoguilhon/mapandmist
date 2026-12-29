import type { JoinRequest, TableDetail } from '@app/shared';
import { Check, X } from 'lucide-react';
import { Link } from 'react-router';
import { api } from '../api.js';
import { copy } from '../copy.js';
import { Avatar } from '../profile/Avatar.js';
import { useSubmit } from '../ui/use-submit.js';

const text = copy.requests;

interface RequestsPanelProps {
  readonly table: TableDetail;
  readonly requests: readonly JoinRequest[];
  readonly onChanged: () => void;
}

/** Who asked to join the table, for its owner and its game master to answer. */
export function RequestsPanel({ table, requests, onChanged }: RequestsPanelProps) {
  const { busy, error, submit } = useSubmit();
  const isFull = table.openSeats === 0;

  const answer = (userId: string, accept: boolean) =>
    void submit(async () => {
      try {
        await api.answerRequest(table.id, userId, accept);
      } finally {
        // Also when it was refused: someone else may have answered first.
        onChanged();
      }
    });

  return (
    <section className="group">
      <h2>{text.title}</h2>
      {isFull && <p className="muted">{text.full}</p>}
      <ul className="requests">
        {requests.map((request) => (
          <li key={request.userId}>
            <p className="request-person">
              <Avatar name={request.displayName} looks={request} />
              {request.profileShared ? (
                <Link
                  to={`/people/${request.userId}`}
                  title={copy.profile.openOf(request.displayName)}
                >
                  {request.displayName}
                </Link>
              ) : (
                <span>{request.displayName}</span>
              )}
            </p>
            {request.message && <p className="request-message">{request.message}</p>}
            <span className="campaign-actions">
              <button
                type="button"
                className="button"
                disabled={busy || isFull}
                aria-label={text.acceptNamed(request.displayName)}
                onClick={() => answer(request.userId, true)}
              >
                <Check aria-hidden />
                {text.accept}
              </button>
              <button
                type="button"
                className="button"
                disabled={busy}
                aria-label={text.refuseNamed(request.displayName)}
                onClick={() => answer(request.userId, false)}
              >
                <X aria-hidden />
                {text.refuse}
              </button>
            </span>
          </li>
        ))}
      </ul>
      <p className="field-hint">{text.refuseHint}</p>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}

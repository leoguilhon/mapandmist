import { REQUEST_MESSAGE_MAX, type PublicTable } from '@app/shared';
import { LogIn, Send } from 'lucide-react';
import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { copy } from '../copy.js';
import { Field } from '../ui/Field.js';
import { useSubmit } from '../ui/use-submit.js';

const text = copy.tables.find;

/** How often to look whether a request was answered. */
const ANSWER_MS = 10_000;

interface WayInProps {
  readonly table: PublicTable;
  /** Loads the table again: from outside, or from inside after joining it. */
  readonly onChanged: () => void;
}

/** Joins an open table, or asks to join a closed one. */
export function WayIn({ table, onChanged }: WayInProps) {
  const { busy, error, submit } = useSubmit();
  const [message, setMessage] = useState('');
  const isWaiting = table.standing === 'waiting';
  const isFull = table.openSeats === 0;

  useEffect(() => {
    if (!isWaiting) return;
    const timer = setInterval(onChanged, ANSWER_MS);
    return () => clearInterval(timer);
  }, [isWaiting, onChanged]);

  const act = (action: () => Promise<unknown>) =>
    void submit(async () => {
      try {
        await action();
      } finally {
        // Also when it was refused: the last seat may have just gone.
        onChanged();
      }
    });
  const problem = error && (
    <p className="form-error" role="alert">
      {error}
    </p>
  );

  if (table.standing === 'refused') return <p>{text.inviteOnly}</p>;
  if (table.access === 'open') {
    return (
      <>
        {problem}
        <button
          type="button"
          className="button button-primary"
          disabled={busy || isFull}
          onClick={() => act(() => api.joinPublicTable(table.id))}
        >
          <LogIn aria-hidden />
          {text.join}
        </button>
        <p className="muted">{isFull ? text.full : text.joining}</p>
      </>
    );
  }
  if (isWaiting) {
    return (
      <>
        <p role="status">{text.waiting}</p>
        {problem}
        <button
          type="button"
          className="button"
          disabled={busy}
          onClick={() => act(() => api.withdrawRequest(table.id))}
        >
          {copy.requests.withdraw}
        </button>
      </>
    );
  }
  if (isFull) {
    return (
      <>
        {problem}
        <p className="muted">{text.fullClosed}</p>
      </>
    );
  }
  return (
    <form
      className="way-in"
      onSubmit={(event) => {
        event.preventDefault();
        act(() => api.askToJoin(table.id, { message }));
      }}
    >
      <Field label={text.message} hint={text.messageHint}>
        {(control) => (
          <textarea
            {...control}
            rows={2}
            maxLength={REQUEST_MESSAGE_MAX}
            value={message}
            onChange={({ target }) => setMessage(target.value)}
          />
        )}
      </Field>
      {problem}
      <button type="submit" className="button button-primary" disabled={busy}>
        <Send aria-hidden />
        {text.ask}
      </button>
    </form>
  );
}

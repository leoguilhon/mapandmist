import { copy } from '../copy.js';

/** A failed load, with a way to try again. */
export function LoadError({
  message,
  onRetry,
}: {
  readonly message: string;
  readonly onRetry: () => void;
}) {
  return (
    <div className="notice" role="alert">
      <p>{message}</p>
      <button type="button" className="button" onClick={onRetry}>
        {copy.common.retry}
      </button>
    </div>
  );
}

export function Loading() {
  return (
    <p className="loading" role="status">
      {copy.common.loading}
    </p>
  );
}

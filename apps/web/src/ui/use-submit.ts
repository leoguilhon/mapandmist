import { useState } from 'react';
import { errorText } from '../api.js';

/** Runs one request at a time and keeps the message of the last failure. */
export function useSubmit() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();

  async function submit(action: () => Promise<void>): Promise<void> {
    if (busy) return;
    setBusy(true);
    setError(undefined);
    try {
      await action();
    } catch (failure) {
      setError(errorText(failure));
    } finally {
      setBusy(false);
    }
  }

  return { busy, error, submit, clearError: () => setError(undefined) };
}

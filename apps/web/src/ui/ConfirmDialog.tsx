import type { ReactNode } from 'react';
import { copy } from '../copy.js';
import { Dialog } from './Dialog.js';
import { useSubmit } from './use-submit.js';

interface ConfirmDialogProps {
  readonly title: string;
  readonly body: string;
  readonly confirm: string;
  /** Whether it takes nothing away. */
  readonly isSafe?: boolean;
  /** Something to choose before confirming. */
  readonly children?: ReactNode;
  readonly onConfirm: () => Promise<void>;
  readonly onClose: () => void;
}

/** Asks before something that cannot be undone from here. The focus starts on Cancel. */
export function ConfirmDialog(props: ConfirmDialogProps) {
  const { title, body, confirm, isSafe = false, children, onConfirm, onClose } = props;
  const { busy, error, submit } = useSubmit();
  return (
    <Dialog title={title} onClose={onClose}>
      <div className="form">
        <p>{body}</p>
        {children}
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <div className="form-actions">
          <button type="button" className="button" data-autofocus onClick={onClose}>
            {copy.common.cancel}
          </button>
          <button
            type="button"
            className={isSafe ? 'button button-primary' : 'button button-danger'}
            disabled={busy}
            onClick={() => void submit(onConfirm)}
          >
            {confirm}
          </button>
        </div>
      </div>
    </Dialog>
  );
}

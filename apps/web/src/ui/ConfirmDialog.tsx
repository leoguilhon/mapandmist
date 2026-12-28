import { copy } from '../copy.js';
import { Dialog } from './Dialog.js';
import { useSubmit } from './use-submit.js';

interface ConfirmDialogProps {
  readonly title: string;
  readonly body: string;
  readonly confirm: string;
  readonly onConfirm: () => Promise<void>;
  readonly onClose: () => void;
}

/** Asks before something that cannot be undone from here. The focus starts on Cancel. */
export function ConfirmDialog({ title, body, confirm, onConfirm, onClose }: ConfirmDialogProps) {
  const { busy, error, submit } = useSubmit();
  return (
    <Dialog title={title} onClose={onClose}>
      <div className="form">
        <p>{body}</p>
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
            className="button button-danger"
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

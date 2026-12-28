import { X } from 'lucide-react';
import { useEffect, useId, useRef, type ReactNode } from 'react';
import { copy } from '../copy.js';

interface DialogProps {
  readonly title: string;
  readonly onClose: () => void;
  readonly children: ReactNode;
}

/**
 * A modal dialog, open while it is mounted. The browser keeps the focus inside
 * and handles Escape; the element marked data-autofocus gets the focus first.
 */
export function Dialog({ title, onClose, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    dialog?.querySelector<HTMLElement>('[data-autofocus]')?.focus();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby={titleId}
      onCancel={(event) => {
        // Not that of a dialog opened from this one, nor of its file pickers.
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        onClose();
      }}
    >
      <header className="dialog-header">
        <h2 id={titleId}>{title}</h2>
        <button
          type="button"
          className="icon-button"
          aria-label={copy.common.close}
          onClick={onClose}
        >
          <X aria-hidden />
        </button>
      </header>
      {children}
    </dialog>
  );
}

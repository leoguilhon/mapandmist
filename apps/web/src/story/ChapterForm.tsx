import { CHAPTER_NAME_MAX } from '@app/shared';
import { useState } from 'react';
import { copy } from '../copy.js';
import { Dialog } from '../ui/Dialog.js';
import { TextField } from '../ui/fields.js';
import { useSubmit } from '../ui/use-submit.js';

const text = copy.chapterForm;

interface ChapterFormProps {
  /** Empty for the pages without a chapter, which get one here. */
  readonly chapter: string;
  readonly onSave: (name: string) => Promise<void>;
  readonly onClose: () => void;
}

/** Gives a chapter another name on all of its pages at once. */
export function ChapterForm({ chapter, onSave, onClose }: ChapterFormProps) {
  const [name, setName] = useState(chapter);
  const { busy, error, submit } = useSubmit();
  return (
    <Dialog title={text.title} onClose={onClose}>
      <form
        className="form"
        onSubmit={(event) => {
          event.preventDefault();
          void submit(() => onSave(name));
        }}
      >
        <TextField
          label={text.name}
          hint={text.hint}
          data-autofocus
          required
          pattern=".*\S.*"
          autoComplete="off"
          maxLength={CHAPTER_NAME_MAX}
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <div className="form-actions">
          <button type="button" className="button" onClick={onClose}>
            {copy.common.cancel}
          </button>
          <button type="submit" className="button button-primary" disabled={busy}>
            {text.save}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

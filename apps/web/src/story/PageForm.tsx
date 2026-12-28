import {
  CHAPTER_NAME_MAX,
  PAGE_TEXT_MAX,
  PAGE_TITLE_MAX,
  type StoryPage,
  type StoryPageInput,
} from '@app/shared';
import { useId, useState } from 'react';
import { copy } from '../copy.js';
import { Dialog } from '../ui/Dialog.js';
import { Field } from '../ui/Field.js';
import { TextField } from '../ui/fields.js';
import { useSubmit } from '../ui/use-submit.js';

const text = copy.pageForm;

interface PageFormProps {
  /** The page to edit; a new one when left out. */
  readonly page: StoryPage | undefined;
  /** The chapters there are, to choose from; a new page starts in the last of them. */
  readonly chapters: readonly string[];
  readonly onSave: (input: StoryPageInput) => Promise<void>;
  readonly onRemove: () => void;
  readonly onClose: () => void;
}

export function PageForm({ page, chapters, onSave, onRemove, onClose }: PageFormProps) {
  const [input, setInput] = useState<StoryPageInput>({
    chapter: page?.chapter ?? chapters.at(-1) ?? '',
    title: page?.title ?? '',
    text: page?.text ?? '',
  });
  const { busy, error, submit } = useSubmit();
  const listId = useId();
  const fieldOf = (field: keyof StoryPageInput, maxLength: number) => ({
    maxLength,
    value: input[field],
    onChange: (event: { target: { value: string } }) =>
      setInput({ ...input, [field]: event.target.value }),
  });
  return (
    <Dialog title={page ? text.editTitle : text.createTitle} onClose={onClose}>
      <form
        className="form page-form"
        onSubmit={(event) => {
          event.preventDefault();
          void submit(() => onSave(input));
        }}
      >
        <div className="field-pair">
          <TextField
            label={text.title}
            hint={text.titleHint}
            data-autofocus
            required
            pattern=".*\S.*"
            placeholder={text.titlePlaceholder}
            {...fieldOf('title', PAGE_TITLE_MAX)}
          />
          <TextField
            label={text.chapter}
            list={listId}
            placeholder={text.chapterPlaceholder}
            {...fieldOf('chapter', CHAPTER_NAME_MAX)}
          />
          <datalist id={listId}>
            {chapters.filter(Boolean).map((chapter) => (
              <option key={chapter} value={chapter} />
            ))}
          </datalist>
        </div>
        <Field label={text.text}>
          {(control) => <textarea {...control} rows={14} {...fieldOf('text', PAGE_TEXT_MAX)} />}
        </Field>
        <details>
          <summary>{text.markup}</summary>
          <dl className="markup">
            {text.marks.map(([mark, effect]) => (
              <div key={mark}>
                <dt>
                  <code>{mark}</code>
                </dt>
                <dd>{effect}</dd>
              </div>
            ))}
          </dl>
        </details>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <div className="form-actions">
          {page && (
            <button type="button" className="button button-danger form-remove" onClick={onRemove}>
              {text.remove}
            </button>
          )}
          <button type="button" className="button" onClick={onClose}>
            {copy.common.cancel}
          </button>
          <button type="submit" className="button button-primary" disabled={busy}>
            {page ? text.saveChanges : text.create}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

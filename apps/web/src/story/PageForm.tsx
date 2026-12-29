import {
  CHAPTER_NAME_MAX,
  isLinkable,
  PAGE_TEXT_MAX,
  PAGE_TITLE_MAX,
  type StoryPage,
  type StoryPageInput,
} from '@app/shared';
import { useId, useRef, useState } from 'react';
import { copy } from '../copy.js';
import { Dialog } from '../ui/Dialog.js';
import { Field } from '../ui/Field.js';
import { TextField } from '../ui/fields.js';
import { useSubmit } from '../ui/use-submit.js';
import type { Chapter } from './pages.js';

const text = copy.pageForm;

interface PageFormProps {
  /** The page to edit; a new one when left out. */
  readonly page: StoryPage | undefined;
  /** The ones there are, to choose from and to link to; a new page starts in the last. */
  readonly chapters: readonly Chapter[];
  readonly onSave: (input: StoryPageInput) => Promise<void>;
  readonly onRemove: () => void;
  readonly onClose: () => void;
}

export function PageForm({ page, chapters, onSave, onRemove, onClose }: PageFormProps) {
  const [input, setInput] = useState<StoryPageInput>({
    chapter: page?.chapter ?? chapters.at(-1)?.name ?? '',
    title: page?.title ?? '',
    text: page?.text ?? '',
  });
  const { busy, error, submit } = useSubmit();
  const listId = useId();
  const linkId = useId();
  const textRef = useRef<HTMLTextAreaElement>(null);
  const linkable = chapters.flatMap(({ name, pages }) => {
    const titles = pages.map(({ title }) => title).filter(isLinkable);
    return titles.length > 0 ? [{ name, titles }] : [];
  });

  /** Where the text is being written; words that are selected become the ones of the link. */
  function addLink(name: string) {
    const area = textRef.current;
    if (!area) return;
    const { selectionStart: start, selectionEnd: end } = area;
    const words = area.value.slice(start, end).trim();
    const link = isLinkable(words) && words !== name ? `[[${name}|${words}]]` : `[[${name}]]`;
    if (area.value.length - (end - start) + link.length > PAGE_TEXT_MAX) return;
    area.setRangeText(link, start, end, 'end');
    setInput({ ...input, text: area.value });
    area.focus();
  }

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
            {chapters.map(({ name }) => name && <option key={name} value={name} />)}
          </datalist>
        </div>
        <Field label={text.text}>
          {(control) => (
            <textarea {...control} ref={textRef} rows={12} {...fieldOf('text', PAGE_TEXT_MAX)} />
          )}
        </Field>
        {linkable.length > 0 && (
          <div className="page-link">
            <label htmlFor={linkId}>{text.link}</label>
            <select id={linkId} value="" onChange={(event) => addLink(event.target.value)}>
              <option value="" disabled>
                {text.linkChoose}
              </option>
              {linkable.map(({ name, titles }) => (
                <optgroup key={name} label={name || copy.story.noChapter}>
                  {isLinkable(name) && <option value={name}>{text.linkChapter}</option>}
                  {titles.map((title) => (
                    <option key={title} value={title}>
                      {title}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
        )}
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

import type { Character } from '@app/shared';
import { BookmarkCheck, BookmarkPlus } from 'lucide-react';
import { useState } from 'react';
import { api } from '../api.js';
import { copy } from '../copy.js';
import { useSubmit } from '../ui/use-submit.js';

const text = copy.keeping;

/** Copies a character to the profile of the person, to play them elsewhere too. */
export function SaveCharacter({ character }: { readonly character: Character }) {
  const { busy, error, submit } = useSubmit();
  /** The character as it was copied: any change makes it worth copying again. */
  const [saved, setSaved] = useState<Character>();
  const isSaved = saved === character;
  return (
    <>
      <button
        type="button"
        className="button"
        title={text.hint}
        disabled={busy || isSaved}
        onClick={() =>
          void submit(async () => {
            await api.saveCharacter(character.id);
            setSaved(character);
          })
        }
      >
        {isSaved ? <BookmarkCheck aria-hidden /> : <BookmarkPlus aria-hidden />}
        {isSaved ? text.saved : text.save}
      </button>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </>
  );
}

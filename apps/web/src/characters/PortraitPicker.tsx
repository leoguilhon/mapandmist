import { HERO_ARTWORK, HERO_FACE } from '@app/artwork/heroes';
import type { Crop, PictureSize } from '@app/shared';
import { ImageUp } from 'lucide-react';
import { useEffect, useEffectEvent, useId, useState, type ReactNode } from 'react';
import { api, checkImage } from '../api.js';
import { copy } from '../copy.js';
import { CropDialog } from '../ui/CropDialog.js';
import { ImageInput } from '../ui/ImageInput.js';
import { useObjectUrl } from '../ui/use-object-url.js';
import { useSubmit } from '../ui/use-submit.js';

const text = copy.portrait;

/** A picture of theirs, or one of those that come with the platform, by its name. */
type Picture = { readonly file: File } | { readonly look: string };

/** A picture with the square of it that shows on lists and on the map. */
export type PortraitChoice = Picture & { readonly crop: Crop; readonly size: PictureSize };

interface PortraitPickerProps {
  readonly hasPortrait: boolean;
  /** The suggested one that was chosen, if any. */
  readonly look?: string | undefined;
  readonly disabled?: boolean;
  readonly hint: string;
  /** More buttons, beside the one that sends a picture. */
  readonly children?: ReactNode;
  readonly onChoose: (choice: PortraitChoice) => Promise<void> | void;
}

/**
 * The ways to get a portrait: a file, a paste, a drop, or one of the suggested ones.
 * Every way goes through the choice of what the token shows.
 */
export function PortraitPicker({
  hasPortrait,
  look,
  disabled = false,
  hint,
  children,
  onChoose,
}: PortraitPickerProps) {
  /** The one that waits for its square to be chosen. */
  const [picture, setPicture] = useState<Picture>();
  const file = picture && 'file' in picture ? picture.file : undefined;
  const fileUrl = useObjectUrl(file);
  const url = picture && 'look' in picture ? urlOf(picture.look) : fileUrl;
  const { busy, error, submit } = useSubmit();
  const hintId = useId();
  const suggestedId = useId();

  const choose = (chosen: File) =>
    void submit(async () => setPicture({ file: checkImage(chosen) }));
  function take(event: { preventDefault: () => void }, data: DataTransfer | null) {
    const taken = data?.files[0];
    // Another dialog on top of this one has its own use for what is pasted.
    if (!taken || picture || disabled) return;
    event.preventDefault();
    choose(taken);
  }
  const paste = useEffectEvent((event: ClipboardEvent) => take(event, event.clipboardData));
  useEffect(() => {
    const listener = (event: ClipboardEvent) => paste(event);
    document.addEventListener('paste', listener);
    return () => document.removeEventListener('paste', listener);
  }, []);

  return (
    <div
      className="portrait-picker"
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        // Anything else that is dropped would open in place of the page.
        event.preventDefault();
        take(event, event.dataTransfer);
      }}
    >
      <div className="portrait-actions">
        <ImageInput describedBy={hintId} disabled={busy || disabled} onFile={choose}>
          <ImageUp aria-hidden />
          {hasPortrait ? copy.pictures.change : copy.pictures.choose}
        </ImageInput>
        {children}
      </div>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <p id={hintId} className="field-hint">
        {hint}
      </p>
      <p id={suggestedId} className="portrait-suggested-title">
        {text.suggested}
      </p>
      <ul className="portrait-suggested" aria-labelledby={suggestedId}>
        {Object.entries(HERO_ARTWORK).map(([name, imageId]) => (
          <li key={name}>
            <button
              type="button"
              aria-label={text.looks[name]}
              aria-pressed={name === look}
              title={text.looks[name]}
              disabled={disabled}
              onClick={() => setPicture({ look: name })}
            >
              <img src={api.smallImageUrl(imageId)} alt="" loading="lazy" />
            </button>
          </li>
        ))}
      </ul>
      {picture && url && (
        <CropDialog
          picture={url}
          start={'look' in picture ? HERO_FACE : undefined}
          onClose={() => setPicture(undefined)}
          onDone={async (crop, { naturalWidth: width, naturalHeight: height }) => {
            await onChoose({ ...picture, crop, size: { width, height } });
            setPicture(undefined);
          }}
        />
      )}
    </div>
  );
}

/** Where to see a suggested portrait. */
export function urlOf(look: string): string | undefined {
  const imageId = HERO_ARTWORK[look];
  return imageId && api.imageUrl(imageId);
}

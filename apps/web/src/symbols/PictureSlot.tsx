import { ImageUp, Undo2, X } from 'lucide-react';
import { useId } from 'react';
import { api } from '../api.js';
import { copy } from '../copy.js';
import { ImageInput } from '../ui/ImageInput.js';
import { SquareImageInput } from '../ui/SquareImageInput.js';
import { useSubmit } from '../ui/use-submit.js';

const text = copy.pictures;

/** How the game master changes a picture. */
export interface PictureActions {
  /** Where the picture will show. */
  readonly hint: string;
  /** Whether only a square of it shows, as on tokens. */
  readonly isSquare: boolean;
  readonly onChoose: (file: File) => Promise<void>;
  /** Undefined when there is nothing of theirs to remove. */
  readonly onRemove: (() => Promise<void>) | undefined;
  /** Whether the picture that comes with the platform shows again after that. */
  readonly isUndo: boolean;
}

interface PictureSlotProps {
  readonly name: string;
  readonly imageId: string | undefined;
  /** Undefined for who can only look. */
  readonly actions?: PictureActions | undefined;
}

/** The picture of a creature or an item in full, and what the game master can do with it. */
export function PictureSlot({ name, imageId, actions }: PictureSlotProps) {
  const { busy, error, submit } = useSubmit();
  const hintId = useId();
  if (!imageId && !actions) return null;
  const onRemove = actions?.onRemove;
  const Input = actions?.isSquare ? SquareImageInput : ImageInput;
  return (
    <div className="picture-slot">
      {imageId && <img src={api.imageUrl(imageId)} alt={text.of(name)} />}
      {actions && (
        <div className="picture-slot-actions">
          <Input
            describedBy={hintId}
            disabled={busy}
            onFile={(file) => void submit(() => actions.onChoose(file))}
          >
            <ImageUp aria-hidden />
            {busy ? text.sending : imageId ? text.change : text.choose}
          </Input>
          {imageId && onRemove && (
            <button
              type="button"
              className="button"
              disabled={busy}
              onClick={() => void submit(onRemove)}
            >
              {actions.isUndo ? <Undo2 aria-hidden /> : <X aria-hidden />}
              {actions.isUndo ? text.restore : text.remove}
            </button>
          )}
          <p id={hintId} className="field-hint">
            {actions.hint}
          </p>
        </div>
      )}
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

import { api } from '../api.js';
import { copy } from '../copy.js';
import { ConfirmDialog } from '../ui/ConfirmDialog.js';

const text = copy.gallery;

interface GalleryDialogProps {
  readonly character: {
    readonly id: string;
    readonly name: string;
    readonly inGallery: boolean | null;
  };
  readonly onChanged: () => Promise<void>;
  readonly onClose: () => void;
}

/** Asks before a character goes public, and before it leaves the gallery. */
export function GalleryDialog({
  character: { id, name, inGallery },
  onChanged,
  onClose,
}: GalleryDialogProps) {
  const words = inGallery ? text.hiding : text.sharing;
  return (
    <ConfirmDialog
      title={words.title(name)}
      body={words.body}
      confirm={words.confirm}
      isSafe={!inGallery}
      onClose={onClose}
      onConfirm={async () => {
        await api.shareCharacter(id, { inGallery: !inGallery });
        await onChanged();
      }}
    />
  );
}

import type { Character } from '@app/shared';
import { Crop as CropIcon, UserRound, X } from 'lucide-react';
import { useState } from 'react';
import { api } from '../api.js';
import { copy } from '../copy.js';
import { CropDialog } from '../ui/CropDialog.js';
import { Dialog } from '../ui/Dialog.js';
import { useSubmit } from '../ui/use-submit.js';
import { PortraitPicker } from './PortraitPicker.js';

const text = copy.portrait;

interface PortraitDialogProps {
  readonly campaignId: string;
  readonly character: Character;
  readonly onClose: () => void;
}

/**
 * The whole portrait, and the ways to get another one. It closes with the face chosen,
 * which then shows on the sheet behind it.
 */
export function PortraitDialog({ campaignId, character, onClose }: PortraitDialogProps) {
  const { id, name, portrait } = character;
  const [isCutting, setIsCutting] = useState(false);
  const { busy, error, submit } = useSubmit();

  return (
    <Dialog title={text.title(name)} onClose={onClose}>
      <div className="portrait">
        {portrait ? (
          <img
            className="portrait-whole"
            src={api.imageUrl(portrait.imageId)}
            alt={copy.pictures.of(name)}
          />
        ) : (
          <div className="portrait-empty">
            <UserRound aria-hidden />
            <p>{text.empty}</p>
          </div>
        )}
        <PortraitPicker
          hasPortrait={!!portrait}
          disabled={busy || isCutting}
          hint={text.hint}
          onChoose={async (choice) => {
            await api.setPortrait(campaignId, id, choice);
            onClose();
          }}
        >
          {portrait && (
            <>
              <button type="button" className="button" onClick={() => setIsCutting(true)}>
                <CropIcon aria-hidden />
                {text.cut}
              </button>
              <button
                type="button"
                className="button"
                disabled={busy}
                onClick={() => void submit(() => api.removePortrait(campaignId, id))}
              >
                <X aria-hidden />
                {copy.pictures.remove}
              </button>
            </>
          )}
        </PortraitPicker>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
      </div>
      {isCutting && portrait && (
        <CropDialog
          picture={api.imageUrl(portrait.imageId)}
          start={portrait.crop}
          onClose={() => setIsCutting(false)}
          onDone={async (crop) => {
            await api.cropPortrait(campaignId, id, crop);
            onClose();
          }}
        />
      )}
    </Dialog>
  );
}

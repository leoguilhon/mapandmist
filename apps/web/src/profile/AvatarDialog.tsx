import { HERO_ARTWORK } from '@app/artwork/heroes';
import type { OwnProfile } from '@app/shared';
import { ImageUp, Trash2 } from 'lucide-react';
import { useId } from 'react';
import { api } from '../api.js';
import { copy } from '../copy.js';
import { Dialog } from '../ui/Dialog.js';
import { SquareImageInput } from '../ui/SquareImageInput.js';
import { useSubmit } from '../ui/use-submit.js';
import { Avatar } from './Avatar.js';

const text = copy.profile.avatar;

interface AvatarDialogProps {
  readonly profile: OwnProfile;
  readonly onChange: (profile: OwnProfile) => void;
  readonly onClose: () => void;
}

/** Someone's picture: one they send, or one of those that come with the platform. */
export function AvatarDialog({ profile, onChange, onClose }: AvatarDialogProps) {
  const { busy, error, submit } = useSubmit();
  const hintId = useId();
  const suggestedId = useId();
  const change = (work: () => Promise<OwnProfile>) =>
    void submit(async () => {
      onChange(await work());
      onClose();
    });
  return (
    <Dialog title={text.title} onClose={onClose}>
      <div className="form">
        <div className="avatar-now">
          <Avatar name={profile.displayName} looks={profile} large />
          <div className="portrait-actions">
            <SquareImageInput
              describedBy={hintId}
              disabled={busy}
              onFile={(file) => change(() => api.setAvatar(file))}
            >
              <ImageUp aria-hidden />
              {text.send}
            </SquareImageInput>
            {profile.avatarId && (
              <button
                type="button"
                className="button button-quiet"
                disabled={busy}
                onClick={() => change(api.removeAvatar)}
              >
                <Trash2 aria-hidden />
                {text.remove}
              </button>
            )}
          </div>
        </div>
        <p id={hintId} className="field-hint">
          {text.hint}
        </p>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <div className="portrait-picker">
          <p id={suggestedId} className="portrait-suggested-title">
            {text.suggested}
          </p>
          <ul className="portrait-suggested" aria-labelledby={suggestedId}>
            {Object.entries(HERO_ARTWORK).map(([look, imageId]) => (
              <li key={look}>
                <button
                  type="button"
                  aria-label={copy.portrait.looks[look]}
                  title={copy.portrait.looks[look]}
                  disabled={busy}
                  onClick={() => change(() => api.suggestAvatar(look))}
                >
                  <img src={api.smallImageUrl(imageId)} alt="" loading="lazy" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Dialog>
  );
}

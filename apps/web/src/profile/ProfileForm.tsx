import {
  BIO_MAX,
  DISPLAY_NAME_MAX,
  PLAY_STYLES,
  type OwnProfile,
  type ProfileInput,
} from '@app/shared';
import { useState, type FormEvent } from 'react';
import { STYLE_ART } from '../brand/art.js';
import { copy } from '../copy.js';
import { Dialog } from '../ui/Dialog.js';
import { Field } from '../ui/Field.js';
import { useSubmit } from '../ui/use-submit.js';

const text = copy.profile.form;

interface ProfileFormProps {
  readonly profile: OwnProfile;
  readonly onSave: (input: ProfileInput) => Promise<void>;
  readonly onClose: () => void;
}

/** What people tell about themselves. */
export function ProfileForm({ profile, onSave, onClose }: ProfileFormProps) {
  const [playStyle, setPlayStyle] = useState(profile.chosenStyle);
  const { busy, error, submit } = useSubmit();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (name: string) => String(form.get(name) ?? '');
    void submit(() => onSave({ displayName: value('displayName'), bio: value('bio'), playStyle }));
  }

  return (
    <Dialog title={text.title} onClose={onClose}>
      <form className="form profile-form" onSubmit={handleSubmit}>
        <Field label={copy.account.displayName} hint={copy.account.displayNameHint}>
          {(control) => (
            <input
              {...control}
              name="displayName"
              autoComplete="nickname"
              required
              minLength={2}
              maxLength={DISPLAY_NAME_MAX}
              defaultValue={profile.displayName}
            />
          )}
        </Field>
        <Field label={text.bio} hint={text.bioHint}>
          {(control) => (
            <textarea
              {...control}
              name="bio"
              rows={3}
              maxLength={BIO_MAX}
              defaultValue={profile.bio}
            />
          )}
        </Field>
        <fieldset className="style-choices">
          <legend>{text.style}</legend>
          {([null, ...PLAY_STYLES] as const).map((style) => (
            <label key={style ?? 'auto'}>
              <input
                type="radio"
                name="playStyle"
                checked={playStyle === style}
                onChange={() => setPlayStyle(style)}
              />
              <img src={STYLE_ART[style ?? 'new']} alt="" />
              <span>{text.styles[style ?? 'auto']}</span>
            </label>
          ))}
        </fieldset>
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

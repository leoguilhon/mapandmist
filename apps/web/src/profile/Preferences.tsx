import { ACCENTS, type OwnProfile, type PreferencesInput } from '@app/shared';
import { useSignedIn } from '../account/account-context.js';
import { LanguageSelect } from '../account/LanguageSelect.js';
import { api } from '../api.js';
import { copy } from '../copy.js';
import { useSubmit } from '../ui/use-submit.js';
import { formatDay } from './dates.js';

const text = copy.profile.preferences;
const { information } = copy.profile;

interface PreferencesProps {
  readonly profile: OwnProfile;
  readonly onChange: (profile: OwnProfile) => void;
}

/** What someone chose for themself; every change is saved at once. */
export function Preferences({ profile, onChange }: PreferencesProps) {
  const { onLanguage } = useSignedIn();
  const { busy, error, submit } = useSubmit();
  const { accent, profileShared } = profile;
  const prefer = (changes: Partial<PreferencesInput>) =>
    void submit(async () =>
      onChange(await api.setPreferences({ accent, profileShared, ...changes })),
    );
  return (
    <section className="card" aria-labelledby="preferences-title">
      <h2 id="preferences-title">{text.title}</h2>
      <fieldset className="accents" disabled={busy}>
        <legend>{text.accent}</legend>
        {ACCENTS.map((option) => (
          <label key={option} className={`accent-${option}`} title={text.accents[option]}>
            <input
              type="radio"
              name="accent"
              aria-label={text.accents[option]}
              checked={option === accent}
              onChange={() => prefer({ accent: option })}
            />
          </label>
        ))}
      </fieldset>
      <div className="preference">
        <span className="preference-label" aria-hidden>
          {text.language}
        </span>
        <LanguageSelect onChoose={onLanguage} />
      </div>
      <div>
        <label className="check">
          <input
            type="checkbox"
            aria-describedby="shared-hint"
            checked={profileShared}
            disabled={busy}
            onChange={({ target }) => prefer({ profileShared: target.checked })}
          />
          {text.shared}
        </label>
        <p id="shared-hint" className="field-hint">
          {text.sharedHint}
        </p>
      </div>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}

/** What the platform knows about the account. */
export function Information({ profile }: { readonly profile: OwnProfile }) {
  const { account } = useSignedIn();
  return (
    <section className="card" aria-labelledby="information-title">
      <h2 id="information-title">{information.title}</h2>
      <dl className="information">
        <div>
          <dt>{information.email}</dt>
          <dd>{account.email}</dd>
          <dd className="field-hint">{information.emailHint}</dd>
        </div>
        <div>
          <dt>{information.since}</dt>
          <dd>{formatDay(profile.memberSince)}</dd>
        </div>
      </dl>
    </section>
  );
}

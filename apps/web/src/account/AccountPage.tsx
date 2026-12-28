import { DISPLAY_NAME_MAX, EMAIL_MAX, PASSWORD_MAX, PASSWORD_MIN } from '@app/shared';
import type { Account, InvitePreview } from '@app/shared';
import { useEffect, useState, type FormEvent } from 'react';
import { useParams } from 'react-router';
import { api } from '../api.js';
import { MIST_ART } from '../brand/art.js';
import { Logo } from '../brand/Logo.js';
import { copy } from '../copy.js';
import { chooseBeforeSigningIn, chosenLanguage, inLanguageOf, language } from '../language.js';
import { CoverMap } from '../map/CoverMap.js';
import { Field } from '../ui/Field.js';
import { useSubmit } from '../ui/use-submit.js';
import { LanguageSelect } from './LanguageSelect.js';

const text = copy.account;

/**
 * Sign-in and sign-up, for people without a session. Someone who came by an
 * invite link sees the invitation, and starts by creating an account.
 */
export function AccountPage({ onSignedIn }: { readonly onSignedIn: (account: Account) => void }) {
  const { code } = useParams();
  const [signingUp, setSigningUp] = useState(code !== undefined);
  const [invite, setInvite] = useState<InvitePreview>();
  const { busy, error, submit, clearError } = useSubmit();

  useEffect(() => {
    if (!code) return;
    let current = true;
    // Without an answer this is the usual page; the invitation explains itself after signing in.
    api.invite(code).then(
      (preview) => current && setInvite(preview),
      () => undefined,
    );
    return () => {
      current = false;
    };
  }, [code]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (name: string) => String(form.get(name) ?? '');
    const credentials = { email: value('email'), password: value('password') };
    void submit(async () => {
      const account = signingUp
        ? await api.register({ ...credentials, displayName: value('displayName'), language })
        : await api.signIn({ ...credentials, language: chosenLanguage() });
      onSignedIn(await inLanguageOf(account));
    });
  }

  const title = signingUp ? text.signUpTitle : text.signInTitle;
  return (
    <main className="account">
      <div className="account-map">
        {invite ? (
          <CoverMap biome={invite.coverBiome} seed={invite.coverSeed} />
        ) : (
          <img src={MIST_ART} alt="" />
        )}
        <div className="account-pitch">
          {invite ? (
            <>
              <p className="account-tagline">{copy.invite.from(invite.gameMaster)}</p>
              <p className="account-title">{invite.campaignName}</p>
            </>
          ) : (
            <p className="account-title">{text.pitch}</p>
          )}
        </div>
      </div>
      <section className="account-panel">
        <header className="account-header">
          <Logo />
          <LanguageSelect onChoose={chooseBeforeSigningIn} />
        </header>
        <form key={title} className="form" onSubmit={handleSubmit}>
          <h1>{title}</h1>
          {signingUp && (
            <Field label={text.displayName} hint={text.displayNameHint}>
              {(control) => (
                <input
                  {...control}
                  name="displayName"
                  autoComplete="nickname"
                  required
                  minLength={2}
                  maxLength={DISPLAY_NAME_MAX}
                />
              )}
            </Field>
          )}
          <Field label={text.email}>
            {(control) => (
              <input
                {...control}
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={EMAIL_MAX}
              />
            )}
          </Field>
          <Field label={text.password} {...(signingUp ? { hint: text.passwordHint } : {})}>
            {(control) => (
              <input
                {...control}
                name="password"
                type="password"
                autoComplete={signingUp ? 'new-password' : 'current-password'}
                required
                minLength={signingUp ? PASSWORD_MIN : undefined}
                maxLength={PASSWORD_MAX}
              />
            )}
          </Field>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="button button-primary" disabled={busy}>
            {signingUp ? text.signUp : text.signIn}
          </button>
        </form>
        <p className="account-switch">
          {signingUp ? text.toSignIn : text.toSignUp}{' '}
          <button
            type="button"
            className="link-button"
            onClick={() => {
              clearError();
              setSigningUp(!signingUp);
            }}
          >
            {signingUp ? text.signIn : text.signUp}
          </button>
        </p>
      </section>
    </main>
  );
}

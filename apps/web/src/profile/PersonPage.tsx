import type { Profile } from '@app/shared';
import { ArrowLeft } from 'lucide-react';
import { useCallback } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { useAccount } from '../account/account-context.js';
import { api, ApiError, errorText } from '../api.js';
import { copy } from '../copy.js';
import { LoadError, Loading } from '../ui/Notice.js';
import { useLoad } from '../ui/use-load.js';
import { CharacterCard } from './CharacterCard.js';
import { ProfileView } from './ProfileView.js';

const text = copy.profile;

/** The profile of someone the person plays with. */
export function PersonPage() {
  const { id = '' } = useParams();
  const account = useAccount();
  // Another person is another page, which starts by loading.
  return id === account.id ? <Navigate to="/profile" replace /> : <Person key={id} id={id} />;
}

function Person({ id }: { readonly id: string }) {
  const { result, retry } = useLoad(useCallback(() => api.profileOf(id), [id]));
  if (result.state === 'ready') {
    return (
      <ProfileView
        profile={result.data}
        isOwn={false}
        characters={<Characters characters={result.data.characters} />}
      />
    );
  }
  const isClosed =
    result.state === 'failed' &&
    result.error instanceof ApiError &&
    result.error.code === 'not-found';
  return (
    <main className="page">
      {result.state === 'loading' && <Loading />}
      {isClosed && (
        <div className="notice">
          <h1>{text.missingTitle}</h1>
          <p>{text.missingBody}</p>
          <Link className="button" to="/">
            <ArrowLeft aria-hidden />
            {copy.campaigns.back}
          </Link>
        </div>
      )}
      {result.state === 'failed' && !isClosed && (
        <LoadError message={errorText(result.error)} onRetry={retry} />
      )}
    </main>
  );
}

function Characters({ characters }: Pick<Profile, 'characters'>) {
  return (
    <section aria-labelledby="characters-title">
      <header className="section-header">
        <h2 id="characters-title">{text.characters.title}</h2>
      </header>
      {characters.length === 0 && <p className="muted">{text.characters.none}</p>}
      <ul className="character-cards">
        {characters.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </ul>
    </section>
  );
}

import { ArrowLeft } from 'lucide-react';
import { useCallback } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { useAccount } from '../account/account-context.js';
import { api, ApiError, errorText } from '../api.js';
import { copy } from '../copy.js';
import { LoadError, Loading } from '../ui/Notice.js';
import { useLoad } from '../ui/use-load.js';
import { Characters } from './Characters.js';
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
            {copy.tables.back}
          </Link>
        </div>
      )}
      {result.state === 'failed' && !isClosed && (
        <LoadError message={errorText(result.error)} onRetry={retry} />
      )}
    </main>
  );
}

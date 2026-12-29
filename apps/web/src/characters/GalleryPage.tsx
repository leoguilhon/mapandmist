import { CHARACTER_NAME_MAX, type GalleryCharacter } from '@app/shared';
import { Copy, UserRound } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { api, errorText } from '../api.js';
import { copy } from '../copy.js';
import { Avatar } from '../profile/Avatar.js';
import { Field } from '../ui/Field.js';
import { LoadError, Loading } from '../ui/Notice.js';
import { useLoad } from '../ui/use-load.js';
import { useSubmit } from '../ui/use-submit.js';
import { CharacterTabs } from './CharacterTabs.js';
import { describe } from './describe.js';

const text = copy.gallery;

/** How long to wait for the next letter before searching. */
const TYPING_MS = 300;

/** The characters of the ready campaigns, and those people let others copy. */
export function GalleryPage() {
  const [typed, setTyped] = useState('');
  const [search, setSearch] = useState('');
  useEffect(() => {
    const timer = setTimeout(() => setSearch(typed.trim()), TYPING_MS);
    return () => clearTimeout(timer);
  }, [typed]);
  return (
    <main className="page">
      <header className="page-header">
        <div>
          <h1>{text.title}</h1>
          <p className="muted">{text.intro}</p>
        </div>
      </header>
      <CharacterTabs />
      <form className="gallery-search" role="search" onSubmit={(event) => event.preventDefault()}>
        <Field label={text.search}>
          {(control) => (
            <input
              {...control}
              type="search"
              autoComplete="off"
              maxLength={CHARACTER_NAME_MAX}
              placeholder={text.searchPlaceholder}
              value={typed}
              onChange={({ target }) => setTyped(target.value)}
            />
          )}
        </Field>
      </form>
      <Results key={search} search={search} />
    </main>
  );
}

function Results({ search }: { readonly search: string }) {
  const load = useCallback((page: number) => api.gallery({ search, page }), [search]);
  const { result, retry, replace } = useLoad(useCallback(() => load(0), [load]));
  const [pages, setPages] = useState(1);
  const { busy, error, submit } = useSubmit();
  const navigate = useNavigate();

  if (result.state === 'loading') return <Loading />;
  if (result.state === 'failed') {
    return <LoadError message={errorText(result.error)} onRetry={retry} />;
  }
  const { ready, characters, more } = result.data;
  if (search && ready.length + characters.length === 0) {
    return (
      <div className="notice">
        <p>{text.notFound}</p>
      </div>
    );
  }
  const loadMore = () =>
    void submit(async () => {
      const next = await load(pages);
      const known = new Set(characters.map(({ id }) => id));
      // One shared in the meantime pushes others to the next page.
      const others = next.characters.filter(({ id }) => !known.has(id));
      replace({ ready, characters: [...characters, ...others], more: next.more });
      setPages(pages + 1);
    });
  const cardsOf = (some: readonly GalleryCharacter[]) => (
    <ul className="picks">
      {some.map((character) => (
        <GalleryCard
          key={character.id}
          character={character}
          busy={busy}
          onCopy={() =>
            void submit(async () => {
              const { id } = await (character.by ? api.copyFromGallery : api.copyReadyCharacter)(
                character.id,
              );
              await navigate(`/characters/${id}`);
            })
          }
        />
      ))}
    </ul>
  );
  return (
    <>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      {ready.length > 0 && (
        <section className="gallery-section">
          <h2>{text.ready}</h2>
          <p className="muted">{text.readyHint}</p>
          {cardsOf(ready)}
        </section>
      )}
      {(characters.length > 0 || !search) && (
        <section className="gallery-section">
          <h2>{text.shared}</h2>
          {characters.length > 0 ? cardsOf(characters) : <p className="muted">{text.empty}</p>}
        </section>
      )}
      {more && (
        <button type="button" className="button find-more" disabled={busy} onClick={loadMore}>
          {copy.tables.find.more}
        </button>
      )}
    </>
  );
}

interface GalleryCardProps {
  readonly character: GalleryCharacter;
  readonly busy: boolean;
  readonly onCopy: () => void;
}

function GalleryCard({ character, busy, onCopy }: GalleryCardProps) {
  const { id, name, portrait, appearance, by, isOwn } = character;
  return (
    <li className="pick">
      <div className="pick-picture">
        {portrait ? (
          <img src={api.imageUrl(portrait.imageId)} alt="" loading="lazy" />
        ) : (
          <UserRound aria-hidden />
        )}
      </div>
      <div className="pick-body">
        <h3>{name}</h3>
        <p>{describe(character)}</p>
        {appearance && <p className="muted pick-looks">{appearance}</p>}
        {by && (
          <p className="muted gallery-by">
            <Avatar name={by.displayName} looks={by} />
            {isOwn ? text.yours : text.by(by.displayName)}
          </p>
        )}
        {isOwn ? (
          <Link className="button" to={`/characters/${id}`}>
            {copy.atHome.open}
          </Link>
        ) : (
          <button
            type="button"
            className="button button-primary"
            aria-label={text.copyNamed(name)}
            disabled={busy}
            onClick={onCopy}
          >
            <Copy aria-hidden />
            {text.copy}
          </button>
        )}
      </div>
    </li>
  );
}

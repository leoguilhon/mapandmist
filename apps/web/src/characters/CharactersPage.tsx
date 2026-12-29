import { Plus } from 'lucide-react';
import { lazy, Suspense, useState } from 'react';
import { useNavigate } from 'react-router';
import { api, errorText } from '../api.js';
import { copy } from '../copy.js';
import { OwnCharacters } from '../profile/OwnCharacters.js';
import { LoadError, Loading } from '../ui/Notice.js';
import { useLoad } from '../ui/use-load.js';
import { CharacterForm } from './CharacterForm.js';
import { CharacterTabs } from './CharacterTabs.js';

const text = copy.atHome;
const CreationDialog = lazy(() =>
  import('./CreationDialog.js').then((module) => ({ default: module.CreationDialog })),
);

/** Every character of the person: made here, copied, or kept from a campaign. */
export function CharactersPage() {
  const { result, retry, replace } = useLoad(api.profile);
  /** Step by step or, for what the SRD does not have, by hand. */
  const [creating, setCreating] = useState<'guided' | 'by-hand'>();
  const navigate = useNavigate();
  return (
    <main className="page">
      <header className="page-header">
        <div>
          <h1>{text.title}</h1>
          <p className="muted">{text.intro}</p>
        </div>
        <button
          type="button"
          className="button button-primary"
          onClick={() => setCreating('guided')}
        >
          <Plus aria-hidden />
          {text.create}
        </button>
      </header>
      <CharacterTabs />
      {result.state === 'loading' && <Loading />}
      {result.state === 'failed' && <LoadError message={errorText(result.error)} onRetry={retry} />}
      {result.state === 'ready' && <OwnCharacters profile={result.data} onChange={replace} />}
      {creating === 'guided' && (
        <Suspense>
          <CreationDialog
            campaign={null}
            onCreate={async ({ name, creation }, portrait) => {
              const { id } = await api.makeHomeCharacter({ name, creation });
              // The character is there already; its page has another way to the portrait.
              if (portrait) await api.setHomePortrait(id, portrait).catch(() => undefined);
              await navigate(`/characters/${id}`);
            }}
            onByHand={() => setCreating('by-hand')}
            onClose={() => setCreating(undefined)}
          />
        </Suspense>
      )}
      {creating === 'by-hand' && (
        <CharacterForm
          campaign={null}
          character={undefined}
          onSave={async ({ name, sheet }, portrait) => {
            const { id } = await api.addHomeCharacter({ name, sheet });
            // The character is there already; its page has another way to the portrait.
            if (portrait) await api.setHomePortrait(id, portrait).catch(() => undefined);
            await navigate(`/characters/${id}`);
          }}
          onRemove={() => undefined}
          onClose={() => setCreating(undefined)}
        />
      )}
    </main>
  );
}

import type { HomeCharacter } from '@app/shared';
import { ArrowLeft, DoorOpen, Images, Lock } from 'lucide-react';
import { useCallback, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { api, ApiError, errorText } from '../api.js';
import type { Rolls } from '../chat/use-rolls.js';
import { useBrowsing } from '../compendium/use-browsing.js';
import { useCompendium } from '../compendium/use-compendium.js';
import { copy } from '../copy.js';
import { TakeDialog } from '../profile/TakeDialog.js';
import { ConfirmDialog } from '../ui/ConfirmDialog.js';
import { LoadError, Loading } from '../ui/Notice.js';
import { useLoad } from '../ui/use-load.js';
import { callsAtHome } from './calls.js';
import { CharacterForm } from './CharacterForm.js';
import { CharacterSheet, type SheetPart } from './CharacterSheet.js';
import { GalleryDialog } from './GalleryDialog.js';
import { HomeCompendium } from './HomeCompendium.js';

const text = copy.atHome;

/** Dice belong to a table, where others see them. */
const NO_ROLLS: Rolls = {
  choice: { to: 'everyone', mode: 'normal', dice: 'off' },
  setChoice: () => undefined,
  say: () => false,
  roll: () => false,
  check: () => false,
  cast: () => false,
};

/** A character of the person on a page of its own, without any table or campaign. */
export function HomeCharacterPage() {
  const { id = '' } = useParams();
  return <Loaded key={id} id={id} />;
}

function Loaded({ id }: { readonly id: string }) {
  const { result, retry, replace } = useLoad(useCallback(() => api.homeCharacter(id), [id]));
  if (result.state === 'ready') {
    return (
      <Home character={result.data} onChanged={async () => replace(await api.homeCharacter(id))} />
    );
  }
  const isGone =
    result.state === 'failed' &&
    result.error instanceof ApiError &&
    result.error.code === 'not-found';
  return (
    <main className="page">
      {result.state === 'loading' && <Loading />}
      {isGone && (
        <div className="notice">
          <h1>{text.gone}</h1>
          <Link className="button" to="/characters">
            <ArrowLeft aria-hidden />
            {text.all}
          </Link>
        </div>
      )}
      {result.state === 'failed' && !isGone && (
        <LoadError message={errorText(result.error)} onRetry={retry} />
      )}
    </main>
  );
}

interface HomeProps {
  readonly character: HomeCharacter;
  readonly onChanged: () => Promise<void>;
}

function Home({ character, onChanged }: HomeProps) {
  const { id, name, campaignName, linked, inGallery } = character;
  const navigate = useNavigate();
  const compendium = useCompendium();
  const browsing = useBrowsing('items');
  const [part, setPart] = useState<SheetPart>('sheet');
  const [isFinding, setIsFinding] = useState(false);
  const [dialog, setDialog] = useState<'edit' | 'remove' | 'take' | 'gallery'>();
  const [problem, setProblem] = useState<string>();
  const close = () => setDialog(undefined);
  const { change, ...calls } = callsAtHome(id, onChanged);
  const report = (failure: unknown) => setProblem(errorText(failure));

  return (
    <main className="page home-character">
      <div className="home-character-bar">
        <button type="button" className="button button-primary" onClick={() => setDialog('take')}>
          <DoorOpen aria-hidden />
          {copy.profile.characters.take}
        </button>
        <button type="button" className="button" onClick={() => setDialog('gallery')}>
          {inGallery ? <Images aria-hidden /> : <Lock aria-hidden />}
          {inGallery ? text.shared : text.private}
        </button>
      </div>
      {linked && campaignName && <p className="muted">{text.linked(campaignName)}</p>}
      {problem && (
        <p className="form-error" role="alert">
          {problem}
        </p>
      )}
      <div className="home-sheet">
        {isFinding ? (
          <HomeCompendium
            character={character}
            compendium={compendium}
            browsing={browsing}
            onChange={change}
            onFailure={report}
            onReturn={() => setIsFinding(false)}
          />
        ) : (
          <CharacterSheet
            campaign={null}
            character={character}
            calls={calls}
            compendium={compendium}
            rolls={NO_ROLLS}
            connected={false}
            openerOf={() => undefined}
            part={part}
            onPart={setPart}
            onBack={() => void navigate('/characters')}
            onEdit={() => setDialog('edit')}
            onHitPoints={() => Promise.resolve()}
            onChange={change}
            onFailure={report}
            onFind={(shelf) => {
              browsing.showShelf(shelf);
              setIsFinding(true);
            }}
            onShareCoins={undefined}
          />
        )}
      </div>
      {dialog === 'edit' && (
        <CharacterForm
          campaign={null}
          character={character}
          onSave={async ({ name: next, sheet }) => {
            await api.updateHomeCharacter(id, { name: next, sheet });
            await onChanged();
            close();
          }}
          onRemove={() => setDialog('remove')}
          onClose={close}
        />
      )}
      {dialog === 'remove' && (
        <ConfirmDialog
          title={copy.profile.characters.removal.title(name)}
          body={
            linked ? copy.profile.characters.removal.body : copy.profile.characters.removal.bodyLast
          }
          confirm={copy.profile.characters.removal.confirm}
          onClose={close}
          onConfirm={async () => {
            await api.removeSavedCharacter(id);
            await navigate('/characters');
          }}
        />
      )}
      {dialog === 'gallery' && (
        <GalleryDialog
          character={character}
          onChanged={async () => {
            await onChanged();
            close();
          }}
          onClose={close}
        />
      )}
      {dialog === 'take' && <TakeById id={id} onClose={close} />}
    </main>
  );
}

/** What goes to a campaign is told by the list of the person's characters. */
function TakeById({ id, onClose }: { readonly id: string; readonly onClose: () => void }) {
  const { result } = useLoad(api.profile);
  const character =
    result.state === 'ready' ? result.data.characters.find((one) => one.id === id) : undefined;
  return character ? (
    <TakeDialog character={character} onTaken={() => Promise.resolve()} onClose={onClose} />
  ) : null;
}

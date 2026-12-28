import type { OwnProfile, SavedCharacter } from '@app/shared';
import { BookmarkPlus, DoorOpen, RefreshCw, Trash2, UserRound } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { api } from '../api.js';
import { describe } from '../characters/describe.js';
import { copy } from '../copy.js';
import { ConfirmDialog } from '../ui/ConfirmDialog.js';
import { useSubmit } from '../ui/use-submit.js';
import { CharacterCard } from './CharacterCard.js';
import { TakeDialog } from './TakeDialog.js';

const text = copy.profile.characters;

interface OwnCharactersProps {
  readonly profile: OwnProfile;
  readonly onChange: (profile: OwnProfile) => void;
}

/** The characters someone keeps on their profile, and those they could. */
export function OwnCharacters({ profile, onChange }: OwnCharactersProps) {
  const { characters, unsaved } = profile;
  const { busy, error, submit } = useSubmit();
  const [removing, setRemoving] = useState<SavedCharacter>();
  const [leaving, setLeaving] = useState<SavedCharacter>();
  const save = (characterId: string) =>
    void submit(async () => onChange(await api.saveCharacter(characterId)));

  return (
    <section aria-labelledby="characters-title">
      <header className="section-header">
        <h2 id="characters-title">{text.title}</h2>
      </header>
      <p className="muted section-intro">{text.intro}</p>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      {characters.length === 0 && unsaved.length === 0 && <p className="muted">{text.none}</p>}
      {characters.length > 0 && (
        <ul className="character-cards">
          {characters.map((character) => {
            const { id, name, origin } = character;
            return (
              <CharacterCard key={id} character={character} isMemory={!origin}>
                {origin?.changed && <p className="character-card-note">{text.changed}</p>}
                <button
                  type="button"
                  className="button character-card-take"
                  aria-label={text.takeNamed(name)}
                  onClick={() => setLeaving(character)}
                >
                  <DoorOpen aria-hidden />
                  {text.take}
                </button>
                <div className="character-card-actions">
                  {origin?.changed && (
                    <button
                      type="button"
                      className="button"
                      disabled={busy}
                      onClick={() => save(origin.characterId)}
                    >
                      <RefreshCw aria-hidden />
                      {text.update}
                    </button>
                  )}
                  {origin && !origin.changed && (
                    <Link className="button" to={`/campaigns/${origin.campaignId}`}>
                      {text.open}
                    </Link>
                  )}
                  <button
                    type="button"
                    className="icon-button"
                    aria-label={text.remove(name)}
                    title={text.remove(name)}
                    onClick={() => setRemoving(character)}
                  >
                    <Trash2 aria-hidden />
                  </button>
                </div>
              </CharacterCard>
            );
          })}
        </ul>
      )}
      {unsaved.length > 0 && (
        <>
          <h3 className="section-subtitle">{text.unsaved}</h3>
          <ul className="unsaved-characters">
            {unsaved.map((character) => (
              <li key={character.characterId}>
                <span className="token face" aria-hidden>
                  {character.faceId ? (
                    <img src={api.smallImageUrl(character.faceId)} alt="" loading="lazy" />
                  ) : (
                    <UserRound />
                  )}
                </span>
                <span className="unsaved-character">
                  <strong>{character.name}</strong>
                  <span className="muted">
                    {describe(character)} · {character.campaignName}
                  </span>
                </span>
                <button
                  type="button"
                  className="button"
                  aria-label={text.saveNamed(character.name)}
                  disabled={busy}
                  onClick={() => save(character.characterId)}
                >
                  <BookmarkPlus aria-hidden />
                  <span className="button-text">{text.save}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
      {leaving && (
        <TakeDialog
          character={leaving}
          onTaken={async () => onChange(await api.profile())}
          onClose={() => setLeaving(undefined)}
        />
      )}
      {removing && (
        <ConfirmDialog
          title={text.removal.title(removing.name)}
          body={removing.origin ? text.removal.body : text.removal.bodyLast}
          confirm={text.removal.confirm}
          onClose={() => setRemoving(undefined)}
          onConfirm={async () => {
            onChange(await api.removeSavedCharacter(removing.id));
            setRemoving(undefined);
          }}
        />
      )}
    </section>
  );
}

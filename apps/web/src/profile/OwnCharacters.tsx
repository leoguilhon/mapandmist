import type { OwnProfile, SavedCharacter } from '@app/shared';
import {
  BookmarkPlus,
  DoorOpen,
  Images,
  Lock,
  RefreshCw,
  ScrollText,
  Trash2,
  UserRound,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { api } from '../api.js';
import { describe } from '../characters/describe.js';
import { GalleryDialog } from '../characters/GalleryDialog.js';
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
  const [sharing, setSharing] = useState<SavedCharacter>();
  const save = (characterId: string) =>
    void submit(async () => onChange(await api.saveCharacter(characterId)));

  return (
    <section aria-label={copy.atHome.mine}>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      {characters.length === 0 && unsaved.length === 0 && <p className="muted">{text.none}</p>}
      {characters.length > 0 && (
        <ul className="character-cards">
          {characters.map((character) => {
            const { id, name, origin, inGallery } = character;
            return (
              <CharacterCard key={id} character={character}>
                {origin?.changed && <p className="character-card-note">{text.changed}</p>}
                <Link
                  className="button button-primary character-card-take"
                  aria-label={copy.atHome.openNamed(name)}
                  to={`/characters/${id}`}
                >
                  <ScrollText aria-hidden />
                  {copy.atHome.open}
                </Link>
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
                  <button
                    type="button"
                    className="button button-quiet"
                    aria-label={`${name}: ${inGallery ? copy.atHome.shared : copy.atHome.private}`}
                    title={copy.gallery.choose}
                    onClick={() => setSharing(character)}
                  >
                    {inGallery ? <Images aria-hidden /> : <Lock aria-hidden />}
                    {inGallery ? copy.atHome.shared : copy.atHome.private}
                  </button>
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
      {sharing && (
        <GalleryDialog
          character={sharing}
          onChanged={async () => {
            onChange(await api.profile());
            setSharing(undefined);
          }}
          onClose={() => setSharing(undefined)}
        />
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

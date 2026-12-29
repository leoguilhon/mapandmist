import type { Profile } from '@app/shared';
import type { ReactNode } from 'react';
import { copy } from '../copy.js';
import { CharacterCard } from './CharacterCard.js';

const text = copy.profile.characters;

interface CharactersProps extends Pick<Profile, 'characters'> {
  /** Goes beside the title. */
  readonly children?: ReactNode;
}

/** The characters of someone, as whoever opens the profile sees them. */
export function Characters({ characters, children }: CharactersProps) {
  return (
    <section aria-labelledby="characters-title">
      <header className="section-header">
        <h2 id="characters-title">{text.title}</h2>
        {children}
      </header>
      {characters.length === 0 && <p className="muted">{text.none}</p>}
      <ul className="character-cards">
        {characters.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </ul>
    </section>
  );
}

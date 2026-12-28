import type { SavedCharacter } from '@app/shared';
import { UserRound } from 'lucide-react';
import type { ReactNode } from 'react';
import { api } from '../api.js';
import { describe } from '../characters/describe.js';
import { copy } from '../copy.js';

interface CharacterCardProps {
  readonly character: SavedCharacter;
  /** Says that the campaign or the character is gone. */
  readonly isMemory?: boolean;
  readonly children?: ReactNode;
}

/** A character on a profile. */
export function CharacterCard({ character, isMemory = false, children }: CharacterCardProps) {
  const { name, campaignName, portrait } = character;
  return (
    <li className="character-card">
      <div className="character-card-picture">
        {portrait ? (
          <img src={api.imageUrl(portrait.imageId)} alt="" loading="lazy" />
        ) : (
          <UserRound aria-hidden />
        )}
      </div>
      <div className="character-card-body">
        <h3>{name}</h3>
        <p>{describe(character)}</p>
        <p className="muted">{copy.profile.characters.from(campaignName)}</p>
        {isMemory && <p className="character-card-note">{copy.profile.characters.ended}</p>}
        {children}
      </div>
    </li>
  );
}

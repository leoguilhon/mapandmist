import type { Character } from '@app/shared';
import { describe } from '../characters/describe.js';
import { Face } from '../characters/Face.js';
import { copy } from '../copy.js';
import { Dialog } from '../ui/Dialog.js';

interface TakerDialogProps {
  readonly itemName: string;
  readonly characters: readonly Character[];
  readonly onChoose: (characterId: string) => void;
  readonly onClose: () => void;
}

/** Whose sheet an item of the map goes to, when it could be more than one. */
export function TakerDialog({ itemName, characters, onChoose, onClose }: TakerDialogProps) {
  return (
    <Dialog title={copy.tokens.whoTakes(itemName)} onClose={onClose}>
      <ul className="token-list">
        {characters.map((character) => (
          <li key={character.id}>
            <button type="button" className="token-row" onClick={() => onChoose(character.id)}>
              <Face {...character} />
              <span className="character-row">
                <strong>{character.name}</strong>
                <span className="muted">{describe(character.sheet)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}

import { SRD_ATTRIBUTION } from '@app/dnd5e';
import type { CampaignDetail, Character } from '@app/shared';
import { DoorOpen, Plus } from 'lucide-react';
import { useAccount } from '../account/account-context.js';
import { copy } from '../copy.js';
import { Loading } from '../ui/Notice.js';
import { describe } from './describe.js';
import { Face } from './Face.js';

const text = copy.characters;

interface CharactersPanelProps {
  readonly campaign: CampaignDetail;
  readonly characters: readonly Character[] | undefined;
  readonly onOpen: (characterId: string) => void;
  readonly onCreate: () => void;
  readonly onBring: () => void;
}

/** Every sheet this person may open. */
export function CharactersPanel({
  campaign,
  characters,
  onOpen,
  onCreate,
  onBring,
}: CharactersPanelProps) {
  const account = useAccount();
  const ownerOf = ({ ownerId }: Character) =>
    campaign.members.find(({ userId }) => userId === ownerId)?.displayName;
  return (
    <>
      <button type="button" className="button button-primary" onClick={onCreate}>
        <Plus aria-hidden />
        {text.create}
      </button>
      {(campaign.role === 'gm' || campaign.acceptsSaved) && (
        <button type="button" className="button" onClick={onBring}>
          <DoorOpen aria-hidden />
          {text.bring}
        </button>
      )}
      {!characters && <Loading />}
      {characters?.length === 0 && <p className="muted">{text.empty}</p>}
      <ul className="token-list">
        {characters?.map((character) => {
          const { id, name, sheet, state, ownerId } = character;
          const owner = ownerOf(character);
          return (
            <li key={id}>
              <button type="button" className="token-row" onClick={() => onOpen(id)}>
                <Face {...character} />
                <span className="character-row">
                  <strong>{name}</strong>
                  <span className="muted">{describe(sheet)}</span>
                  {campaign.role === 'gm' && ownerId !== account.id && (
                    <span className="token-yours">
                      {owner ? text.of(owner) : text.gameMasterOnly}
                    </span>
                  )}
                </span>
                <span className="character-row-health">
                  {state.hitPoints}/{sheet.maxHitPoints}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <details className="license">
        <summary>{copy.sheet.license}</summary>
        <p lang="en">{SRD_ATTRIBUTION}</p>
      </details>
    </>
  );
}

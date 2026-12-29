import { SRD_ATTRIBUTION } from '@app/dnd5e';
import type { CampaignDetail, Character } from '@app/shared';
import { DoorOpen, Plus, UserRoundCheck } from 'lucide-react';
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
  /** Asks who they want to play; undefined for a game master with a group. */
  readonly onChoose: (() => void) | undefined;
}

/** Every sheet this person may open. */
export function CharactersPanel({
  campaign,
  characters,
  onOpen,
  onCreate,
  onBring,
  onChoose,
}: CharactersPanelProps) {
  const account = useAccount();
  const ownerOf = ({ ownerId }: Character) =>
    campaign.members.find(({ userId }) => userId === ownerId)?.displayName;
  const isFree = ({ ownerId, offered }: Character) => ownerId === null && offered;
  const plays = characters?.some(({ ownerId }) => ownerId === account.id);
  return (
    <>
      {onChoose && (
        <button type="button" className="button button-primary" onClick={onChoose}>
          <UserRoundCheck aria-hidden />
          {plays ? copy.heroes.change : copy.heroes.choose}
        </button>
      )}
      {!onChoose && characters?.some(isFree) && (
        <p className="field-hint">{copy.heroes.masterHint}</p>
      )}
      <button
        type="button"
        className={onChoose ? 'button' : 'button button-primary'}
        onClick={onCreate}
      >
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
                  {campaign.role === 'gm' && (
                    <span className="token-yours">
                      {ownerId === account.id
                        ? copy.heroes.yours
                        : owner
                          ? text.of(owner)
                          : isFree(character)
                            ? copy.heroes.free
                            : text.gameMasterOnly}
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

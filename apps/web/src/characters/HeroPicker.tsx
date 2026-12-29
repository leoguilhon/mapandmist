import type { CampaignDetail, Character, Hero } from '@app/shared';
import { DoorOpen, PencilLine, UserRound } from 'lucide-react';
import { useAccount } from '../account/account-context.js';
import { api } from '../api.js';
import { copy } from '../copy.js';
import { Dialog } from '../ui/Dialog.js';
import { useSubmit } from '../ui/use-submit.js';
import { describe } from './describe.js';
import { heroesFor } from './heroes.js';

const text = copy.heroes;

interface HeroPickerProps {
  readonly campaign: CampaignDetail;
  readonly heroes: readonly Hero[];
  readonly characters: readonly Character[];
  /** Whether the person has no group and is the only one who plays. */
  readonly alone: boolean;
  readonly onPlay: (characterId: string) => Promise<void>;
  readonly onCreate: () => void;
  readonly onBring: () => void;
  readonly onClose: () => void;
}

/** Asks someone who they want to be, before anything else at the table. */
export function HeroPicker({
  campaign,
  heroes,
  characters,
  alone,
  onPlay,
  onCreate,
  onBring,
  onClose,
}: HeroPickerProps) {
  const account = useAccount();
  const { busy, error, submit } = useSubmit();
  const choices = heroesFor(heroes, characters, campaign.role === 'gm');
  const nameOf = (userId: string) =>
    campaign.members.find((member) => member.userId === userId)?.displayName ?? '';
  return (
    <Dialog title={text.title} onClose={onClose}>
      <div className="form">
        <p>{choices.length > 0 ? (alone ? text.introAlone : text.intro) : text.introNone}</p>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        {choices.length > 0 && (
          <ul className="picks">
            {choices.map((hero) => {
              const { id, name, portrait, ownerId, appearance } = hero;
              const isOwn = ownerId === account.id;
              const isTaken = ownerId !== null && !isOwn;
              return (
                <li key={id} className={isTaken ? 'pick pick-taken' : 'pick'}>
                  <div className="pick-picture">
                    {portrait ? (
                      <img src={api.imageUrl(portrait.imageId)} alt="" />
                    ) : (
                      <UserRound aria-hidden />
                    )}
                  </div>
                  <div className="pick-body">
                    <h3>{name}</h3>
                    <p className="pick-calling">{describe(hero)}</p>
                    {appearance && <p className="muted pick-looks">{appearance}</p>}
                    {isTaken ? (
                      <p className="pick-owner">{text.takenBy(nameOf(ownerId))}</p>
                    ) : (
                      <button
                        type="button"
                        className="button button-primary"
                        aria-label={isOwn ? text.keepNamed(name) : text.playNamed(name)}
                        disabled={busy}
                        onClick={() => void submit(() => onPlay(id))}
                      >
                        {isOwn ? text.keep : text.play}
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
        <section className="pick-others" aria-label={text.others}>
          {choices.length > 0 && <h3>{text.others}</h3>}
          <div className="campaign-actions">
            <button type="button" className="button" onClick={onCreate}>
              <PencilLine aria-hidden />
              {text.create}
            </button>
            {(campaign.role === 'gm' || campaign.acceptsSaved) && (
              <button type="button" className="button" onClick={onBring}>
                <DoorOpen aria-hidden />
                {text.bring}
              </button>
            )}
          </div>
        </section>
        <p className="field-hint">{text.hint}</p>
      </div>
    </Dialog>
  );
}

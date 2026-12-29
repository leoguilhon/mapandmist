import type { CampaignDetail } from '@app/shared';
import { useMemo } from 'react';
import { Link } from 'react-router';
import { api, errorText } from '../api.js';
import { copy } from '../copy.js';
import { Dialog } from '../ui/Dialog.js';
import { LoadError, Loading } from '../ui/Notice.js';
import { useLoad } from '../ui/use-load.js';
import { BringForm, type BringOption } from './BringForm.js';
import { describe } from './describe.js';
import { Face } from './Face.js';

const text = copy.bringing;

interface BringDialogProps {
  readonly campaign: CampaignDetail;
  readonly onBrought: (characterId: string) => Promise<void> | void;
  readonly onClose: () => void;
}

/** Brings a character of the person's profile to this campaign. */
export function BringDialog({ campaign, onBrought, onClose }: BringDialogProps) {
  const { result, retry } = useLoad(api.profile);
  const options = useMemo<BringOption[]>(
    () =>
      result.state !== 'ready'
        ? []
        : result.data.characters
            // The ones copied from here are here already.
            .filter(({ origin }) => origin?.campaignId !== campaign.id)
            .map((character) => ({
              ...{ character, campaignId: campaign.id, isGameMaster: campaign.role === 'gm' },
              name: character.name,
              detail: [describe(character), character.campaignName].filter(Boolean).join(' · '),
              picture: <Face {...character} />,
            })),
    [result, campaign.id, campaign.role],
  );
  return (
    <Dialog title={text.title} onClose={onClose}>
      {result.state === 'loading' && <Loading />}
      {result.state === 'failed' && <LoadError message={errorText(result.error)} onRetry={retry} />}
      {result.state === 'ready' &&
        (options.length > 0 ? (
          <BringForm
            question={text.whom}
            confirm={text.bring}
            options={options}
            onBrought={(_, characterId) => onBrought(characterId)}
            onClose={onClose}
          />
        ) : (
          <div className="form">
            <p>{text.noCharacters}</p>
            <div className="form-actions">
              <Link className="button" to="/characters">
                {text.openProfile}
              </Link>
            </div>
          </div>
        ))}
    </Dialog>
  );
}

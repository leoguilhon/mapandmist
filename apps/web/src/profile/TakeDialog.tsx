import type { SavedCharacter } from '@app/shared';
import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { api, errorText } from '../api.js';
import { BringForm, type BringOption } from '../characters/BringForm.js';
import { copy } from '../copy.js';
import { Dialog } from '../ui/Dialog.js';
import { LoadError, Loading } from '../ui/Notice.js';
import { useLoad } from '../ui/use-load.js';

const text = copy.bringing;

interface TakeDialogProps {
  readonly character: SavedCharacter;
  /** The character is in one more campaign. */
  readonly onTaken: () => Promise<void>;
  readonly onClose: () => void;
}

/** Takes a character of the profile to one of the person's campaigns. */
export function TakeDialog({ character, onTaken, onClose }: TakeDialogProps) {
  const { result, retry } = useLoad(api.campaigns);
  const [taken, setTaken] = useState<BringOption>();
  const options = useMemo<BringOption[]>(() => {
    if (result.state !== 'ready') return [];
    return (
      result.data
        .filter(({ id }) => id !== character.origin?.campaignId)
        .map(({ id, name, role, acceptsSaved }) => ({
          ...{ character, name, campaignId: id, isGameMaster: role === 'gm' },
          detail: copy.roles[role],
          isRefused: role !== 'gm' && !acceptsSaved,
        }))
        // The ones they can go to come first.
        .sort((a, b) => Number(a.isRefused) - Number(b.isRefused))
    );
  }, [result, character]);
  return (
    <Dialog title={text.takeTitle(character.name)} onClose={onClose}>
      {result.state === 'loading' && <Loading />}
      {result.state === 'failed' && <LoadError message={errorText(result.error)} onRetry={retry} />}
      {taken && (
        <div className="form">
          <p role="status">{text.taken(character.name, taken.name)}</p>
          <div className="form-actions">
            <button type="button" className="button" onClick={onClose}>
              {copy.common.close}
            </button>
            <Link className="button button-primary" to={`/campaigns/${taken.campaignId}/table`}>
              {copy.campaigns.openTable}
            </Link>
          </div>
        </div>
      )}
      {result.state === 'ready' && !taken && options.length === 0 && <p>{text.noCampaigns}</p>}
      {!taken && options.length > 0 && (
        <BringForm
          question={text.where}
          confirm={text.take}
          options={options}
          onBrought={async (option) => {
            setTaken(option);
            await onTaken();
          }}
          onClose={onClose}
        />
      )}
    </Dialog>
  );
}

import type { TableDetail } from '@app/shared';
import { useState } from 'react';
import { api } from '../api.js';
import { copy } from '../copy.js';
import { Dialog } from '../ui/Dialog.js';
import { useSubmit } from '../ui/use-submit.js';
import { useMadeCampaign, type CampaignPick } from './campaign-pick.js';
import { CampaignSelect } from './CampaignSelect.js';

const text = copy.tables;

interface SwitchDialogProps {
  readonly table: TableDetail;
  readonly onSwitched: (table: TableDetail) => void;
  readonly onClose: () => void;
}

/** The game master chooses what the table plays from now on. */
export function SwitchDialog({ table, onSwitched, onClose }: SwitchDialogProps) {
  const [pick, setPick] = useState<CampaignPick>({ value: '', newName: '' });
  const madeCampaign = useMadeCampaign();
  const { busy, error, submit } = useSubmit();
  return (
    <Dialog title={table.campaign ? text.switch : text.choose} onClose={onClose}>
      <form
        className="form"
        onSubmit={(event) => {
          event.preventDefault();
          void submit(async () =>
            onSwitched(await api.playCampaign(table.id, await madeCampaign(pick))),
          );
        }}
      >
        {table.campaign && <p>{text.switchBody(table.campaign.name)}</p>}
        <CampaignSelect pick={pick} onPick={setPick} kept={table.kept ?? []} />
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <div className="form-actions">
          <button type="button" className="button" onClick={onClose}>
            {copy.common.cancel}
          </button>
          <button
            type="submit"
            className="button button-primary"
            disabled={busy || (!table.campaign && pick.value === '')}
          >
            {busy ? copy.ready.starting : text.confirmSwitch}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

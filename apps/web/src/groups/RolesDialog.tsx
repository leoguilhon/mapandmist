import type { TableDetail } from '@app/shared';
import { useId, useState } from 'react';
import { useAccount } from '../account/account-context.js';
import { api } from '../api.js';
import { copy } from '../copy.js';
import { Dialog } from '../ui/Dialog.js';
import { Field } from '../ui/Field.js';
import { useSubmit } from '../ui/use-submit.js';
import { KeepCopy } from './KeepCopy.js';

const text = copy.tables.roles;

interface RolesDialogProps {
  readonly table: TableDetail;
  readonly onSaved: (table: TableDetail) => void;
  readonly onClose: () => void;
}

/** The owner passes on the table, its games or both. */
export function RolesDialog({ table, onSaved, onClose }: RolesDialogProps) {
  const account = useAccount();
  const master = table.members.find(({ role }) => role === 'gm');
  const [ownerId, setOwnerId] = useState(table.ownerId);
  const [gameMasterId, setGameMasterId] = useState(master?.userId ?? table.ownerId);
  const [keepCopy, setKeepCopy] = useState(true);
  const { busy, error, submit } = useSubmit();
  const id = useId();

  const changesOwner = ownerId !== table.ownerId;
  const changesGames = gameMasterId !== master?.userId;
  const people = table.members.map(({ userId, displayName }) => (
    <option key={userId} value={userId}>
      {userId === account.id ? `${displayName} (${copy.group.you})` : displayName}
    </option>
  ));

  return (
    <Dialog title={text.title} onClose={onClose}>
      <form
        className="form"
        onSubmit={(event) => {
          event.preventDefault();
          void submit(async () =>
            onSaved(await api.changeRoles(table.id, { ownerId, gameMasterId, keepCopy })),
          );
        }}
      >
        <Field label={text.owner} hint={text.ownerHint}>
          {(control) => (
            <select
              {...control}
              value={ownerId}
              onChange={({ target }) => setOwnerId(target.value)}
            >
              {people}
            </select>
          )}
        </Field>
        <Field label={copy.roles.gm} hint={text.gameMasterHint}>
          {(control) => (
            <select
              {...control}
              value={gameMasterId}
              onChange={({ target }) => setGameMasterId(target.value)}
            >
              {people}
            </select>
          )}
        </Field>
        {changesGames && table.mayKeepCopy && (
          <KeepCopy checked={keepCopy} onChange={setKeepCopy} />
        )}
        {changesGames && master && master.userId !== account.id && (
          <p>{text.othersCopy(master.displayName)}</p>
        )}
        {changesOwner && <p id={id}>{text.ownerWarning}</p>}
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
            disabled={busy || !(changesOwner || changesGames)}
            aria-describedby={changesOwner ? id : undefined}
          >
            {busy ? text.passing : text.pass}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

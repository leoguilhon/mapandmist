import {
  TABLE_DESCRIPTION_MAX,
  TABLE_ACCESS,
  TABLE_NAME_MAX,
  TABLE_SEATS_DEFAULT,
  TABLE_SEATS_MAX,
  type CampaignSummary,
  type TableAccess,
  type TableDetail,
  type TableInput,
} from '@app/shared';
import { LANGUAGES } from '@app/dnd5e';
import { useState, type FormEvent } from 'react';
import { api } from '../api.js';
import { copy } from '../copy.js';
import { language, LANGUAGE_NAMES } from '../language.js';
import { Dialog } from '../ui/Dialog.js';
import { Field } from '../ui/Field.js';
import { useSubmit } from '../ui/use-submit.js';
import { useMadeCampaign, type CampaignPick } from './campaign-pick.js';
import { CampaignSelect } from './CampaignSelect.js';

const text = copy.tables;

interface TableFormProps {
  /** The table to edit; a new one when left out. */
  readonly table?: TableDetail;
  /** What a new table plays, when that is known already. */
  readonly campaign?: CampaignSummary;
  readonly onSaved: (table: TableDetail) => void;
  readonly onClose: () => void;
}

export function TableForm({ table, campaign, onSaved, onClose }: TableFormProps) {
  const [pick, setPick] = useState<CampaignPick>({
    value: campaign ? `own:${campaign.id}` : '',
    newName: '',
  });
  const [access, setAccess] = useState<TableAccess>(table?.access ?? 'private');
  const [spoken, setSpoken] = useState(table?.language ?? language);
  const madeCampaign = useMadeCampaign();
  const { busy, error, submit } = useSubmit();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const input: TableInput = {
      name: String(form.get('name')),
      description: String(form.get('description')),
      seats: Number(form.get('seats')),
      ...{ access, language: spoken },
    };
    void submit(async () =>
      onSaved(
        table
          ? await api.updateTable(table.id, input)
          : await api.createTable({ ...input, campaignId: await madeCampaign(pick) }),
      ),
    );
  }

  const action = table ? copy.form.save : text.create;
  return (
    <Dialog title={table ? text.editTitle : text.create} onClose={onClose}>
      <form className="form" onSubmit={handleSubmit}>
        <Field label={copy.form.name}>
          {(control) => (
            <input
              {...control}
              name="name"
              data-autofocus
              autoComplete="off"
              required
              // At least one character that is not a space.
              pattern=".*\S.*"
              maxLength={TABLE_NAME_MAX}
              defaultValue={table?.name}
              placeholder={text.namePlaceholder}
            />
          )}
        </Field>
        <Field label={copy.form.description} hint={text.descriptionHint}>
          {(control) => (
            <textarea
              {...control}
              name="description"
              rows={3}
              maxLength={TABLE_DESCRIPTION_MAX}
              defaultValue={table?.description}
            />
          )}
        </Field>
        <Field label={text.seats.label} hint={text.seats.hint}>
          {(control) => (
            <input
              {...control}
              name="seats"
              type="number"
              inputMode="numeric"
              required
              min={1}
              max={TABLE_SEATS_MAX}
              defaultValue={table?.seats ?? TABLE_SEATS_DEFAULT}
            />
          )}
        </Field>
        <Field label={text.access.label} hint={text.access.hints[access]}>
          {(control) => (
            <select
              {...control}
              value={access}
              onChange={({ target }) => setAccess(TABLE_ACCESS[target.selectedIndex] ?? 'private')}
            >
              {TABLE_ACCESS.map((option) => (
                <option key={option} value={option}>
                  {text.access[option]}
                </option>
              ))}
            </select>
          )}
        </Field>
        {access !== 'private' && (
          <Field label={text.spoken}>
            {(control) => (
              <select
                {...control}
                value={spoken}
                onChange={({ target }) => setSpoken(LANGUAGES[target.selectedIndex] ?? language)}
              >
                {LANGUAGES.map((option) => (
                  <option key={option} value={option} lang={option}>
                    {LANGUAGE_NAMES[option]}
                  </option>
                ))}
              </select>
            )}
          </Field>
        )}
        {!table && <CampaignSelect pick={pick} onPick={setPick} />}
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <div className="form-actions">
          <button type="button" className="button" onClick={onClose}>
            {copy.common.cancel}
          </button>
          <button type="submit" className="button button-primary" disabled={busy}>
            {busy ? copy.ready.starting : action}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

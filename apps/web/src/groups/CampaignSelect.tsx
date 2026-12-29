import { CAMPAIGN_NAME_MAX, type CampaignCard } from '@app/shared';
import { useCallback } from 'react';
import { api, errorText } from '../api.js';
import { copy } from '../copy.js';
import { Field } from '../ui/Field.js';
import { LoadError, Loading } from '../ui/Notice.js';
import { useLoad } from '../ui/use-load.js';
import type { CampaignPick } from './campaign-pick.js';

const text = copy.tables.pick;

interface CampaignSelectProps {
  readonly pick: CampaignPick;
  readonly onPick: (pick: CampaignPick) => void;
  /** The campaigns that wait at the table. */
  readonly kept?: readonly CampaignCard[];
}

/** What a table plays: one that waits there, one of the person, a ready one, a new one or none. */
export function CampaignSelect({ pick, onPick, kept = [] }: CampaignSelectProps) {
  const { result, retry } = useLoad(
    useCallback(async () => {
      const [campaigns, ready] = await Promise.all([api.campaigns(), api.readyCampaigns()]);
      return { own: campaigns.filter(({ role, table }) => role === 'gm' && !table), ready };
    }, []),
  );
  if (result.state === 'loading') return <Loading />;
  if (result.state === 'failed') {
    return <LoadError message={errorText(result.error)} onRetry={retry} />;
  }
  const { own, ready } = result.data;
  const isReady = pick.value.startsWith('ready:');
  return (
    <>
      <Field label={text.label} {...(isReady && { hint: text.readyHint })}>
        {(control) => (
          <select
            {...control}
            value={pick.value}
            onChange={({ target }) =>
              onPick({ ...pick, value: target.value as CampaignPick['value'] })
            }
          >
            <option value="">{text.none}</option>
            <option value="new">{text.new}</option>
            <Options label={text.kept} kind="own" campaigns={kept} />
            <Options label={text.own} kind="own" campaigns={own} />
            <Options label={copy.ready.title} kind="ready" campaigns={ready} />
          </select>
        )}
      </Field>
      {pick.value === 'new' && (
        <Field label={text.newName}>
          {(control) => (
            <input
              {...control}
              autoComplete="off"
              required
              // At least one character that is not a space.
              pattern=".*\S.*"
              maxLength={CAMPAIGN_NAME_MAX}
              placeholder={copy.form.namePlaceholder}
              value={pick.newName}
              onChange={({ target }) => onPick({ ...pick, newName: target.value })}
            />
          )}
        </Field>
      )}
    </>
  );
}

interface OptionsProps {
  readonly label: string;
  readonly kind: 'own' | 'ready';
  readonly campaigns: readonly { readonly id: string; readonly name: string }[];
}

function Options({ label, kind, campaigns }: OptionsProps) {
  if (campaigns.length === 0) return null;
  return (
    <optgroup label={label}>
      {campaigns.map(({ id, name }) => (
        <option key={id} value={`${kind}:${id}`}>
          {name}
        </option>
      ))}
    </optgroup>
  );
}

import {
  CAMPAIGN_DESCRIPTION_MAX,
  CAMPAIGN_NAME_MAX,
  COVER_BIOMES,
  COVER_SEED_MAX,
  type CampaignDetail,
  type CampaignInput,
} from '@app/shared';
import { Dices } from 'lucide-react';
import { useId, useState, type FormEvent } from 'react';
import { copy } from '../copy.js';
import { CoverMap } from '../map/CoverMap.js';
import { Dialog } from '../ui/Dialog.js';
import { Field } from '../ui/Field.js';
import { useSubmit } from '../ui/use-submit.js';

const text = copy.form;

const randomSeed = () => Math.floor(Math.random() * (COVER_SEED_MAX + 1));

interface CampaignFormProps {
  /** The campaign to edit; a new one when left out. */
  readonly campaign?: CampaignDetail;
  readonly onSave: (input: CampaignInput) => Promise<void>;
  readonly onClose: () => void;
}

export function CampaignForm({ campaign, onSave, onClose }: CampaignFormProps) {
  const [coverBiome, setCoverBiome] = useState(campaign?.coverBiome ?? 'forest');
  const [coverSeed, setCoverSeed] = useState(() => campaign?.coverSeed ?? randomSeed());
  const { busy, error, submit } = useSubmit();
  const hintId = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const input = {
      name: String(form.get('name')),
      description: String(form.get('description')),
      coverBiome,
      coverSeed,
      acceptsSaved: form.has('acceptsSaved'),
    };
    void submit(() => onSave(input));
  }

  return (
    <Dialog title={campaign ? text.editTitle : text.createTitle} onClose={onClose}>
      <form className="form campaign-form" onSubmit={handleSubmit}>
        <div className="cover-picker">
          <CoverMap biome={coverBiome} seed={coverSeed} />
          <button type="button" className="button" onClick={() => setCoverSeed(randomSeed())}>
            <Dices aria-hidden />
            {text.reroll}
          </button>
          <fieldset className="biomes">
            <legend>{text.biome}</legend>
            {COVER_BIOMES.map((biome) => (
              <label key={biome}>
                <input
                  type="radio"
                  name="biome"
                  checked={biome === coverBiome}
                  onChange={() => setCoverBiome(biome)}
                />
                {copy.biomes[biome]}
              </label>
            ))}
          </fieldset>
        </div>
        <div className="form">
          <Field label={text.name}>
            {(control) => (
              <input
                {...control}
                name="name"
                data-autofocus
                autoComplete="off"
                required
                // At least one character that is not a space.
                pattern=".*\S.*"
                maxLength={CAMPAIGN_NAME_MAX}
                defaultValue={campaign?.name}
                placeholder={text.namePlaceholder}
              />
            )}
          </Field>
          <Field label={text.description} hint={text.descriptionHint}>
            {(control) => (
              <textarea
                {...control}
                name="description"
                rows={6}
                maxLength={CAMPAIGN_DESCRIPTION_MAX}
                defaultValue={campaign?.description}
              />
            )}
          </Field>
          <div>
            <label className="check">
              <input
                type="checkbox"
                name="acceptsSaved"
                aria-describedby={hintId}
                defaultChecked={campaign?.acceptsSaved}
              />
              {text.acceptsSaved}
            </label>
            <p id={hintId} className="field-hint">
              {text.acceptsSavedHint}
            </p>
          </div>
        </div>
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
            {campaign ? text.save : text.create}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

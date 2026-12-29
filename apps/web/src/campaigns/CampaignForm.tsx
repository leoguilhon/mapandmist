import {
  CAMPAIGN_DESCRIPTION_MAX,
  CAMPAIGN_NAME_MAX,
  COVER_BIOMES,
  type CampaignDetail,
  type CampaignInput,
} from '@app/shared';
import { Dices, ImageUp, Map } from 'lucide-react';
import { useId, useState, type FormEvent } from 'react';
import { api, checkImage } from '../api.js';
import { copy } from '../copy.js';
import { CoverMap } from '../map/CoverMap.js';
import { Dialog } from '../ui/Dialog.js';
import { Field } from '../ui/Field.js';
import { ImageInput } from '../ui/ImageInput.js';
import { useObjectUrl } from '../ui/use-object-url.js';
import { useSubmit } from '../ui/use-submit.js';
import { randomSeed } from './random-seed.js';

const text = copy.form;

interface CampaignFormProps {
  /** The campaign to edit; a new one when left out. */
  readonly campaign?: CampaignDetail;
  /** The cover is a new picture, null to take the one it has away, or undefined for no change. */
  readonly onSave: (input: CampaignInput, cover: File | null | undefined) => Promise<void>;
  readonly onClose: () => void;
}

export function CampaignForm({ campaign, onSave, onClose }: CampaignFormProps) {
  const [coverBiome, setCoverBiome] = useState(campaign?.coverBiome ?? 'forest');
  const [coverSeed, setCoverSeed] = useState(() => campaign?.coverSeed ?? randomSeed());
  const { busy, error, submit } = useSubmit();
  const hintId = useId();
  const coverHintId = useId();
  const [cover, setCover] = useState<File | null>();
  const newCoverUrl = useObjectUrl(cover ?? undefined);
  const oldCoverUrl =
    cover === undefined && campaign?.coverId ? api.imageUrl(campaign.coverId) : undefined;
  const hasPicture = cover instanceof File || oldCoverUrl !== undefined;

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
    void submit(() => onSave(input, cover));
  }

  return (
    <Dialog title={campaign ? text.editTitle : text.createTitle} onClose={onClose}>
      <form className="form campaign-form" onSubmit={handleSubmit}>
        <div className="cover-picker">
          {hasPicture ? (
            <img className="cover-map" src={newCoverUrl ?? oldCoverUrl} alt="" />
          ) : (
            <CoverMap biome={coverBiome} seed={coverSeed} />
          )}
          <div className="cover-actions">
            <ImageInput
              disabled={busy}
              describedBy={coverHintId}
              onFile={(file) => void submit(async () => setCover(checkImage(file)))}
            >
              <ImageUp aria-hidden />
              {hasPicture ? text.changeCover : text.addCover}
            </ImageInput>
            {hasPicture ? (
              <button type="button" className="button" onClick={() => setCover(null)}>
                <Map aria-hidden />
                {text.drawnCover}
              </button>
            ) : (
              <button type="button" className="button" onClick={() => setCoverSeed(randomSeed())}>
                <Dices aria-hidden />
                {text.reroll}
              </button>
            )}
          </div>
          <p id={coverHintId} className="field-hint">
            {text.coverHint}
          </p>
          {!hasPicture && (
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
          )}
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

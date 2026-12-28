import {
  GRID_SIZE_MAX,
  GRID_SIZE_MIN,
  GRID_TONES,
  SCENE_NAME_MAX,
  type Grid,
  type Scene,
  type SceneInput,
} from '@app/shared';
import { Grid3x3, Trash2 } from 'lucide-react';
import { useId } from 'react';
import { copy } from '../copy.js';
import { Field } from '../ui/Field.js';
import { NumberInput } from '../ui/NumberInput.js';
import { useSubmit } from '../ui/use-submit.js';

const text = copy.sceneSettings;

interface SceneSettingsProps {
  readonly scene: Scene;
  /** Name and grid as being edited; the map shows them right away. */
  readonly draft: SceneInput;
  readonly onDraft: (draft: SceneInput) => void;
  readonly onAlign: () => void;
  readonly onSave: (input: SceneInput) => Promise<void>;
  readonly onRemove: () => void;
}

/** Name and grid of the map on screen. */
export function SceneSettings({
  scene,
  draft,
  onDraft,
  onAlign,
  onSave,
  onRemove,
}: SceneSettingsProps) {
  const { busy, error, submit } = useSubmit();
  const { grid } = draft;
  const offsetHintId = useId();
  const setGrid = (changes: Partial<Grid>) => onDraft({ ...draft, grid: { ...grid, ...changes } });

  return (
    <form
      className="form"
      onSubmit={(event) => {
        event.preventDefault();
        void submit(() => onSave(draft));
      }}
    >
      <Field label={text.name}>
        {(control) => (
          <input
            {...control}
            required
            pattern=".*\S.*"
            maxLength={SCENE_NAME_MAX}
            autoComplete="off"
            value={draft.name}
            onChange={(event) => onDraft({ ...draft, name: event.target.value })}
          />
        )}
      </Field>
      <div className="field">
        <button type="button" className="button" onClick={onAlign}>
          <Grid3x3 aria-hidden />
          {text.align}
        </button>
        <p className="field-hint">{text.alignHint}</p>
      </div>
      <NumberField
        label={text.columns}
        value={scene.width / grid.size}
        min={Math.max(1, scene.width / GRID_SIZE_MAX)}
        max={scene.width / GRID_SIZE_MIN}
        onValue={(columns) => setGrid({ size: scene.width / columns })}
      />
      <div className="field-pair">
        <NumberField
          label={text.offsetX}
          describedBy={offsetHintId}
          value={grid.offsetX}
          min={0}
          max={GRID_SIZE_MAX}
          onValue={(offsetX) => setGrid({ offsetX })}
        />
        <NumberField
          label={text.offsetY}
          describedBy={offsetHintId}
          value={grid.offsetY}
          min={0}
          max={GRID_SIZE_MAX}
          onValue={(offsetY) => setGrid({ offsetY })}
        />
        <p id={offsetHintId} className="field-hint">
          {text.offsetHint}
        </p>
      </div>
      <label className="check">
        <input
          type="checkbox"
          checked={grid.visible}
          onChange={(event) => setGrid({ visible: event.target.checked })}
        />
        {text.visible}
      </label>
      <fieldset className="choices">
        <legend>{text.tone}</legend>
        {GRID_TONES.map((tone) => (
          <label key={tone}>
            <input
              type="radio"
              name="tone"
              checked={tone === grid.tone}
              onChange={() => setGrid({ tone })}
            />
            {text.tones[tone]}
          </label>
        ))}
      </fieldset>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <div className="panel-actions">
        <button type="submit" className="button button-primary" disabled={busy}>
          {text.save}
        </button>
        <button type="button" className="button button-danger" onClick={onRemove}>
          <Trash2 aria-hidden />
          {text.remove}
        </button>
      </div>
    </form>
  );
}

interface NumberFieldProps {
  readonly label: string;
  /** The id of a hint shared with other fields. */
  readonly describedBy?: string;
  readonly value: number;
  readonly min: number;
  readonly max: number;
  readonly onValue: (value: number) => void;
}

function NumberField({ label, describedBy, value, min, max, onValue }: NumberFieldProps) {
  return (
    <Field label={label}>
      {(control) => (
        <NumberInput
          {...control}
          aria-describedby={describedBy}
          min={Math.ceil(min * 100) / 100}
          max={Math.floor(max * 100) / 100}
          step="any"
          value={Math.round(value * 100) / 100}
          onValue={onValue}
        />
      )}
    </Field>
  );
}

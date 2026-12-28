import {
  ABILITIES,
  CARD_NOTE_MAX,
  CARD_TEXT_MAX,
  MATERIAL_MAX,
  newSpellRoll,
  SCHOOLS,
  SHORT_TEXT_MAX,
  SPELL_NAME_MAX,
  SPELL_ROLLS_MAX,
  type Spell,
  type SpellRoll,
} from '@app/dnd5e';
import { FORMULA_MAX } from '@app/dice';
import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { copy } from '../copy.js';
import { Dialog } from '../ui/Dialog.js';
import { DiceField } from '../ui/DiceField.js';
import { Field } from '../ui/Field.js';
import { CheckField, TextField } from '../ui/fields.js';
import { SelectField } from '../ui/SelectField.js';
import { useSubmit } from '../ui/use-submit.js';
import { levelName, SPELL_LEVELS } from './describe.js';

const text = copy.spellForm;
const { spells: spellText } = copy;

interface SpellFormProps {
  readonly isNew: boolean;
  /** What to edit, or what a new one starts as. */
  readonly start: Spell;
  readonly onSave: (spell: Spell) => Promise<void>;
  readonly onClose: () => void;
}

/** A spell written by hand, or a changed copy of another one. */
export function SpellForm({ isNew, start, onSave, onClose }: SpellFormProps) {
  const [spell, setSpell] = useState(start);
  const { busy, error, submit } = useSubmit();
  const change = (changes: Partial<Spell>) => setSpell({ ...spell, ...changes });
  const textOf = (field: 'castingTime' | 'range' | 'duration') => ({
    label: text[field],
    maxLength: CARD_NOTE_MAX,
    value: spell[field],
    onChange: (event: { target: { value: string } }) => change({ [field]: event.target.value }),
  });
  const checkOf = (field: 'ritual' | 'concentration' | 'verbal' | 'somatic' | 'attack') => ({
    label: text[field],
    checked: spell[field],
    onChecked: (checked: boolean) => change({ [field]: checked }),
  });
  const setRoll = (place: number, changes: Partial<SpellRoll>) =>
    change({
      rolls: spell.rolls.map((roll, index) => (index === place ? { ...roll, ...changes } : roll)),
    });

  return (
    <Dialog title={isNew ? text.createTitle : text.editTitle} onClose={onClose}>
      <form
        className="form character-form"
        onSubmit={(event) => {
          event.preventDefault();
          void submit(() => onSave(spell));
        }}
      >
        <TextField
          label={text.name}
          data-autofocus
          required
          pattern=".*\S.*"
          maxLength={SPELL_NAME_MAX}
          placeholder={text.namePlaceholder}
          value={spell.name}
          onChange={(event) => change({ name: event.target.value })}
        />
        <div className="field-pair">
          <SelectField
            label={text.level}
            options={SPELL_LEVELS}
            nameOf={levelName}
            value={spell.level}
            onValue={(level) => change({ level })}
          />
          <SelectField
            label={text.school}
            options={SCHOOLS}
            nameOf={(school) => spellText.schools[school]}
            value={spell.school}
            onValue={(school) => change({ school })}
          />
        </div>
        <div className="field-pair">
          <TextField {...textOf('castingTime')} />
          <TextField {...textOf('range')} />
          <TextField {...textOf('duration')} />
        </div>
        <div className="check-fields">
          <CheckField {...checkOf('concentration')} />
          <CheckField {...checkOf('ritual')} />
          <CheckField {...checkOf('verbal')} />
          <CheckField {...checkOf('somatic')} />
        </div>
        <TextField
          label={text.material}
          maxLength={MATERIAL_MAX}
          placeholder={text.materialPlaceholder}
          value={spell.material}
          onChange={(event) => change({ material: event.target.value })}
        />
        <div className="field-pair">
          <SelectField
            label={text.save}
            options={['none', ...ABILITIES]}
            nameOf={(save) => (save === 'none' ? text.noSave : copy.rules.abilities[save])}
            value={spell.save ?? 'none'}
            onValue={(save) => change({ save: save === 'none' ? null : save })}
          />
        </div>
        <CheckField {...checkOf('attack')} />

        <fieldset className="attack-list">
          <legend>{text.rolls}</legend>
          {spell.rolls.map((roll, index) => (
            <div key={index} className="attack-fields">
              <div className="field-pair">
                <SelectField
                  label={text.rollKind}
                  options={['damage', 'healing', 'other']}
                  nameOf={(kind) => spellText.rolls[kind]}
                  value={roll.kind}
                  onValue={(kind) => setRoll(index, { kind })}
                />
                <DiceField
                  label={text.dice}
                  required
                  maxLength={FORMULA_MAX}
                  value={roll.dice}
                  onValue={(dice) => setRoll(index, { dice })}
                />
                <TextField
                  label={text.rollType}
                  maxLength={SHORT_TEXT_MAX}
                  placeholder={text.rollTypePlaceholder}
                  value={roll.type}
                  onChange={(event) => setRoll(index, { type: event.target.value })}
                />
              </div>
              <div className="field-pair">
                <DiceField
                  label={text.higher}
                  hint={text.higherHint}
                  allowsNumber
                  maxLength={FORMULA_MAX}
                  value={roll.higher}
                  onValue={(higher) => setRoll(index, { higher })}
                />
                {spell.level > 0 && (
                  <SelectField
                    label={text.every}
                    options={SPELL_LEVELS.slice(1)}
                    nameOf={String}
                    value={roll.every}
                    onValue={(every) => setRoll(index, { every })}
                  />
                )}
              </div>
              <CheckField
                label={text.addsAbility}
                checked={roll.addsAbility}
                onChecked={(addsAbility) => setRoll(index, { addsAbility })}
              />
              <button
                type="button"
                className="button button-danger"
                onClick={() => change({ rolls: spell.rolls.filter((_, place) => place !== index) })}
              >
                <Trash2 aria-hidden />
                {text.removeRoll}
              </button>
            </div>
          ))}
          {spell.rolls.length < SPELL_ROLLS_MAX && (
            <button
              type="button"
              className="button"
              onClick={() => change({ rolls: [...spell.rolls, newSpellRoll()] })}
            >
              <Plus aria-hidden />
              {text.addRoll}
            </button>
          )}
        </fieldset>

        <Field label={text.text} hint={copy.itemForm.textHint}>
          {(control) => (
            <textarea
              {...control}
              rows={6}
              maxLength={CARD_TEXT_MAX}
              value={spell.text}
              onChange={(event) => change({ text: event.target.value })}
            />
          )}
        </Field>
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
            {isNew ? text.create : text.saveChanges}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

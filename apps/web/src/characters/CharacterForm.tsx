import {
  ABILITIES,
  APPEARANCE_MAX,
  ARMOR_BONUS_MAX,
  ARMOR_CLASS_MAX,
  ATTACK_BONUS_MAX,
  ATTACKS_MAX,
  classSlots,
  HIT_POINTS_MAX,
  LEVEL_MAX,
  newSheet,
  NOTES_MAX,
  SCORE_MAX,
  SHORT_TEXT_MAX,
  SLOT_KINDS,
  SLOTS_MAX,
  SPEED_MAX,
  TRAININGS,
  type Ability,
  type Attack,
  type Sheet,
  type Skill,
  type Training,
} from '@app/dnd5e';
import { FORMULA_MAX, parseFormula } from '@app/dice';
import {
  CHARACTER_NAME_MAX,
  type CampaignDetail,
  type Character,
  type CharacterInput,
} from '@app/shared';
import { Plus, Trash2 } from 'lucide-react';
import { useId, useState } from 'react';
import { useAccount } from '../account/account-context.js';
import { copy } from '../copy.js';
import { Dialog } from '../ui/Dialog.js';
import { Field } from '../ui/Field.js';
import { NumberField, TextField } from '../ui/fields.js';
import { SelectField } from '../ui/SelectField.js';
import { useSubmit } from '../ui/use-submit.js';
import { SKILLS_BY_NAME } from './describe.js';
import { units } from './format.js';
import { newId } from './new-id.js';
import { NewPortrait } from './NewPortrait.js';
import type { PortraitChoice } from './PortraitPicker.js';

const text = copy.sheetForm;
const { abilities: abilityNames, skills: skillNames } = copy.rules;
const { distance } = units;

interface CharacterFormProps {
  /** Null for a character at home, which is always of the person. */
  readonly campaign: CampaignDetail | null;
  /** The character to edit; a new one when left out. */
  readonly character: Character | undefined;
  /** A new character may come with its portrait; later the sheet has its own way to it. */
  readonly onSave: (input: CharacterInput, portrait?: PortraitChoice) => Promise<void>;
  readonly onRemove: () => void;
  readonly onClose: () => void;
}

/** Everything a sheet keeps; modifiers and bonuses are worked out from it. */
export function CharacterForm({
  campaign,
  character,
  onSave,
  onRemove,
  onClose,
}: CharacterFormProps) {
  const account = useAccount();
  const isGameMaster = campaign?.role === 'gm';
  const [input, setInput] = useState<CharacterInput>(
    () => character ?? { name: '', ownerId: isGameMaster ? null : account.id, sheet: newSheet() },
  );
  const [portrait, setPortrait] = useState<PortraitChoice>();
  const { busy, error, submit } = useSubmit();
  const { name, ownerId, sheet } = input;
  const setSheet = (changes: Partial<Sheet>) =>
    setInput({ ...input, sheet: { ...sheet, ...changes } });

  function setSave(ability: Ability, trained: boolean) {
    const others = sheet.saves.filter((save) => save !== ability);
    setSheet({ saves: trained ? [...others, ability] : others });
  }
  function setSkill(skill: Skill, training: Training | undefined) {
    const { [skill]: _, ...others } = sheet.skills;
    setSheet({ skills: training ? { ...others, [skill]: training } : others });
  }
  const setAttack = (changed: Attack) =>
    setSheet({ attacks: sheet.attacks.map((one) => (one.id === changed.id ? changed : one)) });

  return (
    <Dialog title={character ? text.editTitle : text.createTitle} onClose={onClose}>
      <form
        className="form character-form"
        onSubmit={(event) => {
          event.preventDefault();
          // Only what the form edits: the state changes apart from the sheet.
          const { offered } = input;
          void submit(() =>
            onSave({ name, ownerId, sheet, ...(isGameMaster && { offered }) }, portrait),
          );
        }}
      >
        <div className="field-pair">
          <TextField
            label={text.name}
            data-autofocus
            required
            pattern=".*\S.*"
            maxLength={CHARACTER_NAME_MAX}
            placeholder={text.namePlaceholder}
            value={name}
            onChange={(event) => setInput({ ...input, name: event.target.value })}
          />
          {campaign && isGameMaster && (
            <Field label={text.owner}>
              {(control) => (
                <select
                  {...control}
                  value={ownerId ?? ''}
                  onChange={(event) => setInput({ ...input, ownerId: event.target.value || null })}
                >
                  <option value="">{text.nobody}</option>
                  <option value={account.id}>{text.yourself}</option>
                  {campaign.members
                    .filter(({ userId }) => userId !== account.id)
                    .map(({ userId, displayName }) => (
                      <option key={userId} value={userId}>
                        {displayName}
                      </option>
                    ))}
                </select>
              )}
            </Field>
          )}
        </div>
        {isGameMaster && (
          <label className="check">
            <input
              type="checkbox"
              checked={input.offered ?? false}
              onChange={({ target }) => setInput({ ...input, offered: target.checked })}
            />
            {text.offered}
          </label>
        )}
        <div className="field-pair">
          <TextField
            label={text.race}
            maxLength={SHORT_TEXT_MAX}
            value={sheet.race}
            onChange={(event) => setSheet({ race: event.target.value })}
          />
          <TextField
            label={text.className}
            maxLength={SHORT_TEXT_MAX}
            value={sheet.className}
            onChange={(event) => setSheet({ className: event.target.value })}
          />
          <NumberField
            label={text.level}
            min={1}
            max={LEVEL_MAX}
            value={sheet.level}
            onValue={(level) => setSheet({ level })}
          />
        </div>
        {!character && <NewPortrait choice={portrait} disabled={busy} onChoose={setPortrait} />}
        <div className="field-pair">
          <NumberField
            label={text.maxHitPoints}
            min={1}
            max={HIT_POINTS_MAX}
            value={sheet.maxHitPoints}
            onValue={(maxHitPoints) => setSheet({ maxHitPoints })}
          />
          <NumberField
            label={text.armorClass}
            min={0}
            max={ARMOR_CLASS_MAX}
            value={sheet.armorClass}
            onValue={(armorClass) => setSheet({ armorClass })}
          />
          <NumberField
            label={text.armorBonus}
            min={-ARMOR_BONUS_MAX}
            max={ARMOR_BONUS_MAX}
            value={sheet.armorBonus}
            onValue={(armorBonus) => setSheet({ armorBonus })}
          />
          <NumberField
            label={text.speed}
            min={0}
            max={distance.of(SPEED_MAX)}
            step={distance.square}
            value={distance.of(sheet.speed)}
            onValue={(speed) => setSheet({ speed: distance.toFeet(speed) })}
          />
          <p className="field-hint">{text.armorHint}</p>
        </div>

        <fieldset>
          <legend>{text.abilities}</legend>
          <div className="ability-fields">
            {ABILITIES.map((ability) => (
              <div key={ability}>
                <NumberField
                  label={abilityNames[ability]}
                  min={1}
                  max={SCORE_MAX}
                  value={sheet.abilities[ability]}
                  onValue={(score) =>
                    setSheet({ abilities: { ...sheet.abilities, [ability]: score } })
                  }
                />
                <label className="check">
                  <input
                    type="checkbox"
                    aria-label={text.saveOf(abilityNames[ability])}
                    checked={sheet.saves.includes(ability)}
                    onChange={(event) => setSave(ability, event.target.checked)}
                  />
                  {text.save}
                </label>
              </div>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>{text.skills}</legend>
          <div className="skill-fields">
            {SKILLS_BY_NAME.map((skill) => (
              <SkillField
                key={skill}
                label={skillNames[skill]}
                training={sheet.skills[skill]}
                onChange={(training) => setSkill(skill, training)}
              />
            ))}
          </div>
        </fieldset>

        <SpellcastingFields
          level={sheet.level}
          spellcasting={sheet.spellcasting}
          onChange={(spellcasting) => setSheet({ spellcasting })}
        />

        <fieldset className="attack-list">
          <legend>{text.attacks}</legend>
          <p className="field-hint">{text.attacksHint}</p>
          {sheet.attacks.map((attack) => (
            <AttackFields
              key={attack.id}
              attack={attack}
              onChange={setAttack}
              onRemove={() =>
                setSheet({ attacks: sheet.attacks.filter(({ id }) => id !== attack.id) })
              }
            />
          ))}
          {sheet.attacks.length < ATTACKS_MAX && (
            <button
              type="button"
              className="button"
              onClick={() => setSheet({ attacks: [...sheet.attacks, newAttack()] })}
            >
              <Plus aria-hidden />
              {text.addAttack}
            </button>
          )}
        </fieldset>

        <Field label={text.appearance} hint={text.appearanceHint}>
          {(control) => (
            <textarea
              {...control}
              rows={3}
              maxLength={APPEARANCE_MAX}
              value={sheet.appearance}
              onChange={(event) => setSheet({ appearance: event.target.value })}
            />
          )}
        </Field>
        <Field label={text.notes} hint={text.notesHint}>
          {(control) => (
            <textarea
              {...control}
              rows={5}
              maxLength={NOTES_MAX}
              value={sheet.notes}
              onChange={(event) => setSheet({ notes: event.target.value })}
            />
          )}
        </Field>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <div className="form-actions">
          {character && (
            <button type="button" className="button button-danger form-remove" onClick={onRemove}>
              <Trash2 aria-hidden />
              {text.remove}
            </button>
          )}
          <button type="button" className="button" onClick={onClose}>
            {copy.common.cancel}
          </button>
          <button type="submit" className="button button-primary" disabled={busy}>
            {character ? text.saveChanges : text.create}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

interface SpellcastingFieldsProps {
  readonly level: number;
  readonly spellcasting: Sheet['spellcasting'];
  readonly onChange: (spellcasting: Sheet['spellcasting']) => void;
}

/** Which ability casts the spells, and the slots of each level. */
function SpellcastingFields({ level, spellcasting, onChange }: SpellcastingFieldsProps) {
  const { ability, slots } = spellcasting;
  /** Fields keep what is typed, so filling them all starts them again. */
  const [filled, setFilled] = useState(0);
  return (
    <fieldset className="spellcasting">
      <legend>{text.spellcasting}</legend>
      <SelectField
        label={text.spellcastingAbility}
        options={['none', ...ABILITIES]}
        nameOf={(option) => (option === 'none' ? text.noSpellcasting : abilityNames[option])}
        value={ability ?? 'none'}
        onValue={(option) => onChange({ ability: option === 'none' ? null : option, slots })}
      />
      {(ability !== null || slots.some((count) => count > 0)) && (
        <>
          <p className="field-hint">{text.slots}</p>
          <div className="slot-fields">
            {slots.map((count, index) => (
              <NumberField
                key={`${filled}-${index}`}
                label={text.slotsOf(index + 1)}
                inputMode="numeric"
                min={0}
                max={SLOTS_MAX}
                value={count}
                onValue={(next) => onChange({ ability, slots: slots.with(index, next) })}
              />
            ))}
          </div>
          <div className="fill-slots">
            <span className="muted">{text.fillSlots}</span>
            {SLOT_KINDS.map((kind) => (
              <button
                key={kind}
                type="button"
                className="button"
                onClick={() => {
                  onChange({ ability, slots: classSlots(kind, level) });
                  setFilled(filled + 1);
                }}
              >
                {text.slotKinds[kind]}
              </button>
            ))}
          </div>
        </>
      )}
    </fieldset>
  );
}

function newAttack(): Attack {
  return {
    id: newId(),
    name: '',
    ability: 'strength',
    proficient: true,
    bonus: 0,
    damage: '',
    addsAbility: true,
    damageType: '',
  };
}

interface AttackFieldsProps {
  readonly attack: Attack;
  readonly onChange: (attack: Attack) => void;
  readonly onRemove: () => void;
}

function AttackFields({ attack, onChange, onRemove }: AttackFieldsProps) {
  const change = (changes: Partial<Attack>) => onChange({ ...attack, ...changes });
  return (
    <div className="attack-fields">
      <div className="field-pair">
        <TextField
          label={text.attackName}
          required
          pattern=".*\S.*"
          maxLength={SHORT_TEXT_MAX}
          placeholder={text.attackPlaceholder}
          value={attack.name}
          onChange={(event) => change({ name: event.target.value })}
        />
        <TextField
          label={text.damage}
          maxLength={FORMULA_MAX}
          placeholder={text.damagePlaceholder}
          value={attack.damage}
          onChange={(event) => {
            const { value } = event.target;
            const valid = !value.trim() || parseFormula(value) !== undefined;
            event.target.setCustomValidity(valid ? '' : text.damageInvalid);
            change({ damage: value });
          }}
        />
        <TextField
          label={text.damageType}
          maxLength={SHORT_TEXT_MAX}
          placeholder={text.damageTypePlaceholder}
          value={attack.damageType}
          onChange={(event) => change({ damageType: event.target.value })}
        />
      </div>
      <div className="field-pair">
        <Field label={text.ability}>
          {(control) => (
            <select
              {...control}
              value={attack.ability}
              onChange={(event) =>
                change({ ability: ABILITIES[event.target.selectedIndex] ?? attack.ability })
              }
            >
              {ABILITIES.map((ability) => (
                <option key={ability} value={ability}>
                  {abilityNames[ability]}
                </option>
              ))}
            </select>
          )}
        </Field>
        <NumberField
          label={text.bonus}
          min={-ATTACK_BONUS_MAX}
          max={ATTACK_BONUS_MAX}
          value={attack.bonus}
          onValue={(bonus) => change({ bonus })}
        />
      </div>
      <label className="check">
        <input
          type="checkbox"
          checked={attack.proficient}
          onChange={(event) => change({ proficient: event.target.checked })}
        />
        {text.proficient}
      </label>
      <label className="check">
        <input
          type="checkbox"
          checked={attack.addsAbility}
          onChange={(event) => change({ addsAbility: event.target.checked })}
        />
        {text.addsAbility}
      </label>
      <button type="button" className="button button-danger" onClick={onRemove}>
        <Trash2 aria-hidden />
        {text.removeAttack(attack.name)}
      </button>
    </div>
  );
}

interface SkillFieldProps {
  readonly label: string;
  readonly training: Training | undefined;
  readonly onChange: (training: Training | undefined) => void;
}

function SkillField({ label, training, onChange }: SkillFieldProps) {
  const id = useId();
  return (
    <div className="skill-field">
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        className={training && 'roll-option-set'}
        value={training ?? ''}
        onChange={(event) => onChange(TRAININGS[event.target.selectedIndex - 1])}
      >
        <option value="">{text.untrained}</option>
        {TRAININGS.map((option) => (
          <option key={option} value={option}>
            {text.trainings[option]}
          </option>
        ))}
      </select>
    </div>
  );
}

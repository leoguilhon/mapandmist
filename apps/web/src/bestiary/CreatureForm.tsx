import { parseFormula } from '@app/dice';
import {
  ABILITIES,
  ARMOR_CLASS_MAX,
  CHALLENGES,
  CREATURE_BONUS_MAX,
  CREATURE_SIZES,
  CREATURE_TEXT_MAX,
  CREATURE_TYPES,
  ENTRIES_MAX,
  ENTRY_NAME_MAX,
  ENTRY_SECTIONS,
  ENTRY_TEXT_MAX,
  findRolls,
  HIT_DICE_MAX,
  HIT_POINTS_MAX,
  newStatBlock,
  SCORE_MAX,
  type Entry,
  type EntrySection,
  type StatBlock,
} from '@app/dnd5e';
import { CREATURE_NAME_MAX, type CreatureInput } from '@app/shared';
import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { SKILLS_BY_NAME } from '../characters/describe.js';
import { copy } from '../copy.js';
import { Dialog } from '../ui/Dialog.js';
import { Field } from '../ui/Field.js';
import { NumberField, OptionalNumberField, TextField } from '../ui/fields.js';
import { useSubmit } from '../ui/use-submit.js';
import type { Listed } from './search.js';

const text = copy.creatureForm;
const { abilities: abilityNames, skills: skillNames } = copy.rules;
const TEXTS = [
  'senses',
  'languages',
  'vulnerabilities',
  'resistances',
  'immunities',
  'conditionImmunities',
] as const;

interface CreatureFormProps {
  /** The creature to edit; a new one when left out. */
  readonly creature: Listed | undefined;
  /** What a new one starts as. */
  readonly model: CreatureInput | undefined;
  readonly onSave: (input: CreatureInput) => Promise<void>;
  readonly onRemove: () => void;
  readonly onClose: () => void;
}

const blank = () => ({ ...newStatBlock(), speed: copy.creatureForm.startSpeed });

/** A creature as the rules write them: the texts of its attacks say what to roll. */
export function CreatureForm({ creature, model, onSave, onRemove, onClose }: CreatureFormProps) {
  const [{ name, statBlock }, setInput] = useState<CreatureInput>(() => {
    const start = creature ?? model;
    return { name: start?.name ?? '', statBlock: start?.statBlock ?? blank() };
  });
  const { busy, error, submit } = useSubmit();
  const change = (changes: Partial<StatBlock>) =>
    setInput({ name, statBlock: { ...statBlock, ...changes } });
  const textOf = (
    field: (typeof TEXTS)[number] | 'subtype' | 'alignment' | 'armorNote' | 'speed',
  ) => ({
    maxLength: CREATURE_TEXT_MAX,
    value: statBlock[field],
    onChange: (event: { target: { value: string } }) => change({ [field]: event.target.value }),
  });

  return (
    <Dialog title={creature ? text.editTitle : text.createTitle} onClose={onClose}>
      <form
        className="form character-form"
        onSubmit={(event) => {
          event.preventDefault();
          void submit(() => onSave({ name, statBlock }));
        }}
      >
        <TextField
          label={text.name}
          data-autofocus
          required
          pattern=".*\S.*"
          maxLength={CREATURE_NAME_MAX}
          placeholder={text.namePlaceholder}
          value={name}
          onChange={(event) => setInput({ name: event.target.value, statBlock })}
        />
        <div className="field-pair">
          <Field label={text.type}>
            {(control) => (
              <select
                {...control}
                value={statBlock.type}
                onChange={({ target }) =>
                  change({ type: CREATURE_TYPES[target.selectedIndex] ?? statBlock.type })
                }
              >
                {CREATURE_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {copy.creatureTypes[type]}
                  </option>
                ))}
              </select>
            )}
          </Field>
          <Field label={text.size}>
            {(control) => (
              <select
                {...control}
                value={statBlock.size}
                onChange={({ target }) =>
                  change({ size: CREATURE_SIZES[target.selectedIndex] ?? statBlock.size })
                }
              >
                {CREATURE_SIZES.map((size) => (
                  <option key={size} value={size}>
                    {text.sizes[size]}
                  </option>
                ))}
              </select>
            )}
          </Field>
          <Field label={text.challenge}>
            {(control) => (
              <select
                {...control}
                value={statBlock.challenge}
                onChange={({ target }) =>
                  change({ challenge: CHALLENGES[target.selectedIndex] ?? statBlock.challenge })
                }
              >
                {CHALLENGES.map((challenge) => (
                  <option key={challenge} value={challenge}>
                    {challenge}
                  </option>
                ))}
              </select>
            )}
          </Field>
        </div>
        <div className="field-pair">
          <TextField
            label={text.subtype}
            placeholder={text.subtypePlaceholder}
            {...textOf('subtype')}
          />
          <TextField
            label={text.alignment}
            placeholder={text.alignmentPlaceholder}
            {...textOf('alignment')}
          />
        </div>
        <div className="field-pair">
          <NumberField
            label={text.hitPoints}
            min={1}
            max={HIT_POINTS_MAX}
            value={statBlock.hitPoints}
            onValue={(hitPoints) => change({ hitPoints })}
          />
          <TextField
            label={text.hitDice}
            maxLength={HIT_DICE_MAX}
            placeholder="2d8 + 2"
            value={statBlock.hitDice}
            onChange={({ target }) => {
              const valid = !target.value.trim() || parseFormula(target.value) !== undefined;
              target.setCustomValidity(valid ? '' : copy.sheetForm.damageInvalid);
              change({ hitDice: target.value });
            }}
          />
          <TextField label={text.speed} {...textOf('speed')} />
        </div>
        <div className="field-pair">
          <NumberField
            label={text.armorClass}
            min={0}
            max={ARMOR_CLASS_MAX}
            value={statBlock.armorClass}
            onValue={(armorClass) => change({ armorClass })}
          />
          <TextField
            label={text.armorNote}
            placeholder={text.armorNotePlaceholder}
            {...textOf('armorNote')}
          />
        </div>

        <fieldset>
          <legend>{text.abilities}</legend>
          <p className="field-hint">{text.savesHint}</p>
          <div className="ability-fields">
            {ABILITIES.map((ability) => (
              <div key={ability} className="ability-field">
                <NumberField
                  label={abilityNames[ability]}
                  min={1}
                  max={SCORE_MAX}
                  value={statBlock.abilities[ability]}
                  onValue={(score) =>
                    change({ abilities: { ...statBlock.abilities, [ability]: score } })
                  }
                />
                <OptionalNumberField
                  label={text.save}
                  aria-label={text.saveOf(abilityNames[ability])}
                  inputMode="text"
                  min={-CREATURE_BONUS_MAX}
                  max={CREATURE_BONUS_MAX}
                  value={statBlock.saves[ability] ?? null}
                  onValue={(bonus) => change({ saves: withBonus(statBlock.saves, ability, bonus) })}
                />
              </div>
            ))}
          </div>
        </fieldset>

        <details>
          <summary>{text.skills}</summary>
          <p className="field-hint">{text.skillsHint}</p>
          <div className="bonus-fields">
            {SKILLS_BY_NAME.map((skill) => (
              <OptionalNumberField
                key={skill}
                label={skillNames[skill]}
                inputMode="text"
                min={-CREATURE_BONUS_MAX}
                max={CREATURE_BONUS_MAX}
                value={statBlock.skills[skill] ?? null}
                onValue={(bonus) => change({ skills: withBonus(statBlock.skills, skill, bonus) })}
              />
            ))}
          </div>
        </details>

        <details>
          <summary>{text.defences}</summary>
          <div className="form">
            {TEXTS.map((field) => (
              <TextField key={field} label={copy.statBlock.facts[field]} {...textOf(field)} />
            ))}
          </div>
        </details>

        <p className="field-hint">{text.rollsHint}</p>
        {ENTRY_SECTIONS.map((section) => (
          <EntryFields
            key={section}
            section={section}
            entries={statBlock[section]}
            onChange={(entries) => change({ [section]: entries })}
          >
            {section === 'legendary' && statBlock.legendary.length > 0 && (
              <Field label={text.legendaryIntro}>
                {(control) => (
                  <textarea
                    {...control}
                    rows={2}
                    maxLength={ENTRY_TEXT_MAX}
                    value={statBlock.legendaryIntro}
                    onChange={(event) => change({ legendaryIntro: event.target.value })}
                  />
                )}
              </Field>
            )}
          </EntryFields>
        ))}

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <div className="form-actions">
          {creature && (
            <button type="button" className="button button-danger form-remove" onClick={onRemove}>
              <Trash2 aria-hidden />
              {text.remove}
            </button>
          )}
          <button type="button" className="button" onClick={onClose}>
            {copy.common.cancel}
          </button>
          <button type="submit" className="button button-primary" disabled={busy}>
            {creature ? text.saveChanges : text.create}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

/** The bonuses with one of them changed, or left out with null. */
function withBonus<Name extends string>(
  bonuses: Partial<Record<Name, number>>,
  name: Name,
  bonus: number | null,
): Partial<Record<Name, number>> {
  const { [name]: _, ...others } = bonuses;
  return { ...others, ...(bonus !== null && { [name]: bonus }) } as Partial<Record<Name, number>>;
}

interface EntryFieldsProps {
  readonly section: EntrySection;
  readonly entries: readonly Entry[];
  readonly onChange: (entries: Entry[]) => void;
  readonly children?: React.ReactNode;
}

function EntryFields({ section, entries, onChange, children }: EntryFieldsProps) {
  const setEntry = (place: number, changes: Partial<Entry>) =>
    onChange(entries.map((entry, index) => (index === place ? { ...entry, ...changes } : entry)));
  return (
    <fieldset className="attack-list">
      <legend>{copy.statBlock.sections[section]}</legend>
      {children}
      {entries.map((entry, index) => {
        const rolls = findRolls(entry.text).filter(({ roll }) => roll);
        return (
          <div key={index} className="attack-fields">
            <TextField
              label={text.entryName}
              required
              pattern=".*\S.*"
              maxLength={ENTRY_NAME_MAX}
              placeholder={text.entryPlaceholders[section]}
              value={entry.name}
              onChange={(event) => setEntry(index, { name: event.target.value })}
            />
            <Field
              label={text.entryText}
              {...(rolls.length > 0 && {
                hint: text.found(rolls.map((part) => part.text).join(' · ')),
              })}
            >
              {(control) => (
                <textarea
                  {...control}
                  rows={3}
                  maxLength={ENTRY_TEXT_MAX}
                  value={entry.text}
                  onChange={(event) => setEntry(index, { text: event.target.value })}
                />
              )}
            </Field>
            <button
              type="button"
              className="button button-danger"
              onClick={() => onChange(entries.filter((_, place) => place !== index))}
            >
              <Trash2 aria-hidden />
              {text.removeEntry(entry.name)}
            </button>
          </div>
        );
      })}
      {entries.length < ENTRIES_MAX && (
        <button
          type="button"
          className="button"
          onClick={() => onChange([...entries, { name: '', text: '' }])}
        >
          <Plus aria-hidden />
          {text.addEntry[section]}
        </button>
      )}
    </fieldset>
  );
}

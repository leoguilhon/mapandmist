import {
  ABILITIES,
  abilityModifier,
  APPEARANCE_MAX,
  armorClassOf,
  newState,
  SKILLS,
  type Skill,
} from '@app/dnd5e';
import type { SrdSpell } from '@app/dnd5e/compendium';
import {
  ANCESTRIES,
  BACKGROUND_IDS,
  CLASS_STARTS,
  createCharacter,
  EXPERTISE_COUNT,
  POINTS,
  pointsSpent,
  raceRules,
  scoresOf,
  skillsOf,
  spellCounts,
  STARTING_GOLD,
  STYLES,
  suggest,
  suggestedSpells,
  type Creation,
} from '@app/dnd5e/creation';
import {
  ANCESTRY_WORDS,
  BACKGROUND_WORDS,
  CLASS_WORDS,
  creationWords,
  nameIn,
  RACE_WORDS,
  STYLE_WORDS,
} from '@app/dnd5e/creation-text';
import { CHARACTER_NAME_MAX } from '@app/shared';
import { Dices, Minus, Plus, RotateCcw } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { api } from '../api.js';
import type { Compendium } from '../compendium/use-compendium.js';
import { copy } from '../copy.js';
import { language } from '../language.js';
import { Field } from '../ui/Field.js';
import { SelectField } from '../ui/SelectField.js';
import { mayMove, withBackground, withScores } from './creation.js';
import { SKILLS_BY_NAME } from './describe.js';
import { formatDistance, signed } from './format.js';
import { newId } from './new-id.js';
import { NewPortrait } from './NewPortrait.js';
import type { PortraitChoice } from './PortraitPicker.js';

const text = copy.creation;
const { abilities: abilityNames, skills: skillNames } = copy.rules;

interface StepProps {
  readonly choice: Creation;
  readonly onChange: (choice: Creation) => void;
}

const classNameOf = ({ classId, feminine }: Creation) =>
  nameIn(CLASS_WORDS[classId], language, feminine);

/** Goes back to what was suggested, once something is different. */
function BackToSuggestion({ isShown, onClick }: { isShown: boolean; onClick: () => void }) {
  return isShown ? (
    <button type="button" className="button creation-reset" onClick={onClick}>
      <RotateCcw aria-hidden />
      {text.useSuggestion}
    </button>
  ) : null;
}

/** Buys the scores with points, starting from those that suit the class. */
export function ScoresStep({ choice, onChange }: StepProps) {
  const { race, classId, scores, freeIncreases } = choice;
  const { increases, freeIncreases: free = 0 } = raceRules(race);
  const suggested = suggest(race, classId);
  const after = scoresOf(choice);
  const [first, second] = CLASS_STARTS[classId].abilities;
  const isSame = ABILITIES.every((ability) => scores[ability] === suggested.scores[ability]);
  return (
    <>
      <p className="creation-points" role="status">
        <strong>{text.pointsLeft(POINTS - pointsSpent(scores))}</strong>
        <span className="muted">{text.pointsHint}</span>
      </p>
      <ul className="creation-scores">
        {ABILITIES.map((ability) => {
          const move = (step: 1 | -1) =>
            onChange(
              withScores(choice, { scores: { ...scores, [ability]: scores[ability] + step } }),
            );
          const bonus = after[ability] - scores[ability];
          return (
            <li key={ability}>
              <div className="creation-score-name">
                <strong>{abilityNames[ability]}</strong>
                <span className="muted">{text.uses[ability]}</span>
                {(ability === first || ability === second) && (
                  <span className="creation-badge">{text.main(classNameOf(choice))}</span>
                )}
              </div>
              <div className="creation-stepper">
                <button
                  type="button"
                  className="icon-button"
                  aria-label={text.lower(abilityNames[ability])}
                  disabled={!mayMove(choice, ability, -1)}
                  onClick={() => move(-1)}
                >
                  <Minus aria-hidden />
                </button>
                <span className="creation-total">
                  <strong>{after[ability]}</strong>
                  <span>{signed(abilityModifier({ abilities: after }, ability))}</span>
                </span>
                <button
                  type="button"
                  className="icon-button"
                  aria-label={text.raise(abilityNames[ability])}
                  disabled={!mayMove(choice, ability, 1)}
                  onClick={() => move(1)}
                >
                  <Plus aria-hidden />
                </button>
              </div>
              <span className="muted creation-bonus">
                {bonus > 0 && text.fromRace(signed(bonus))}
              </span>
            </li>
          );
        })}
      </ul>
      {free > 0 && (
        <fieldset>
          <legend>{text.raiseMore}</legend>
          <div className="field-pair">
            {freeIncreases.map((value, index) => (
              <SelectField
                key={index}
                label={text.raiseMoreOf(index + 1)}
                options={ABILITIES.filter(
                  (one) => one === value || (!increases[one] && !freeIncreases.includes(one)),
                )}
                nameOf={(one) => abilityNames[one]}
                value={value}
                onValue={(next) =>
                  onChange(withScores(choice, { freeIncreases: freeIncreases.with(index, next) }))
                }
              />
            ))}
          </div>
        </fieldset>
      )}
      <BackToSuggestion
        isShown={!isSame}
        onClick={() => onChange(withScores(choice, { scores: suggested.scores }))}
      />
    </>
  );
}

/** Keeps only the doubled skills they still have. */
const withSkills = (choice: Creation, changes: Partial<Creation>): Creation => {
  const next = { ...choice, ...changes };
  const skills = skillsOf(next);
  return { ...next, expertise: next.expertise.filter((skill) => skills.includes(skill)) };
};

export function SkillsStep({ choice, onChange }: StepProps) {
  const { race, classId, background, backgroundSkills, raceSkills, classSkills } = choice;
  const own = raceRules(race).skills ?? [];
  const { skills, skillCount } = CLASS_STARTS[classId];
  const all = skillsOf(choice);
  const names = (some: readonly Skill[]) => some.map((skill) => skillNames[skill]).join(', ');
  const selects = (key: 'backgroundSkills' | 'raceSkills', values: readonly Skill[]) => (
    <div className="field-pair">
      {values.map((value, index) => (
        <SelectField
          key={index}
          label={text.skillOf(index + 1)}
          options={SKILLS_BY_NAME.filter((skill) => skill === value || !all.includes(skill))}
          nameOf={(skill) => skillNames[skill]}
          value={value}
          onValue={(next) => onChange(withSkills(choice, { [key]: values.with(index, next) }))}
        />
      ))}
    </div>
  );
  return (
    <>
      {raceRules(race).hasAncestry && (
        <SelectField
          label={text.ancestry}
          options={ANCESTRIES}
          nameOf={(one) => {
            const { name, damage } = ANCESTRY_WORDS[one];
            return text.ancestryOf(name[language], damage[language]);
          }}
          value={choice.ancestry}
          onValue={(ancestry) => onChange({ ...choice, ancestry })}
        />
      )}
      <fieldset className="choices">
        <legend>{text.background}</legend>
        {BACKGROUND_IDS.map((id) => (
          <label key={id}>
            <input
              type="radio"
              name="background"
              checked={id === background}
              onChange={() => onChange(withBackground(choice, id))}
            />
            {BACKGROUND_WORDS[id].name[language]}
          </label>
        ))}
      </fieldset>
      <p className="muted">{BACKGROUND_WORDS[background].story[language]}</p>
      <fieldset>
        <legend>{text.backgroundSkills}</legend>
        {selects('backgroundSkills', backgroundSkills)}
      </fieldset>
      {raceSkills.length > 0 && (
        <fieldset>
          <legend>{text.raceSkills}</legend>
          {selects('raceSkills', raceSkills)}
        </fieldset>
      )}
      <Checks
        legend={text.classSkills(skillCount)}
        {...(own.length > 0 && { hint: text.alreadyFrom(names(own)) })}
        options={SKILLS_BY_NAME.filter(
          (skill) =>
            skills.includes(skill) && (classSkills.includes(skill) || !all.includes(skill)),
        )}
        nameOf={(skill) => skillNames[skill]}
        values={classSkills}
        count={skillCount}
        onChange={(next) => onChange(withSkills(choice, { classSkills: next }))}
      />
      {classId === 'rogue' && (
        <Checks
          legend={text.expertise}
          options={SKILLS_BY_NAME.filter((skill) => all.includes(skill))}
          nameOf={(skill) => skillNames[skill]}
          values={choice.expertise}
          count={EXPERTISE_COUNT}
          onChange={(expertise) => onChange({ ...choice, expertise })}
        />
      )}
    </>
  );
}

interface ChecksProps<Value extends string> {
  readonly legend: string;
  readonly hint?: string;
  readonly options: readonly Value[];
  readonly nameOf: (value: Value) => string;
  /** A line or two about each one. */
  readonly aboutOf?: (value: Value) => string;
  readonly suggested?: readonly Value[];
  readonly values: readonly Value[];
  readonly count: number;
  readonly onChange: (values: Value[]) => void;
}

/** Some out of many; with all of them chosen, one has to go before another comes. */
function Checks<Value extends string>({
  legend,
  hint,
  options,
  nameOf,
  aboutOf,
  suggested = [],
  values,
  count,
  onChange,
}: ChecksProps<Value>) {
  return (
    <fieldset className="creation-checks">
      <legend>
        {legend} <span className="creation-count">{text.chosen(values.length, count)}</span>
      </legend>
      {hint && <p className="field-hint">{hint}</p>}
      <div className={aboutOf ? 'creation-options creation-options-long' : 'creation-options'}>
        {options.map((value) => {
          const isChosen = values.includes(value);
          return (
            <label key={value} className="check">
              <input
                type="checkbox"
                checked={isChosen}
                disabled={!isChosen && values.length >= count}
                onChange={() =>
                  onChange(
                    isChosen ? values.filter((other) => other !== value) : [...values, value],
                  )
                }
              />
              <span>
                {nameOf(value)}
                {suggested.includes(value) && (
                  <span className="creation-badge">{text.suggestion}</span>
                )}
                {aboutOf && <span className="muted creation-about">{aboutOf(value)}</span>}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

interface CompendiumStepProps extends StepProps {
  readonly compendium: Compendium;
}

export function MagicStep({ choice, compendium, onChange }: CompendiumStepProps) {
  const { classId, race } = choice;
  const { pathSpells = [], moreSpells = [] } = CLASS_STARTS[classId];
  const counts = spellCounts(choice);
  const { srd } = compendium;
  if (!srd) return <p role="status">{text.spellsLoading}</p>;
  const nameOf = (id: string) => compendium.findSpell(id)?.name ?? id;
  const aboutOf = (id: string) => compendium.findSpell(id)?.text ?? '';
  const suggested = suggestedSpells(choice);
  const first = (some: readonly SrdSpell[], best: readonly string[]) => {
    const ids = some.map(({ id }) => id);
    return [...best.filter((id) => ids.includes(id)), ...ids.filter((id) => !best.includes(id))];
  };
  const cantrips = srd.spells.filter(
    ({ id, level, classes }) =>
      level === 0 && classes.some((one) => one === classId) && id !== choice.raceCantrip,
  );
  const spells = srd.spells.filter(
    ({ id, level, classes }) =>
      level === 1 &&
      !pathSpells.includes(id) &&
      (classes.some((one) => one === classId) || moreSpells.includes(id)),
  );
  const isPrepared = counts.prepared !== null && classId !== 'wizard';
  return (
    <>
      {raceRules(race).wizardCantrip && choice.raceCantrip && (
        <SelectField
          label={text.raceCantrip}
          options={srd.spells
            .filter(
              ({ id, level, classes }) =>
                level === 0 && classes.includes('wizard') && !choice.cantrips.includes(id),
            )
            .map(({ id }) => id)}
          nameOf={nameOf}
          value={choice.raceCantrip}
          onValue={(raceCantrip) => onChange({ ...choice, raceCantrip })}
        />
      )}
      {counts.cantrips > 0 && (
        <Checks
          legend={text.cantrips}
          options={first(cantrips, suggested.cantrips)}
          {...{ nameOf, aboutOf }}
          suggested={suggested.cantrips}
          values={choice.cantrips}
          count={counts.cantrips}
          onChange={(next) => onChange({ ...choice, cantrips: next })}
        />
      )}
      {counts.spells > 0 && (
        <Checks
          legend={classId === 'wizard' ? text.book : isPrepared ? text.prepared : text.learned}
          hint={[
            ...(classId === 'wizard' ? [text.bookHint(counts.prepared ?? 0)] : []),
            ...(isPrepared ? [text.preparedHint] : []),
            ...(pathSpells.length > 0 ? [text.always(pathSpells.map(nameOf).join(', '))] : []),
          ].join(' ')}
          options={first(spells, suggested.spells)}
          {...{ nameOf, aboutOf }}
          suggested={suggested.spells}
          values={choice.spells}
          count={counts.spells}
          onChange={(next) => onChange({ ...choice, spells: next })}
        />
      )}
    </>
  );
}

export function KitStep({ choice, compendium, onChange }: CompendiumStepProps) {
  const { classId } = choice;
  return (
    <>
      {classId === 'fighter' && (
        <SelectField
          label={text.style}
          options={STYLES}
          nameOf={(style) => STYLE_WORDS[style][language].join(': ')}
          value={choice.style}
          onValue={(style) => onChange({ ...choice, style })}
        />
      )}
      <fieldset className="creation-kits">
        <legend>{text.kit}</legend>
        {CLASS_STARTS[classId].kits.map(({ parts, suits }, index) => (
          <label key={index}>
            <input
              type="radio"
              name="kit"
              checked={choice.kit === index}
              onChange={() => onChange({ ...choice, kit: index })}
            />
            <strong>
              {text.kitOf(index + 1)}
              {index === 0 && <span className="creation-badge">{text.suggestion}</span>}
            </strong>
            {suits && <span className="muted">{text.kitSuits(abilityNames[suits])}</span>}
            <ul>
              {parts.map(({ item, quantity = 1 }) => {
                const picture = compendium.pictureOf(item);
                return (
                  <li key={item}>
                    {picture ? (
                      <img src={api.smallImageUrl(picture)} alt="" />
                    ) : (
                      <span aria-hidden />
                    )}
                    {quantity > 1 && `${quantity} × `}
                    {compendium.findItem(item)?.name ?? '…'}
                  </li>
                );
              })}
            </ul>
          </label>
        ))}
      </fieldset>
      <p className="muted">{text.gold(STARTING_GOLD)}</p>
    </>
  );
}

interface FinishStepProps extends CompendiumStepProps {
  readonly name: string;
  readonly portrait: PortraitChoice | undefined;
  readonly busy: boolean;
  readonly onName: (name: string) => void;
  readonly onPortrait: (portrait: PortraitChoice | undefined) => void;
  /** What only a game master decides. */
  readonly children: ReactNode;
}

export function FinishStep({
  choice,
  compendium,
  name,
  portrait,
  busy,
  onChange,
  onName,
  onPortrait,
  children,
}: FinishStepProps) {
  const [suggestedNames] = useState(() => shuffled(text.names));
  const { race, classId } = choice;
  const { sheet, belongings } = createCharacter(choice, creationWords(choice, language), newId);
  const kit = compendium.kitOf({ ...newState(sheet), ...belongings });
  const forms = [false, true].map((feminine) =>
    [RACE_WORDS[race], CLASS_WORDS[classId]]
      .map((words) => nameIn(words, language, feminine))
      .join(' · '),
  );
  return (
    <>
      <div className="creation-named">
        <Field label={text.name}>
          {(control) => (
            <input
              {...control}
              type="text"
              required
              pattern=".*\S.*"
              autoComplete="off"
              maxLength={CHARACTER_NAME_MAX}
              value={name}
              onChange={({ target }) => onName(target.value)}
            />
          )}
        </Field>
        <button
          type="button"
          className="button"
          onClick={() =>
            onName(
              suggestedNames[(suggestedNames.indexOf(name) + 1) % suggestedNames.length] ?? name,
            )
          }
        >
          <Dices aria-hidden />
          {text.suggestName}
        </button>
      </div>
      {forms[0] !== forms[1] && (
        <fieldset className="choices">
          <legend>{text.form}</legend>
          {forms.map((form, index) => (
            <label key={form}>
              <input
                type="radio"
                name="form"
                checked={choice.feminine === (index === 1)}
                onChange={() => onChange({ ...choice, feminine: index === 1 })}
              />
              {form}
            </label>
          ))}
        </fieldset>
      )}
      {children}
      <section className="creation-summary" aria-label={text.summary}>
        <h4>{text.summary}</h4>
        <dl>
          <div>
            <dt>{text.hitPoints}</dt>
            <dd>{sheet.maxHitPoints}</dd>
          </div>
          <div>
            <dt>{text.armorClass}</dt>
            <dd>{kit ? armorClassOf(sheet, kit.items).total : '…'}</dd>
          </div>
          <div>
            <dt>{text.speed}</dt>
            <dd>{formatDistance(sheet.speed)}</dd>
          </div>
        </dl>
        <p className="muted">
          {SKILLS.filter((skill) => sheet.skills[skill])
            .map((skill) => skillNames[skill])
            .join(', ')}
        </p>
      </section>
      <NewPortrait choice={portrait} disabled={busy} onChoose={onPortrait} />
      <Field label={text.appearance}>
        {(control) => (
          <textarea
            {...control}
            rows={2}
            maxLength={APPEARANCE_MAX}
            value={choice.appearance}
            onChange={({ target }) => onChange({ ...choice, appearance: target.value })}
          />
        )}
      </Field>
    </>
  );
}

/** In another order for each person, so that not everyone has the same name. */
function shuffled(names: readonly string[]): string[] {
  return names
    .map((name) => ({ name, at: Math.random() }))
    .toSorted((a, b) => a.at - b.at)
    .map(({ name }) => name);
}

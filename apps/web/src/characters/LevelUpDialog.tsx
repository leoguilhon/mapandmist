import {
  ABILITIES,
  averageOf,
  CLASS_IDS,
  CLASSES,
  classOf,
  gainsExpertise,
  HIT_DICE,
  hitDieOf,
  improvesAbilities,
  levelUp,
  NATURAL_SCORE_MAX,
  notesHave,
  pathSpellsAt,
  proficiencyBonus,
  racialHitPoints,
  spellGains,
  withFeature,
  type Ability,
  type ClassId,
  type HitDie,
  type LevelUp,
  type Skill,
} from '@app/dnd5e';
import { featuresAt, PATH_NAMES, pathTitles } from '@app/dnd5e/class-features';
import type { Character, LevelGain } from '@app/shared';
import { useState } from 'react';
import { copy } from '../copy.js';
import { language } from '../language.js';
import { Dialog } from '../ui/Dialog.js';
import { NumberField } from '../ui/fields.js';
import { SelectField } from '../ui/SelectField.js';
import { useSubmit } from '../ui/use-submit.js';
import type { CharacterCalls } from './calls.js';
import { SKILLS_BY_NAME } from './describe.js';
import { formatDistance, signed } from './format.js';
import { SaveCharacter } from './SaveCharacter.js';

const text = copy.levelUp;
const { abilities: abilityNames, skills: skillNames } = copy.rules;

const OTHER = 'other';
type ClassChoice = ClassId | typeof OTHER;
const FEAT = 'feat';
type Increase = Ability | typeof FEAT;

interface LevelUpDialogProps {
  readonly calls: CharacterCalls;
  readonly character: Character;
  readonly spellName: (srdId: string) => string;
  readonly canSave: boolean;
  /** Whether it is on no campaign, where it always is rested. */
  readonly isHome: boolean;
  /** Opens the spells to choose the new ones. */
  readonly onSpells: () => void;
  readonly onClose: () => void;
}

/** Takes a character to the next level: asks only what the rules leave to the player. */
export function LevelUpDialog({
  calls,
  character,
  spellName,
  canSave,
  isHome,
  onSpells,
  onClose,
}: LevelUpDialogProps) {
  // The sheet changes while this is open; the choices are about the one from before.
  const [{ name, sheet }] = useState(character);
  const level = sheet.level + 1;
  const [classChoice, setClassChoice] = useState<ClassChoice>(classOf(sheet.className) ?? OTHER);
  const [hitDie, setHitDie] = useState<HitDie>(8);
  const [rolls, setRolls] = useState(false);
  const [bonus, setBonus] = useState(() => racialHitPoints(sheet.race));
  const [increases, setIncreases] = useState<readonly [Increase, Increase]>(() => {
    const best = favorite(classOf(sheet.className), sheet.abilities);
    return [best, best];
  });
  const [experts, setExperts] = useState<readonly Skill[]>([]);
  /** What was unchecked or checked by hand, by its title. */
  const [chosen, setChosen] = useState<Readonly<Record<string, boolean>>>({});
  const [rests, setRests] = useState(true);
  const [gain, setGain] = useState<LevelGain>();
  const { busy, error, submit } = useSubmit();

  const classId = classChoice === OTHER ? null : classChoice;
  const features = classId ? featuresAt(classId, level, language) : [];
  const isImproving = improvesAbilities(classId, level);
  const isExpert = gainsExpertise(classId, level);
  /** On the notes from before, or beginning now: then the path is most likely theirs. */
  const titles = classId ? pathTitles(classId, sheet.level, language) : [];
  const follows = titles.length === 0 || titles.some((title) => notesHave(sheet.notes, title));
  const takes = ({ title, ofPath }: { title: string; ofPath: boolean }) =>
    chosen[title] ?? (!ofPath || follows);
  const pathSpells = pathSpellsAt(classId, level);
  const takesSpells = chosen[OTHER] ?? follows;

  const choice: LevelUp = {
    ...{ from: sheet.level, classId, hitDie, rolls, bonus, rests },
    increases: isImproving ? increases.filter((one) => one !== FEAT) : [],
    expertise: isExpert ? [...experts] : [],
    spells: takesSpells ? [...pathSpells] : [],
    notes: features.filter(takes).reduce(withFeature, sheet.notes),
  };
  const die = hitDieOf(choice);
  const after = levelUp(sheet, choice, averageOf(die));
  const spells = spellGains(classId, after);
  const isTooHigh = ABILITIES.some(
    (ability) => choice.increases.includes(ability) && after.abilities[ability] > NATURAL_SCORE_MAX,
  );
  const changes = [
    ...(proficiencyBonus(after) !== proficiencyBonus(sheet)
      ? [text.proficiency(signed(proficiencyBonus(after)))]
      : []),
    ...after.spellcasting.slots.flatMap((count, index) => {
      const before = sheet.spellcasting.slots[index]!;
      return count === before ? [] : [text.slots(index + 1, before, count)];
    }),
    ...(after.speed !== sheet.speed ? [text.speed(formatDistance(after.speed))] : []),
    ...(after.saves.length > sheet.saves.length ? [text.saves] : []),
  ];
  const picksSpells = spells !== null && (spells.cantrips > 0 || spells.learned > 0);

  if (gain) {
    return (
      <Dialog title={text.doneTitle(name, level)} onClose={onClose}>
        <div className="form">
          <p role="status">
            {rolls ? text.rolled(die, gain.die, gain.hitPoints) : text.gained(gain.hitPoints)}
          </p>
          {spells && <SpellAdvice gains={spells} />}
          <div className="form-actions">
            {canSave && <SaveCharacter character={character} />}
            {spells && (picksSpells || spells.prepared !== null) && (
              <button type="button" className="button" onClick={onSpells}>
                {text.chooseSpells}
              </button>
            )}
            <button type="button" className="button button-primary" onClick={onClose}>
              {text.done}
            </button>
          </div>
        </div>
      </Dialog>
    );
  }

  return (
    <Dialog title={text.title(name, level)} onClose={onClose}>
      <form
        className="form level-up"
        onSubmit={(event) => {
          event.preventDefault();
          void submit(async () => setGain(await calls.levelUp(choice)));
        }}
      >
        <div className="field-pair">
          <SelectField
            label={text.className}
            options={[...CLASS_IDS, OTHER]}
            nameOf={(option) => text.classes[option]}
            value={classChoice}
            onValue={(next) => {
              setClassChoice(next);
              setExperts([]);
            }}
          />
          {classId === null && (
            <SelectField
              label={text.hitDie}
              options={HIT_DICE}
              nameOf={(sides) => `d${sides}`}
              value={hitDie}
              onValue={setHitDie}
            />
          )}
        </div>
        {classId === null && <p className="field-hint">{text.otherHint}</p>}

        <fieldset className="bring-options">
          <legend>{text.hitPoints}</legend>
          {[false, true].map((isRoll) => (
            <label key={String(isRoll)} className="bring-option">
              <input
                type="radio"
                name="hit-points"
                checked={rolls === isRoll}
                onChange={() => setRolls(isRoll)}
              />
              <span className="bring-option-text">
                <strong>
                  {isRoll ? text.roll(die) : text.average(after.maxHitPoints - sheet.maxHitPoints)}
                </strong>
                <span className="muted">
                  {isRoll
                    ? text.rollHint
                    : text.averageHint(sheet.maxHitPoints, after.maxHitPoints)}
                </span>
              </span>
            </label>
          ))}
        </fieldset>
        <NumberField
          label={text.bonus}
          hint={text.bonusHint}
          min={0}
          max={10}
          value={bonus}
          onValue={setBonus}
        />

        {isImproving && (
          <fieldset className="level-choices">
            <legend>{text.increases}</legend>
            <div className="field-pair">
              {increases.map((value, index) => (
                <SelectField<Increase>
                  key={index}
                  label={text.increase(index + 1)}
                  options={[...ABILITIES, FEAT]}
                  nameOf={(option) =>
                    option === FEAT
                      ? text.feat
                      : `${abilityNames[option]} (${sheet.abilities[option]})`
                  }
                  value={value}
                  onValue={(next) =>
                    setIncreases(index === 0 ? [next, increases[1]] : [increases[0], next])
                  }
                />
              ))}
            </div>
            <p className={isTooHigh ? 'form-error' : 'field-hint'}>
              {isTooHigh ? text.tooHigh(NATURAL_SCORE_MAX) : text.increasesHint}
            </p>
          </fieldset>
        )}

        {isExpert && (
          <fieldset className="level-choices">
            <legend>{text.expertise}</legend>
            {SKILLS_BY_NAME.filter((skill) => sheet.skills[skill] === 'proficient').map((skill) => (
              <label key={skill} className="check">
                <input
                  type="checkbox"
                  checked={experts.includes(skill)}
                  disabled={!experts.includes(skill) && experts.length >= 2}
                  onChange={({ target }) =>
                    setExperts(
                      target.checked
                        ? [...experts, skill]
                        : experts.filter((other) => other !== skill),
                    )
                  }
                />
                {skillNames[skill]}
              </label>
            ))}
          </fieldset>
        )}

        {(features.length > 0 || pathSpells.length > 0) && classId && (
          <fieldset className="level-choices">
            <legend>{text.features}</legend>
            <p className="field-hint">
              {text.featuresHint}
              {(features.some(({ ofPath }) => ofPath) || pathSpells.length > 0) &&
                ` ${text.pathHint(PATH_NAMES[classId][language])}`}
            </p>
            {features.map((feature) => (
              <label key={feature.title} className="check level-feature">
                <input
                  type="checkbox"
                  checked={takes(feature)}
                  onChange={({ target }) =>
                    setChosen({ ...chosen, [feature.title]: target.checked })
                  }
                />
                <span>
                  <strong>{feature.title}</strong>
                  {feature.ofPath && (
                    <span className="level-path"> · {PATH_NAMES[classId][language]}</span>
                  )}
                  <span className="muted level-feature-text">{feature.text}</span>
                </span>
              </label>
            ))}
            {pathSpells.length > 0 && (
              <label className="check level-feature">
                <input
                  type="checkbox"
                  checked={takesSpells}
                  onChange={({ target }) => setChosen({ ...chosen, [OTHER]: target.checked })}
                />
                <span>
                  <strong>{text.pathSpells}</strong>
                  <span className="level-path"> · {PATH_NAMES[classId][language]}</span>
                  <span className="muted level-feature-text">
                    {pathSpells.map(spellName).join(', ')}
                  </span>
                </span>
              </label>
            )}
          </fieldset>
        )}

        {(changes.length > 0 || spells) && (
          <section className="level-changes" aria-label={text.automatic}>
            <h3>{text.automatic}</h3>
            <ul>
              {changes.map((change) => (
                <li key={change}>{change}</li>
              ))}
              {changes.length === 0 && <li>{text.nothingElse}</li>}
            </ul>
            {spells && <SpellAdvice gains={spells} />}
          </section>
        )}
        {!isHome && (
          <label className="check">
            <input
              type="checkbox"
              checked={rests}
              onChange={({ target }) => setRests(target.checked)}
            />
            {text.rests}
          </label>
        )}
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <div className="form-actions">
          <button type="button" className="button" onClick={onClose}>
            {copy.common.cancel}
          </button>
          <button type="submit" className="button button-primary" disabled={busy || isTooHigh}>
            {text.confirm(level)}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

function SpellAdvice({ gains }: { readonly gains: NonNullable<ReturnType<typeof spellGains>> }) {
  const { cantrips, learned, prepared } = gains;
  const lines = [
    ...(cantrips > 0 ? [text.cantrips(cantrips)] : []),
    ...(learned > 0 ? [text.learned(learned)] : []),
    ...(prepared !== null ? [text.prepared(prepared)] : []),
  ];
  return lines.length > 0 ? <p className="field-hint">{lines.join(' ')}</p> : null;
}

/** What someone of a class most often improves: what it casts with, or their best score. */
function favorite(classId: ClassId | undefined, abilities: Record<Ability, number>): Ability {
  const casts = classId && CLASSES[classId].casts?.ability;
  const open = ABILITIES.filter((ability) => abilities[ability] + 2 <= NATURAL_SCORE_MAX);
  if (casts && open.includes(casts)) return casts;
  return open.toSorted((a, b) => abilities[b] - abilities[a])[0] ?? 'constitution';
}

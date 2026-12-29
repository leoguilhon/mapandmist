import { CLASS_IDS, type ClassId } from '@app/dnd5e';
import {
  RACE_IDS,
  raceRules,
  spellCounts,
  suggest,
  type Creation,
  type RaceId,
} from '@app/dnd5e/creation';
import { CLASS_WORDS, nameIn, RACE_WORDS } from '@app/dnd5e/creation-text';
import type { CampaignDetail, NewCharacterInput } from '@app/shared';
import { ArrowLeft, ArrowRight, WandSparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useAccount } from '../account/account-context.js';
import { useCompendium } from '../compendium/use-compendium.js';
import { copy } from '../copy.js';
import { language } from '../language.js';
import { Dialog } from '../ui/Dialog.js';
import { useSubmit } from '../ui/use-submit.js';
import {
  goesWith,
  lookOfClass,
  lookOfRace,
  suggestedPortrait,
  withClass,
  withRace,
} from './creation.js';
import { FinishStep, KitStep, MagicStep, ScoresStep, SkillsStep } from './creation-steps.js';
import { urlOf, type PortraitChoice } from './PortraitPicker.js';

const text = copy.creation;

const STEPS = ['race', 'class', 'scores', 'skills', 'magic', 'kit', 'finish'] as const;
type Step = (typeof STEPS)[number];

interface CreationDialogProps {
  /** Null for a character of the person, on no campaign. */
  readonly campaign: CampaignDetail | null;
  readonly onCreate: (
    input: NewCharacterInput,
    portrait: PortraitChoice | undefined,
  ) => Promise<void>;
  /** Goes to the sheet with every field, for what the SRD does not have. */
  readonly onByHand: () => void;
  readonly onClose: () => void;
}

/** Whether there is any magic to choose. */
const hasMagic = (choice: Creation) =>
  spellCounts(choice).cantrips > 0 || raceRules(choice.race).wizardCantrip === true;

/**
 * Makes a first level character one question at a time. Once there is a race and a class,
 * everything else is suggested, so it can be finished at any step.
 */
export function CreationDialog({ campaign, onCreate, onByHand, onClose }: CreationDialogProps) {
  const account = useAccount();
  const compendium = useCompendium();
  const isGameMaster = campaign?.role === 'gm';
  const [step, setStep] = useState<Step>('race');
  const [race, setRace] = useState<RaceId>();
  const [choice, setChoice] = useState<Creation>();
  const [name, setName] = useState('');
  const [ownerId, setOwnerId] = useState(isGameMaster ? null : account.id);
  const [offered, setOffered] = useState(false);
  /** The suggested one follows the race and the class until another is chosen; null for none. */
  const [ownPortrait, setOwnPortrait] = useState<PortraitChoice | null>();
  const { busy, error, submit } = useSubmit();
  const topRef = useRef<HTMLHeadingElement>(null);
  const isFirst = useRef(true);
  useEffect(() => {
    // Each step starts at its top, also for who listens to the page.
    if (!isFirst.current) topRef.current?.focus();
    isFirst.current = false;
  }, [step]);

  const steps = STEPS.filter((one) => one !== 'magic' || !choice || hasMagic(choice));
  const index = steps.indexOf(step);
  const portrait =
    ownPortrait === undefined ? choice && suggestedPortrait(choice) : (ownPortrait ?? undefined);
  const go = (by: 1 | -1) => setStep(steps[index + by] ?? step);
  const isOpen = (one: Step) => one === 'race' || (one === 'class' ? !!race : !!choice);

  function chooseRace(next: RaceId) {
    setRace(next);
    if (choice && next !== choice.race) setChoice(withRace(choice, next));
    setStep('class');
  }
  function chooseClass(next: ClassId) {
    if (!race) return;
    if (choice?.classId !== next) {
      setChoice(choice ? withClass(choice, next) : suggest(race, next));
    }
    setStep('scores');
  }

  return (
    <Dialog title={text.title} onClose={onClose}>
      <form
        className="creation"
        onSubmit={(event) => {
          event.preventDefault();
          if (!choice) return;
          // Enter in a field of the middle only goes on.
          if (step !== 'finish') return go(1);
          void submit(() =>
            onCreate(
              { name, ownerId, creation: choice, ...(isGameMaster && { offered }) },
              portrait,
            ),
          );
        }}
      >
        <nav aria-label={text.stepOf(index + 1, steps.length)}>
          <ol className="creation-path">
            {steps.map((one, place) => (
              <li key={one}>
                <button
                  type="button"
                  aria-current={one === step ? 'step' : undefined}
                  disabled={!isOpen(one)}
                  onClick={() => setStep(one)}
                >
                  <span className="creation-number">{place + 1}</span>
                  <span className="creation-name">{text.steps[one]}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
        <h3 ref={topRef} tabIndex={-1} className="creation-title">
          {step === 'race' ? text.raceTitle : step === 'class' ? text.classTitle : text.steps[step]}
        </h3>

        {step === 'race' && (
          <Cards
            options={RACE_IDS}
            value={race}
            lookOf={lookOfRace}
            wordsOf={(id) => RACE_WORDS[id]}
            onChoose={chooseRace}
          />
        )}
        {step === 'class' && race && (
          <Cards
            options={CLASS_IDS.toSorted(
              (a, b) => Number(goesWith(race, b)) - Number(goesWith(race, a)),
            )}
            value={choice?.classId}
            lookOf={lookOfClass}
            wordsOf={(id) => CLASS_WORDS[id]}
            badgeOf={(id) =>
              goesWith(race, id)
                ? text.goodWith(nameIn(RACE_WORDS[race], language, false).toLowerCase())
                : undefined
            }
            onChoose={chooseClass}
          />
        )}
        {choice && !['race', 'class', 'finish'].includes(step) && (
          <p className="muted">{text.suggestedNote}</p>
        )}
        {step === 'scores' && choice && <ScoresStep choice={choice} onChange={setChoice} />}
        {step === 'skills' && choice && <SkillsStep choice={choice} onChange={setChoice} />}
        {step === 'magic' && choice && (
          <MagicStep choice={choice} compendium={compendium} onChange={setChoice} />
        )}
        {step === 'kit' && choice && (
          <KitStep choice={choice} compendium={compendium} onChange={setChoice} />
        )}
        {step === 'finish' && choice && (
          <FinishStep
            {...{ choice, compendium, name, portrait, busy }}
            onChange={setChoice}
            onName={setName}
            onPortrait={(next) => setOwnPortrait(next ?? null)}
          >
            {campaign && isGameMaster && (
              <>
                <label className="field">
                  {copy.sheetForm.owner}
                  <select
                    value={ownerId ?? ''}
                    onChange={({ target }) => setOwnerId(target.value || null)}
                  >
                    <option value="">{copy.sheetForm.nobody}</option>
                    <option value={account.id}>{copy.sheetForm.yourself}</option>
                    {campaign.members
                      .filter(({ userId }) => userId !== account.id)
                      .map(({ userId, displayName }) => (
                        <option key={userId} value={userId}>
                          {displayName}
                        </option>
                      ))}
                  </select>
                </label>
                <label className="check">
                  <input
                    type="checkbox"
                    checked={offered}
                    onChange={({ target }) => setOffered(target.checked)}
                  />
                  {copy.sheetForm.offered}
                </label>
              </>
            )}
          </FinishStep>
        )}

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <div className="creation-actions">
          {step === 'race' ? (
            <>
              <button type="button" className="button" onClick={onByHand}>
                {text.byHand}
              </button>
              <span className="muted">{text.byHandHint}</span>
            </>
          ) : (
            <button type="button" className="button" onClick={() => go(-1)}>
              <ArrowLeft aria-hidden />
              {text.back}
            </button>
          )}
          {choice && step !== 'finish' && step !== 'race' && step !== 'class' && (
            <button
              type="button"
              className="button creation-skip"
              onClick={() => setStep('finish')}
            >
              <WandSparkles aria-hidden />
              {text.skip}
            </button>
          )}
          {isOpen(steps[index + 1] ?? step) && step !== 'finish' && (
            <button type="button" className="button button-primary" onClick={() => go(1)}>
              {text.next}
              <ArrowRight aria-hidden />
            </button>
          )}
          {step === 'finish' && (
            <button type="submit" className="button button-primary" disabled={busy}>
              {text.create}
            </button>
          )}
        </div>
      </form>
    </Dialog>
  );
}

interface CardsProps<Id extends string> {
  readonly options: readonly Id[];
  readonly value: Id | undefined;
  readonly lookOf: (id: Id) => string;
  readonly wordsOf: (id: Id) => (typeof RACE_WORDS)[RaceId] | (typeof CLASS_WORDS)[ClassId];
  readonly badgeOf?: (id: Id) => string | undefined;
  readonly onChoose: (id: Id) => void;
}

/** One click chooses and goes on. */
function Cards<Id extends string>({
  options,
  value,
  lookOf,
  wordsOf,
  badgeOf,
  onChoose,
}: CardsProps<Id>) {
  return (
    <ul className="creation-cards">
      {options.map((id) => {
        const words = wordsOf(id);
        const badge = badgeOf?.(id);
        return (
          <li key={id}>
            <button type="button" aria-pressed={id === value} onClick={() => onChoose(id)}>
              <img src={urlOf(lookOf(id))} alt="" />
              <span className="creation-card-text">
                <strong>{nameIn(words, language, false)}</strong>
                <span className="muted">{words.hint[language]}</span>
                {badge && <span className="creation-badge">{badge}</span>}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

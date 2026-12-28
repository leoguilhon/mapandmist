import { formatFormula, parseFormula, type Formula } from '@app/dice';
import {
  ABILITIES,
  abilityModifier,
  attackRoll,
  doubleDice,
  ENTRY_SECTIONS,
  findRolls,
  type Entry,
  type StatBlock,
} from '@app/dnd5e';
import { useState } from 'react';
import { SKILLS_BY_NAME } from '../characters/describe.js';
import { signed } from '../characters/format.js';
import { checkTitle, copy } from '../copy.js';
import { Fact } from '../ui/Fact.js';
import { describeChallenge } from './describe.js';
import { castsSpells, findSpellNames } from './spell-names.js';

const text = copy.statBlock;
const { abilities: abilityNames, skills: skillNames } = copy.rules;
const TEXTS = [
  'vulnerabilities',
  'resistances',
  'immunities',
  'conditionImmunities',
  'senses',
  'languages',
] as const;

interface StatBlockViewProps {
  readonly statBlock: StatBlock;
  /** False when it could not be sent. */
  readonly onRoll: (roll: { readonly formula: Formula; readonly label: string }) => boolean;
  readonly connected: boolean;
  /** For the names of the spells it casts. */
  readonly openerOf: (name: string) => (() => void) | undefined;
}

/** A creature as its game master reads it: every number that can be rolled is a button. */
export function StatBlockView({ statBlock, onRoll, connected, openerOf }: StatBlockViewProps) {
  /** Doubles the dice of the next damage only. */
  const [critical, setCritical] = useState(false);
  const roll = (formula: Formula, label: string) => ({
    type: 'button' as const,
    disabled: !connected,
    onClick: () => void onRoll({ formula, label }),
  });
  function rollDamage(formula: Formula, name: string) {
    const label = critical ? text.criticalDamageOf(name) : text.damageOf(name);
    if (onRoll({ formula: critical ? doubleDice(formula) : formula, label })) setCritical(false);
  }

  const hitDice = parseFormula(statBlock.hitDice);
  const skills = SKILLS_BY_NAME.filter((skill) => statBlock.skills[skill] !== undefined);
  return (
    <>
      <dl className="stat-facts">
        <Fact label={copy.sheet.armorClass}>
          {statBlock.armorClass}
          {statBlock.armorNote && ` (${statBlock.armorNote})`}
        </Fact>
        <Fact label={copy.sheet.hitPoints}>
          {statBlock.hitPoints}
          {hitDice && (
            <>
              {' '}
              (
              <button {...roll(hitDice, copy.sheet.hitPoints)} className="text-roll">
                {statBlock.hitDice}
              </button>
              )
            </>
          )}
        </Fact>
        {statBlock.speed && <Fact label={copy.sheet.speed}>{statBlock.speed}</Fact>}
      </dl>

      <ul className="abilities">
        {ABILITIES.map((ability) => {
          const modifier = abilityModifier(statBlock, ability);
          const trained = statBlock.saves[ability];
          const save = trained ?? modifier;
          return (
            <li key={ability}>
              <button
                {...roll(attackRoll(modifier), checkTitle({ kind: 'ability', ability }, ''))}
                className="ability"
              >
                <span>{abilityNames[ability]}</span>
                <strong>{signed(modifier)}</strong>
                <span className="muted">{statBlock.abilities[ability]}</span>
              </button>
              <button
                {...roll(attackRoll(save), checkTitle({ kind: 'save', ability }, ''))}
                className={trained === undefined ? 'save' : 'save trained'}
                aria-label={`${copy.sheet.save}: ${abilityNames[ability]} ${signed(save)}`}
              >
                <span>{copy.sheet.save}</span>
                <strong>{signed(save)}</strong>
              </button>
            </li>
          );
        })}
      </ul>

      {skills.length > 0 && (
        <ul className="skills" aria-label={copy.sheet.skills}>
          {skills.map((skill) => {
            const bonus = statBlock.skills[skill] ?? 0;
            return (
              <li key={skill}>
                <button
                  {...roll(attackRoll(bonus), skillNames[skill])}
                  className="roll-row trained"
                >
                  <span>{skillNames[skill]}</span>
                  <strong>{signed(bonus)}</strong>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <dl className="stat-facts">
        {TEXTS.filter((name) => statBlock[name]).map((name) => (
          <Fact key={name} label={text.facts[name]}>
            {statBlock[name]}
          </Fact>
        ))}
        <Fact label={text.challenge}>{describeChallenge(statBlock)}</Fact>
      </dl>

      {ENTRY_SECTIONS.map((section) => {
        const intro = section === 'legendary' ? statBlock.legendaryIntro : '';
        const entries = statBlock[section];
        if (entries.length === 0 && !intro) return null;
        return (
          <section key={section} className="stat-entries" aria-label={text.sections[section]}>
            <h4>{text.sections[section]}</h4>
            {section === 'actions' && (
              <label className="check">
                <input
                  type="checkbox"
                  checked={critical}
                  onChange={(event) => setCritical(event.target.checked)}
                />
                {text.critical}
              </label>
            )}
            {intro && <p>{intro}</p>}
            {entries.map((entry, index) => (
              <EntryView
                key={index}
                entry={entry}
                critical={critical}
                roll={roll}
                onDamage={rollDamage}
                openerOf={openerOf}
              />
            ))}
          </section>
        );
      })}
    </>
  );
}

interface EntryViewProps {
  readonly entry: Entry;
  readonly critical: boolean;
  readonly roll: (
    formula: Formula,
    label: string,
  ) => { type: 'button'; disabled: boolean; onClick: () => void };
  readonly onDamage: (formula: Formula, name: string) => void;
  readonly openerOf: StatBlockViewProps['openerOf'];
}

function EntryView({ entry, critical, roll, onDamage, openerOf }: EntryViewProps) {
  // "Sopro de Fogo (Recarga 5–6)" rolls as "Sopro de Fogo".
  const name = entry.name.replace(/\s*\([^)]*\)\s*$/, '') || entry.name;
  const paragraphs = entry.text.split('\n');
  return (
    <div className="stat-entry">
      {paragraphs.map((paragraph, index) => (
        <p key={index}>
          {index === 0 && <strong>{entry.name}. </strong>}
          {findRolls(paragraph).map(({ text: written, roll: found }, place) => {
            if (!found) {
              if (!castsSpells(entry)) return written;
              return findSpellNames(written).map(({ text: piece, spell }, index) => {
                const open = spell === undefined ? undefined : openerOf(spell);
                if (!open) return piece;
                return (
                  <button key={index} type="button" className="text-link" onClick={open}>
                    {piece}
                  </button>
                );
              });
            }
            const { kind, formula } = found;
            const label = kind === 'attack' ? text.attackOf(name) : name;
            const button = roll(formula, label);
            return (
              <button
                key={place}
                {...button}
                {...(kind === 'damage' && { onClick: () => onDamage(formula, name) })}
                className={kind === 'damage' && critical ? 'text-roll critical' : 'text-roll'}
                title={text.roll(formatFormula(formula))}
              >
                {written}
              </button>
            );
          })}
        </p>
      ))}
    </div>
  );
}

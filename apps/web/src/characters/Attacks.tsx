import { formatFormula } from '@app/dice';
import {
  attackModifier,
  attacksOf,
  damageFormula,
  type AttackOption,
  type Check,
  type Kit,
  type Sheet,
} from '@app/dnd5e';
import { useState } from 'react';
import { describeProperties } from '../compendium/describe.js';
import { copy } from '../copy.js';
import { signed } from './format.js';

const text = copy.sheet;

interface AttacksProps {
  readonly sheet: Sheet;
  readonly kit: Kit;
  readonly connected: boolean;
  /** False when it could not be sent. */
  readonly onCheck: (check: Check) => boolean;
}

/** The equipped weapons and the attacks written in the sheet, ready to roll. */
export function Attacks({ sheet, kit, connected, onCheck }: AttacksProps) {
  const attacks = attacksOf(sheet, kit.items);
  return (
    <section aria-label={text.attacks}>
      <h4>{text.attacks}</h4>
      {attacks.length === 0 && <p className="muted">{text.noAttacks}</p>}
      <ul className="attacks">
        {attacks.map((attack) => (
          <AttackRow
            key={attack.id}
            sheet={sheet}
            attack={attack}
            connected={connected}
            onCheck={onCheck}
          />
        ))}
      </ul>
    </section>
  );
}

function AttackRow({
  sheet,
  attack,
  connected,
  onCheck,
}: Omit<AttacksProps, 'kit'> & { readonly attack: AttackOption }) {
  /** Doubles the dice of the next damage only. */
  const [critical, setCritical] = useState(false);
  const { id: attackId, name, weapon, versatile } = attack;
  const modifier = signed(attackModifier(sheet, attack));
  const details = weapon && [weapon.range, describeProperties({ ...weapon, versatile: '' })];

  const damageButton = (label: string, both: boolean) => {
    const formula = damageFormula(sheet, attack, { critical, versatile: both });
    if (!formula) return null;
    const written = `${label} ${formatFormula(formula)}`;
    return (
      <button
        type="button"
        className={critical ? 'critical' : undefined}
        disabled={!connected}
        aria-label={`${name}: ${written}`}
        onClick={() => {
          if (onCheck({ kind: 'damage', attackId, critical, versatile: both })) setCritical(false);
        }}
      >
        {written}
      </button>
    );
  };
  return (
    <li>
      <strong>{name}</strong>
      {details?.some(Boolean) && (
        <span className="muted attack-details">{details.filter(Boolean).join(' · ')}</span>
      )}
      <button
        type="button"
        disabled={!connected}
        aria-label={`${name}: ${text.attack} ${modifier}`}
        onClick={() => void onCheck({ kind: 'attack', attackId })}
      >
        {text.attack} {modifier}
      </button>
      {damageButton(text.damage, false)}
      {versatile && damageButton(text.twoHands, true)}
      {attack.damage && (
        <button
          type="button"
          aria-pressed={critical}
          aria-label={`${name}: ${text.critical}`}
          title={text.criticalHint}
          onClick={() => setCritical(!critical)}
        >
          {text.critical}
        </button>
      )}
    </li>
  );
}

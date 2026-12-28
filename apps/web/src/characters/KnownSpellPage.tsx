import { formatFormula } from '@app/dice';
import {
  castingNumbers,
  doubleDice,
  slotsLeft,
  SPELL_LEVEL_MAX,
  spellRollFormula,
  type CharacterState,
  type Check,
  type KitSpell,
  type Sheet,
} from '@app/dnd5e';
import { Pencil, Sparkles, Trash2 } from 'lucide-react';
import { useId, useState } from 'react';
import { describeSpell } from '../compendium/describe.js';
import { PageHeader } from '../compendium/PageHeader.js';
import { SpellView } from '../compendium/SpellView.js';
import { copy } from '../copy.js';
import { Emblem } from '../symbols/Emblem.js';
import type { TextActions } from '../text/RichText.js';
import { CheckField } from '../ui/fields.js';
import { signed } from './format.js';

const text = copy.spellbook;

interface KnownSpellPageProps extends TextActions {
  readonly sheet: Sheet;
  readonly state: CharacterState;
  readonly known: KitSpell;
  /** False when it could not be sent, like the next one. */
  readonly onCheck: (check: Check) => boolean;
  /** Tells the table and spends the slot; null spends none. */
  readonly onCast: (slot: number | null) => boolean;
  readonly onPrepare: (prepared: boolean) => void;
  readonly onEdit: () => void;
  readonly onRemove: () => void;
  readonly onBack: () => void;
}

/** One spell of a character: cast it with a slot, then roll what it does at that level. */
export function KnownSpellPage({
  sheet,
  state,
  known: { id: spellId, spell, prepared },
  onCheck,
  onCast,
  onPrepare,
  onEdit,
  onRemove,
  onBack,
  ...actions
}: KnownSpellPageProps) {
  const slotId = useId();
  const [critical, setCritical] = useState(false);
  const isCantrip = spell.level === 0;
  const slots = isCantrip
    ? []
    : Array.from({ length: SPELL_LEVEL_MAX - spell.level + 1 }, (_, index) => spell.level + index)
        .map((level) => ({
          level,
          left: slotsLeft(sheet, state, level),
          most: sheet.spellcasting.slots[level - 1] ?? 0,
        }))
        .filter(({ most }) => most > 0);
  /** Undefined until someone chooses: the lowest slot that is left. */
  const [chosen, setChosen] = useState<number | null>();
  const slot = chosen === undefined ? (slots.find(({ left }) => left > 0)?.level ?? null) : chosen;
  const level = slot ?? spell.level;
  const isSpent = slot !== null && slotsLeft(sheet, state, slot) === 0;
  const numbers = castingNumbers(sheet);
  return (
    <>
      <PageHeader
        emblem={<Emblem kind="spell" symbol={spell.school} />}
        title={spell.name}
        kind={describeSpell(spell)}
        backLabel={copy.inventory.back}
        onBack={onBack}
      />
      <div className="cast">
        {!isCantrip && (
          <>
            <label htmlFor={slotId} className="visually-hidden">
              {text.castWith}
            </label>
            <select
              id={slotId}
              value={slot ?? ''}
              onChange={({ target }) =>
                setChosen(target.value === '' ? null : Number(target.value))
              }
            >
              {slots.map((one) => (
                <option key={one.level} value={one.level} disabled={one.left === 0}>
                  {text.slotOf(one.level, one.left, one.most)}
                </option>
              ))}
              <option value="">{spell.ritual ? text.ritual : text.noSlot}</option>
            </select>
          </>
        )}
        <button
          type="button"
          className="button button-primary"
          disabled={!actions.connected || isSpent}
          onClick={() => {
            // The rolls that follow are for this level, even if its slots are over.
            if (onCast(slot)) setChosen(slot);
          }}
        >
          <Sparkles aria-hidden />
          {text.cast}
        </button>
      </div>
      {(spell.attack || spell.rolls.length > 0 || spell.save) && (
        <div className="attacks">
          <div className="spell-rolls">
            {spell.attack && numbers && (
              <button
                type="button"
                disabled={!actions.connected}
                onClick={() => void onCheck({ kind: 'spell-attack', spellId })}
              >
                {copy.sheet.attack} {signed(numbers.attack)}
              </button>
            )}
            {spell.rolls.map((roll, index) => {
              const formula = spellRollFormula(sheet, spell, roll, level);
              if (!formula) return null;
              // Only an attack can be a critical hit.
              const doubles = critical && roll.kind === 'damage';
              return (
                <button
                  key={index}
                  type="button"
                  className={doubles ? 'critical' : undefined}
                  disabled={!actions.connected}
                  onClick={() => {
                    const check = { spellId, index, level, critical: doubles };
                    if (onCheck({ kind: 'spell-roll', ...check })) setCritical(false);
                  }}
                >
                  {copy.spells.rolls[roll.kind]}{' '}
                  {formatFormula(doubles ? doubleDice(formula) : formula)}
                  {roll.type && ` ${roll.type}`}
                </button>
              );
            })}
            {spell.attack && spell.rolls.some(({ kind }) => kind === 'damage') && (
              <button
                type="button"
                aria-pressed={critical}
                title={copy.sheet.criticalHint}
                onClick={() => setCritical(!critical)}
              >
                {copy.sheet.critical}
              </button>
            )}
            {spell.save && numbers && (
              <span className="spell-save">
                {copy.chat.resist(copy.rules.abilities[spell.save], numbers.saveDc)}
              </span>
            )}
          </div>
        </div>
      )}
      {!isCantrip && <CheckField label={text.prepared} checked={prepared} onChecked={onPrepare} />}
      <SpellView spell={spell} {...actions} />
      <div className="sheet-actions">
        <button type="button" className="button" onClick={onEdit}>
          <Pencil aria-hidden />
          {text.edit}
        </button>
        <button type="button" className="button button-danger" onClick={onRemove}>
          <Trash2 aria-hidden />
          {text.remove}
        </button>
      </div>
    </>
  );
}

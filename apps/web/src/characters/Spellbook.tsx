import {
  castingNumbers,
  slotsLeft,
  type CharacterState,
  type Kit,
  type KitSpell,
  type Sheet,
} from '@app/dnd5e';
import { BookmarkCheck, Bookmark, Search } from 'lucide-react';
import { SPELL_LEVELS } from '../compendium/describe.js';
import { copy } from '../copy.js';
import { byName } from '../language.js';
import { Emblem } from '../symbols/Emblem.js';
import { focusOnce } from '../ui/focus-once.js';
import { ToolButton } from '../ui/ToolButton.js';
import { signed } from './format.js';

const text = copy.spellbook;
const { spells: spellText } = copy;

interface SpellbookProps {
  readonly sheet: Sheet;
  readonly state: CharacterState;
  readonly kit: Kit;
  /** The spell that was open before the sheet, to go on from there. */
  readonly lastId: string | undefined;
  readonly onOpen: (id: string) => void;
  readonly onPrepare: (id: string, prepared: boolean) => void;
  /** Null where nothing is cast. */
  readonly onSlots: ((level: number, used: number) => void) | null;
  readonly onFind: () => void;
  readonly onWrite: () => void;
}

/** The spells of a character by level, with the slots to cast them. */
export function Spellbook({
  sheet,
  state,
  kit,
  lastId,
  onOpen,
  onPrepare,
  onSlots,
  onFind,
  onWrite,
}: SpellbookProps) {
  const numbers = castingNumbers(sheet);
  const spells = kit.spells.toSorted((a, b) => byName(a.spell, b.spell));
  const slots = sheet.spellcasting.slots.flatMap((most, index) =>
    most > 0 ? [{ level: index + 1, most }] : [],
  );
  return (
    <section aria-label={text.title}>
      <h4>{text.title}</h4>
      {numbers ? (
        <dl className="sheet-facts">
          <div>
            <dt>{text.saveDc}</dt>
            <dd>{numbers.saveDc}</dd>
          </div>
          <div>
            <dt>{text.attack}</dt>
            <dd>{signed(numbers.attack)}</dd>
          </div>
        </dl>
      ) : (
        kit.spells.length > 0 && <p className="muted">{text.noAbility}</p>
      )}
      {slots.length > 0 && (
        <ul className="slots" aria-label={text.slots}>
          {slots.map(({ level, most }) => (
            <SlotRow
              key={level}
              level={level}
              most={most}
              left={slotsLeft(sheet, state, level)}
              onUsed={onSlots && ((used) => onSlots(level, used))}
            />
          ))}
        </ul>
      )}
      {kit.spells.length === 0 && <p className="muted">{text.empty}</p>}
      {SPELL_LEVELS.map((level) => {
        const inside = spells.filter(({ spell }) => spell.level === level);
        if (inside.length === 0) return null;
        return (
          <div key={level}>
            <h5>{level === 0 ? spellText.cantrips : spellText.level(level)}</h5>
            <ul className="token-list">
              {inside.map((known) => (
                <SpellRow
                  key={known.id}
                  known={known}
                  wasOpen={known.id === lastId}
                  onOpen={onOpen}
                  onPrepare={onPrepare}
                />
              ))}
            </ul>
          </div>
        );
      })}
      <div className="sheet-actions">
        <button type="button" className="button" onClick={onFind}>
          <Search aria-hidden />
          {text.find}
        </button>
        <button type="button" className="button button-quiet" onClick={onWrite}>
          {text.write}
        </button>
      </div>
    </section>
  );
}

interface SlotRowProps {
  readonly level: number;
  readonly most: number;
  readonly left: number;
  readonly onUsed: ((used: number) => void) | null;
}

/** The slots of a level as dots: a full one spends a slot, an empty one gives it back. */
function SlotRow({ level, most, left, onUsed }: SlotRowProps) {
  return (
    <li>
      <span aria-hidden>{spellText.level(level)}</span>
      <span className="visually-hidden">{text.slotsLeft(level, left, most)}</span>
      {Array.from({ length: most }, (_, index) => {
        const isLeft = index < left;
        const label = isLeft ? text.spend(level) : text.recover(level);
        return (
          <button
            key={index}
            type="button"
            className={isLeft ? 'slot slot-left' : 'slot'}
            aria-label={label}
            title={label}
            disabled={!onUsed}
            onClick={() => onUsed?.(most - left + (isLeft ? 1 : -1))}
          />
        );
      })}
    </li>
  );
}

interface SpellRowProps {
  readonly known: KitSpell;
  readonly wasOpen: boolean;
  readonly onOpen: (id: string) => void;
  readonly onPrepare: (id: string, prepared: boolean) => void;
}

function SpellRow({ known: { id, spell, prepared }, wasOpen, onOpen, onPrepare }: SpellRowProps) {
  const { name, level, castingTime, concentration, ritual } = spell;
  const isReady = prepared || level === 0;
  const details = [
    castingTime,
    concentration && spellText.concentration,
    ritual && spellText.ritual,
  ];
  return (
    <li className={isReady ? 'creature-row' : 'creature-row spell-unprepared'}>
      <button
        ref={wasOpen ? focusOnce : undefined}
        type="button"
        className="token-row"
        onClick={() => onOpen(id)}
      >
        <Emblem kind="spell" symbol={spell.school} />
        <span className="character-row">
          <strong>{name}</strong>
          <span className="muted">{details.filter(Boolean).join(' · ')}</span>
        </span>
      </button>
      {level > 0 && (
        <ToolButton
          icon={prepared ? BookmarkCheck : Bookmark}
          label={prepared ? text.forget(name) : text.prepare(name)}
          pressed={prepared}
          onClick={() => onPrepare(id, !prepared)}
        />
      )}
    </li>
  );
}

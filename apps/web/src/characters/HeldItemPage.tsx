import {
  CARD_NOTE_MAX,
  QUANTITY_MAX,
  wearPlaceOf,
  type CharacterChange,
  type KitItem,
  type Sheet,
} from '@app/dnd5e';
import { symbolOfItem } from '@app/shared';
import { ArrowDownToLine, Minus, Pencil, Plus, Trash2 } from 'lucide-react';
import { describeItem } from '../compendium/describe.js';
import { ItemView } from '../compendium/ItemView.js';
import { PageHeader } from '../compendium/PageHeader.js';
import { copy } from '../copy.js';
import { Emblem } from '../symbols/Emblem.js';
import { PictureSlot } from '../symbols/PictureSlot.js';
import type { TextActions } from '../text/RichText.js';
import { Field } from '../ui/Field.js';
import { CheckField } from '../ui/fields.js';
import { ToolButton } from '../ui/ToolButton.js';

const text = copy.inventory;

type ItemChanges = Extract<CharacterChange, { kind: 'change-item' }>['to'];

interface HeldItemPageProps extends TextActions {
  readonly sheet: Sheet;
  readonly held: KitItem;
  readonly imageId: string | undefined;
  readonly onChange: (changes: ItemChanges) => void;
  /** Puts it on the map; undefined while the character is not there. */
  readonly onDrop: (() => void) | undefined;
  readonly onEdit: () => void;
  readonly onRemove: () => void;
  readonly onBack: () => void;
}

/** One thing a character has: how it is used, and what it is. */
export function HeldItemPage({
  sheet,
  held: { item, quantity, equipped, attuned, proficient, note },
  imageId,
  onChange,
  onDrop,
  onEdit,
  onRemove,
  onBack,
  ...actions
}: HeldItemPageProps) {
  const { weapon, armor } = item;
  const isTooHeavy = armor !== null && armor.strength > sheet.abilities.strength;
  const setQuantity = (next: number) => {
    if (Number.isInteger(next) && next >= 0 && next <= QUANTITY_MAX && next !== quantity) {
      onChange({ quantity: next });
    }
  };
  return (
    <>
      <PageHeader
        emblem={<Emblem kind="item" symbol={symbolOfItem(item)} imageId={imageId} />}
        title={item.name}
        kind={describeItem(item)}
        backLabel={text.back}
        onBack={onBack}
      />
      <div className="held">
        <div className="stepper">
          <ToolButton
            icon={Minus}
            label={text.less}
            disabled={quantity === 0}
            onClick={() => setQuantity(quantity - 1)}
          />
          <input
            // Typed again whenever it changes somewhere else.
            key={quantity}
            inputMode="numeric"
            autoComplete="off"
            maxLength={4}
            aria-label={text.quantity}
            defaultValue={quantity}
            onBlur={(event) => {
              const written = event.target.value.trim();
              if (/^\d+$/.test(written)) setQuantity(Number(written));
              else event.target.value = String(quantity);
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') event.currentTarget.blur();
            }}
          />
          <ToolButton
            icon={Plus}
            label={text.more}
            disabled={quantity === QUANTITY_MAX}
            onClick={() => setQuantity(quantity + 1)}
          />
        </div>
        {(equipped || wearPlaceOf(item)) && (
          <CheckField
            label={text.equipped}
            checked={equipped}
            onChecked={(next) => onChange({ equipped: next })}
          />
        )}
        {(attuned || item.attunement !== null) && (
          <CheckField
            label={text.attuned}
            checked={attuned}
            onChecked={(next) => onChange({ attuned: next })}
          />
        )}
        {weapon && (
          <CheckField
            label={text.proficient}
            checked={proficient}
            onChecked={(next) => onChange({ proficient: next })}
          />
        )}
      </div>
      {item.attunement !== null && !attuned && <p className="muted">{text.unattuned}</p>}
      {isTooHeavy && <p className="warning">{text.needsStrength(armor.strength)}</p>}
      <Field label={text.note} hint={text.noteHint}>
        {(control) => (
          <input
            {...control}
            key={note}
            autoComplete="off"
            maxLength={CARD_NOTE_MAX}
            defaultValue={note}
            onBlur={(event) => {
              const written = event.target.value.trim();
              if (written !== note) onChange({ note: written });
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') event.currentTarget.blur();
            }}
          />
        )}
      </Field>
      <PictureSlot name={item.name} imageId={imageId} />
      <ItemView item={item} {...actions} />
      <div className="sheet-actions">
        {onDrop && quantity > 0 && (
          <button type="button" className="button" onClick={onDrop}>
            <ArrowDownToLine aria-hidden />
            {text.drop}
          </button>
        )}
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

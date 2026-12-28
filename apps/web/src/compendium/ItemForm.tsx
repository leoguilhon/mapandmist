import {
  ARMOR_CLASS_MAX,
  ARMOR_KINDS,
  ATTACK_BONUS_MAX,
  CARD_NOTE_MAX,
  CARD_TEXT_MAX,
  COST_MAX,
  ITEM_CATEGORIES,
  ITEM_NAME_MAX,
  newArmor,
  newWeapon,
  RARITIES,
  SCORE_MAX,
  SHORT_TEXT_MAX,
  WEAPON_PROPERTIES,
  WEIGHT_MAX,
  type Armor,
  type Item,
  type ItemCategory,
  type Weapon,
} from '@app/dnd5e';
import { FORMULA_MAX } from '@app/dice';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';
import { units } from '../characters/format.js';
import { copy } from '../copy.js';
import { Dialog } from '../ui/Dialog.js';
import { DiceField } from '../ui/DiceField.js';
import { Field } from '../ui/Field.js';
import { CheckField, NumberField, TextField } from '../ui/fields.js';
import { SelectField } from '../ui/SelectField.js';
import { useSubmit } from '../ui/use-submit.js';

const text = copy.itemForm;
const { weight } = units;
const { items: itemText } = copy;
const COPPER_IN_GOLD = 100;

interface ItemFormProps {
  readonly isNew: boolean;
  /** What to edit, or what a new one starts as. */
  readonly start: Item;
  readonly onSave: (item: Item) => Promise<void>;
  readonly onRemove?: () => void;
  readonly onClose: () => void;
}

/** An item written by hand, or a changed copy of another one. */
export function ItemForm({ isNew, start, onSave, onRemove, onClose }: ItemFormProps) {
  const [item, setItem] = useState(start);
  const { busy, error, submit } = useSubmit();
  const { weapon, armor } = item;
  const change = (changes: Partial<Item>) => setItem({ ...item, ...changes });
  const setWeapon = (changes: Partial<Weapon>) =>
    weapon && change({ weapon: { ...weapon, ...changes } });
  const setArmor = (changes: Partial<Armor>) =>
    armor && change({ armor: { ...armor, ...changes } });

  /** Weapons and armor come with the fields that make them work. */
  function setCategory(category: ItemCategory) {
    change({
      category,
      ...(category === 'weapon' && !weapon && { weapon: newWeapon() }),
      ...(category === 'armor' && !armor && { armor: newArmor() }),
    });
  }

  /** Nobody chose a category yet, so this one says it better. */
  const named = (category: ItemCategory) => item.category === 'gear' && { category };

  return (
    <Dialog title={isNew ? text.createTitle : text.editTitle} onClose={onClose}>
      <form
        className="form character-form"
        onSubmit={(event) => {
          event.preventDefault();
          void submit(() => onSave(item));
        }}
      >
        <TextField
          label={text.name}
          data-autofocus
          required
          pattern=".*\S.*"
          maxLength={ITEM_NAME_MAX}
          placeholder={text.namePlaceholder}
          value={item.name}
          onChange={(event) => change({ name: event.target.value })}
        />
        <div className="field-pair">
          <SelectField
            label={text.category}
            options={ITEM_CATEGORIES}
            nameOf={(category) => itemText.categories[category]}
            value={item.category}
            onValue={setCategory}
          />
          <SelectField
            label={text.rarity}
            options={['none', ...RARITIES]}
            nameOf={(rarity) => (rarity === 'none' ? text.notMagic : itemText.rarities[rarity])}
            value={item.rarity ?? 'none'}
            onValue={(rarity) => change({ rarity: rarity === 'none' ? null : rarity })}
          />
          <NumberField
            label={text.cost}
            min={0}
            max={COST_MAX / COPPER_IN_GOLD}
            step={1 / COPPER_IN_GOLD}
            value={item.cost / COPPER_IN_GOLD}
            onValue={(gold) => change({ cost: Math.round(gold * COPPER_IN_GOLD) })}
          />
          <NumberField
            label={text.weight}
            min={0}
            max={weight.of(WEIGHT_MAX)}
            step="any"
            value={weight.of(item.weight)}
            onValue={(typed) => change({ weight: weight.toKilograms(typed) })}
          />
        </div>
        <CheckField
          label={text.needsAttunement}
          checked={item.attunement !== null}
          onChecked={(needs) => change({ attunement: needs ? '' : null })}
        />
        {item.attunement !== null && (
          <TextField
            label={text.attunement}
            maxLength={CARD_NOTE_MAX}
            placeholder={text.attunementPlaceholder}
            value={item.attunement}
            onChange={(event) => change({ attunement: event.target.value })}
          />
        )}

        <CheckField
          label={text.isWeapon}
          checked={weapon !== null}
          onChecked={(is) =>
            change({ weapon: is ? newWeapon() : null, ...(is && named('weapon')) })
          }
        />
        {weapon && (
          <div className="attack-fields">
            <div className="field-pair">
              <SelectField
                label={text.training}
                options={['simple', 'martial']}
                nameOf={(training) => itemText.weapons[training]}
                value={weapon.training}
                onValue={(training) => setWeapon({ training })}
              />
              <DiceField
                label={text.damage}
                maxLength={FORMULA_MAX}
                placeholder="1d8"
                value={weapon.damage}
                onValue={(damage) => setWeapon({ damage })}
              />
              <TextField
                label={text.damageType}
                maxLength={SHORT_TEXT_MAX}
                placeholder={copy.sheetForm.damageTypePlaceholder}
                value={weapon.damageType}
                onChange={(event) => setWeapon({ damageType: event.target.value })}
              />
              <DiceField
                label={text.versatile}
                maxLength={FORMULA_MAX}
                placeholder="1d10"
                value={weapon.versatile}
                onValue={(versatile) => setWeapon({ versatile })}
              />
              <TextField
                label={text.range}
                maxLength={SHORT_TEXT_MAX}
                placeholder={text.rangePlaceholder}
                value={weapon.range}
                onChange={(event) => setWeapon({ range: event.target.value })}
              />
              <NumberField
                label={text.weaponBonus}
                min={-ATTACK_BONUS_MAX}
                max={ATTACK_BONUS_MAX}
                value={weapon.bonus}
                onValue={(bonus) => setWeapon({ bonus })}
              />
            </div>
            <CheckField
              label={text.ranged}
              checked={weapon.ranged}
              onChecked={(ranged) => setWeapon({ ranged })}
            />
            <fieldset>
              <legend>{text.properties}</legend>
              <div className="check-fields check-fields-short">
                {WEAPON_PROPERTIES.map((property) => (
                  <CheckField
                    key={property}
                    label={itemText.properties[property]}
                    checked={weapon.properties.includes(property)}
                    onChecked={(has) =>
                      setWeapon({
                        properties: WEAPON_PROPERTIES.filter((one) =>
                          one === property ? has : weapon.properties.includes(one),
                        ),
                      })
                    }
                  />
                ))}
              </div>
            </fieldset>
          </div>
        )}

        <CheckField
          label={text.isArmor}
          checked={armor !== null}
          onChecked={(is) => change({ armor: is ? newArmor() : null, ...(is && named('armor')) })}
        />
        {armor && (
          <div className="attack-fields">
            <div className="field-pair">
              <SelectField
                label={text.armorKind}
                options={ARMOR_KINDS}
                nameOf={(kind) => itemText.armors[kind]}
                value={armor.kind}
                onValue={(kind) => setArmor({ kind })}
              />
              {armor.kind !== 'shield' && armor.kind !== 'other' && (
                <NumberField
                  label={text.base}
                  min={0}
                  max={ARMOR_CLASS_MAX}
                  value={armor.base}
                  onValue={(base) => setArmor({ base })}
                />
              )}
              <NumberField
                label={text.armorBonus}
                min={-ATTACK_BONUS_MAX}
                max={ATTACK_BONUS_MAX}
                value={armor.bonus}
                onValue={(bonus) => setArmor({ bonus })}
              />
              <NumberField
                label={text.strength}
                min={0}
                max={SCORE_MAX}
                value={armor.strength}
                onValue={(strength) => setArmor({ strength })}
              />
            </div>
            <CheckField
              label={text.noisy}
              checked={armor.noisy}
              onChecked={(noisy) => setArmor({ noisy })}
            />
          </div>
        )}

        <Field label={text.text} hint={text.textHint}>
          {(control) => (
            <textarea
              {...control}
              rows={6}
              maxLength={CARD_TEXT_MAX}
              value={item.text}
              onChange={(event) => change({ text: event.target.value })}
            />
          )}
        </Field>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <div className="form-actions">
          {onRemove && (
            <button type="button" className="button button-danger form-remove" onClick={onRemove}>
              <Trash2 aria-hidden />
              {text.remove}
            </button>
          )}
          <button type="button" className="button" onClick={onClose}>
            {copy.common.cancel}
          </button>
          <button type="submit" className="button button-primary" disabled={busy}>
            {isNew ? text.create : text.saveChanges}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

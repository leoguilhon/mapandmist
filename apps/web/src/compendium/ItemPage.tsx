import {
  copyItem,
  forge,
  QUANTITY_MAX,
  type Item,
  type ItemBonus,
  type ItemChoices,
} from '@app/dnd5e';
import { symbolOfItem } from '@app/shared';
import { Copy, MapPinPlus, PackagePlus, Pencil, Plus } from 'lucide-react';
import { useState } from 'react';
import { copy } from '../copy.js';
import { byName } from '../language.js';
import { Emblem } from '../symbols/Emblem.js';
import { PictureSlot, type PictureActions } from '../symbols/PictureSlot.js';
import type { TextActions } from '../text/RichText.js';
import { NumberField } from '../ui/fields.js';
import { SelectField } from '../ui/SelectField.js';
import { useSubmit } from '../ui/use-submit.js';
import { describeItem, originalNameOf } from './describe.js';
import { ItemView } from './ItemView.js';
import { lookOf } from './looks.js';
import { PageHeader } from './PageHeader.js';
import type { ListedItem } from './search.js';

const text = copy.compendium;

/** What a character receives: something of the SRD by its id, or a copy of anything else. */
export interface GivenItem {
  readonly item: string | Item;
  readonly quantity: number;
  readonly note: string;
}

interface ItemPageProps extends TextActions {
  readonly item: ListedItem;
  readonly pictureOf: (id: string) => string | undefined;
  /** One the game master gave it is for whatever it is made of. */
  readonly hasOwnPicture: boolean;
  /** Only for the game master. */
  readonly pictureActions: PictureActions | undefined;
  readonly findItem: (id: string) => ListedItem | undefined;
  readonly receiverName: string | undefined;
  /** With the id of the item it looks like. */
  readonly onGive: (given: GivenItem, lookId: string) => Promise<void>;
  /** Puts it on the map instead; undefined for players and without a map. */
  readonly onPlace: ((given: GivenItem, lookId: string) => void) | undefined;
  /** The name of the chest it goes into, while one is selected there. */
  readonly placeInto: string | undefined;
  /** Only for the items of the campaign. */
  readonly onEdit: (() => void) | undefined;
  /** Undefined when there is nowhere to keep the copy. */
  readonly onCopy: ((model: Item, lookId: string) => void) | undefined;
  readonly backLabel: string;
  readonly onBack: () => void;
}

/** One item of the compendium, to read, give to a character or start another one from. */
export function ItemPage({
  item,
  pictureOf,
  hasOwnPicture,
  pictureActions,
  findItem,
  receiverName,
  onGive,
  onPlace,
  placeInto,
  onEdit,
  onCopy,
  backLabel,
  onBack,
  ...actions
}: ItemPageProps) {
  const { choices } = item;
  const bases = (choices?.bases ?? []).flatMap((id) => findItem(id) ?? []).sort(byName);
  const [baseId, setBaseId] = useState(bases[0]?.id ?? '');
  const [bonus, setBonus] = useState(choices?.bonuses[0]?.bonus ?? 0);
  const [kind, setKind] = useState(choices?.kinds[0] ?? '');
  const [quantity, setQuantity] = useState(1);
  const [given, setGiven] = useState<string>();
  const { busy, error, submit } = useSubmit();

  const chosen = chosenItem(
    item,
    bases.find(({ id }) => id === baseId),
    choices?.bonuses.find((one) => one.bonus === bonus),
  );
  const isSame = chosen === item;
  const lookId = hasOwnPicture ? item.id : lookOf(item, baseId);
  /** What the SRD already has stays a reference, so a correction there reaches everyone. */
  const isReference = isSame && item.otherName !== undefined;
  const kindLine = [originalNameOf(item), describeItem(chosen)];

  return (
    <div className="sheet">
      <PageHeader
        emblem={<Emblem kind="item" symbol={symbolOfItem(chosen)} imageId={pictureOf(lookId)} />}
        title={item.name}
        kind={kindLine.filter(Boolean).join(' · ')}
        backLabel={backLabel}
        onBack={onBack}
      />
      <form
        className="give"
        onSubmit={(event) => {
          event.preventDefault();
          const what = isReference ? item.id : copyItem(chosen);
          const stack = { item: what, quantity, note: kind };
          const { submitter } = event.nativeEvent as SubmitEvent;
          if (submitter?.getAttribute('value') === 'place') return onPlace?.(stack, lookId);
          void submit(async () => {
            await onGive(stack, lookId);
            setGiven(chosen.name);
          });
        }}
      >
        {bases.length > 0 && (
          <SelectField
            label={text.base}
            options={bases.map(({ id }) => id)}
            nameOf={(id) => findItem(id)?.name ?? id}
            value={baseId}
            onValue={setBaseId}
          />
        )}
        {choices && choices.bonuses.length > 0 && (
          <SelectField
            label={text.bonus}
            options={choices.bonuses.map((one) => one.bonus)}
            nameOf={(value) => bonusName(choices, value)}
            value={bonus}
            onValue={setBonus}
          />
        )}
        {choices && choices.kinds.length > 0 && (
          <SelectField
            label={text.kind}
            options={choices.kinds}
            nameOf={(one) => one}
            value={kind}
            onValue={setKind}
          />
        )}
        {(receiverName !== undefined || onPlace) && (
          <NumberField
            label={text.quantity}
            min={1}
            max={QUANTITY_MAX}
            value={quantity}
            onValue={setQuantity}
          />
        )}
        {receiverName !== undefined && (
          <button type="submit" className="button button-primary" disabled={busy}>
            <Plus aria-hidden />
            {text.add}
          </button>
        )}
        {onPlace && (
          <button type="submit" className="button" value="place">
            {placeInto ? <PackagePlus aria-hidden /> : <MapPinPlus aria-hidden />}
            {placeInto ? text.placeInto(placeInto) : text.place}
          </button>
        )}
      </form>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <p role="status" className="given">
        {given && receiverName && text.added(given, receiverName)}
      </p>
      <PictureSlot name={item.name} imageId={pictureOf(item.id)} actions={pictureActions} />
      {!isSame && <p className="chosen">{chosen.name}</p>}
      <ItemView item={chosen} {...actions} />
      {(onEdit ?? onCopy) && (
        <div className="sheet-actions">
          {onEdit && (
            <button type="button" className="button" onClick={onEdit}>
              <Pencil aria-hidden />
              {text.edit}
            </button>
          )}
          {onCopy && (
            <button
              type="button"
              className="button"
              onClick={() => onCopy(copyItem(chosen), lookId)}
            >
              <Copy aria-hidden />
              {text.copy}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/** The item as it is given, after what the rules leave open was chosen. */
function chosenItem(item: ListedItem, base: Item | undefined, bonus: ItemBonus | undefined): Item {
  const { choices } = item;
  return choices && base ? forge(item, choices, base, bonus) : item;
}

function bonusName({ bonuses }: ItemChoices, bonus: number): string {
  const rarity = bonuses.find((one) => one.bonus === bonus)?.rarity ?? 'varies';
  return text.bonusOf(bonus, copy.items.rarities[rarity]);
}

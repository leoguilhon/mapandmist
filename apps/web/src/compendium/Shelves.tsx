import { CASTERS, ITEM_CATEGORIES, RARITIES, SRD_ATTRIBUTION } from '@app/dnd5e';
import { symbolOfItem } from '@app/shared';
import { Check, MapPinPlus, PackagePlus, Plus } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { copy } from '../copy.js';
import { Emblem } from '../symbols/Emblem.js';
import { FilterSelect } from '../ui/FilterSelect.js';
import { focusOnce } from '../ui/focus-once.js';
import { LoadError, Loading } from '../ui/Notice.js';
import { ToolButton } from '../ui/ToolButton.js';
import { describeItem, describeSpell, levelName, SPELL_LEVELS } from './describe.js';
import { filterItems, filterSpells, type ItemFilter, type SpellFilter } from './search.js';
import type { Compendium } from './use-compendium.js';

const text = copy.compendium;

interface ShelfProps<Filter> {
  readonly compendium: Compendium;
  readonly filter: Filter;
  readonly onFilter: (filter: Filter) => void;
  /** The entry that was open before the list, to go on from there. */
  readonly lastId: string | undefined;
  readonly onOpen: (id: string) => void;
  /** Who receives what is added from the list; undefined without a character. */
  readonly receiverName: string | undefined;
  readonly onAdd: (id: string) => Promise<void>;
  /** Puts one on the map; undefined for players, for spells and without a map. */
  readonly onPlace?: ((id: string) => void) | undefined;
  /** The name of the chest it goes into, while one is selected there. */
  readonly placeInto?: string | undefined;
}

interface ItemShelfProps extends ShelfProps<ItemFilter> {
  /** Only who puts items on the map chooses whether new ones start out of sight. */
  readonly placeHidden: boolean;
  readonly onPlaceHidden: (hidden: boolean) => void;
}

/** Every item someone can look up: the ones of the campaign and the ones of the SRD. */
export function ItemShelf({
  compendium,
  filter,
  onFilter,
  placeHidden,
  onPlaceHidden,
  ...rows
}: ItemShelfProps) {
  const own = filterItems(compendium.own, filter);
  const srd = filterItems(compendium.srd?.items ?? [], filter);
  const row = (item: (typeof srd)[number]): Row => ({
    id: item.id,
    name: item.name,
    kind: describeItem(item),
    emblem: (
      <Emblem kind="item" symbol={symbolOfItem(item)} imageId={compendium.pictureOf(item.id)} />
    ),
    // One that leaves something open is chosen on its own page.
    canAdd: !item.choices,
  });
  return (
    <>
      <div className="bestiary-filter" role="search">
        <Search filter={filter} onFilter={onFilter} />
        <FilterSelect
          label={text.category}
          any={text.anyCategory}
          options={ITEM_CATEGORIES}
          nameOf={(category) => copy.items.categories[category]}
          value={filter.category}
          onValue={(category) => onFilter({ ...filter, category })}
        />
        <FilterSelect
          label={text.rarity}
          any={text.anyRarity}
          options={['none', ...RARITIES]}
          nameOf={(rarity) => (rarity === 'none' ? text.notMagic : copy.items.rarities[rarity])}
          value={filter.rarity}
          onValue={(rarity) => onFilter({ ...filter, rarity })}
        />
        {/* In a chest it is out of sight anyway. */}
        {rows.onPlace && !rows.placeInto && (
          <label className="check">
            <input
              type="checkbox"
              checked={placeHidden}
              onChange={(event) => onPlaceHidden(event.target.checked)}
            />
            {text.placeHidden}
          </label>
        )}
      </div>
      <Rows title={text.own} rows={own.map(row)} {...rows} />
      <LoadState compendium={compendium} />
      <Rows title={text.srd} rows={srd.map(row)} {...rows} />
      {compendium.srd && own.length + srd.length === 0 && <p className="muted">{text.noItems}</p>}
    </>
  );
}

/** Every spell of the SRD. */
export function SpellShelf({ compendium, filter, onFilter, ...rows }: ShelfProps<SpellFilter>) {
  const spells = filterSpells(compendium.srd?.spells ?? [], filter);
  return (
    <>
      <div className="bestiary-filter" role="search">
        <Search filter={filter} onFilter={onFilter} />
        <FilterSelect
          label={text.level}
          any={text.anyLevel}
          options={SPELL_LEVELS}
          nameOf={levelName}
          value={filter.level}
          onValue={(level) => onFilter({ ...filter, level })}
        />
        <FilterSelect
          label={text.caster}
          any={text.anyCaster}
          options={CASTERS}
          nameOf={(caster) => copy.spells.casters[caster]}
          value={filter.caster}
          onValue={(caster) => onFilter({ ...filter, caster })}
        />
      </div>
      <LoadState compendium={compendium} />
      <Rows
        title={text.srd}
        rows={spells.map((spell) => ({
          id: spell.id,
          name: spell.name,
          kind: describeSpell(spell),
          emblem: <Emblem kind="spell" symbol={spell.school} />,
          canAdd: true,
        }))}
        {...rows}
      />
      {compendium.srd && spells.length === 0 && <p className="muted">{text.noSpells}</p>}
    </>
  );
}

/** Where the texts come from, which has to be said wherever they are. */
export function CompendiumLicense() {
  return (
    <details className="license">
      <summary>{copy.sheet.license}</summary>
      <p lang="en">{SRD_ATTRIBUTION}</p>
      <p>{text.translated}</p>
    </details>
  );
}

function Search<Filter extends { readonly query: string }>({
  filter,
  onFilter,
}: Pick<ShelfProps<Filter>, 'filter' | 'onFilter'>) {
  return (
    <input
      type="search"
      autoComplete="off"
      aria-label={text.search}
      placeholder={text.search}
      value={filter.query}
      onChange={(event) => onFilter({ ...filter, query: event.target.value })}
    />
  );
}

function LoadState({ compendium: { srd, failed, retry } }: Pick<ShelfProps<never>, 'compendium'>) {
  if (failed) return <LoadError message={copy.errors['server-error']} onRetry={retry} />;
  return srd ? null : <Loading />;
}

interface Row {
  readonly id: string;
  readonly name: string;
  readonly kind: string;
  readonly emblem: ReactNode;
  readonly canAdd: boolean;
}

interface RowsProps extends Pick<
  ShelfProps<never>,
  'lastId' | 'onOpen' | 'receiverName' | 'onAdd' | 'onPlace' | 'placeInto'
> {
  readonly title: string;
  readonly rows: readonly Row[];
}

function Rows({ title, rows, lastId, onOpen, receiverName, onAdd, onPlace, placeInto }: RowsProps) {
  /** What was added since the list is open, so nobody wonders whether it worked. */
  const [added, setAdded] = useState<ReadonlySet<string>>(new Set());
  if (rows.length === 0) return null;
  return (
    <section aria-label={title}>
      <h3>{title}</h3>
      <ul className="token-list">
        {rows.map(({ id, name, kind, emblem, canAdd }) => (
          <li key={id} className="creature-row">
            <button
              ref={id === lastId ? focusOnce : undefined}
              type="button"
              className="token-row"
              onClick={() => onOpen(id)}
            >
              {emblem}
              <span className="character-row">
                <strong>{name}</strong>
                <span className="muted">{kind}</span>
              </span>
            </button>
            {canAdd && onPlace && (
              <ToolButton
                icon={placeInto ? PackagePlus : MapPinPlus}
                label={placeInto ? text.placeOneInto(name, placeInto) : text.placeOne(name)}
                onClick={() => onPlace(id)}
              />
            )}
            {canAdd && receiverName !== undefined && (
              <ToolButton
                icon={added.has(id) ? Check : Plus}
                label={text.addTo(name, receiverName)}
                onClick={() =>
                  void onAdd(id).then(
                    () => setAdded((before) => new Set(before).add(id)),
                    () => undefined,
                  )
                }
              />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

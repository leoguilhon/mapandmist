import { copyItem, type CharacterChange, type Item, type ItemStack, type Spell } from '@app/dnd5e';
import type { Character } from '@app/shared';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { ItemForm } from '../compendium/ItemForm.js';
import { ItemPage } from '../compendium/ItemPage.js';
import { CompendiumLicense, ItemShelf, SpellShelf } from '../compendium/Shelves.js';
import { SpellForm } from '../compendium/SpellForm.js';
import { SpellPage } from '../compendium/SpellPage.js';
import type { Browsing } from '../compendium/use-browsing.js';
import type { Compendium } from '../compendium/use-compendium.js';
import { copy } from '../copy.js';
import { newId } from './new-id.js';

const text = copy.compendium;

interface HomeCompendiumProps {
  readonly character: Character;
  readonly compendium: Compendium;
  readonly browsing: Browsing;
  readonly onChange: (change: CharacterChange) => Promise<void>;
  readonly onFailure: (failure: unknown) => void;
  readonly onReturn: () => void;
}

/** The items and spells of the rules, to give to a character who is on no campaign. */
export function HomeCompendium({
  character,
  compendium,
  browsing,
  onChange,
  onFailure,
  onReturn,
}: HomeCompendiumProps) {
  const { shelf, entry, filters, lastId } = browsing;
  /** One made from another, which only this character gets. */
  const [model, setModel] = useState<
    { readonly item: Item; readonly lookId: string } | { readonly spell: Spell }
  >();
  const item = entry?.shelf === 'items' ? compendium.findItem(entry.id) : undefined;
  const spell = entry?.shelf === 'spells' ? compendium.findSpell(entry.id) : undefined;
  const close = () => setModel(undefined);

  const give = (stack: ItemStack) => onChange({ kind: 'add-item', id: newId(), ...stack });
  const teach = (one: string | Spell) =>
    onChange({ kind: 'add-spell', id: newId(), spell: one, prepared: true });
  /** From a list there is no form to show what went wrong. */
  const reporting = (work: Promise<void>) =>
    work.catch((failure: unknown) => {
      onFailure(failure);
      throw failure;
    });
  const page = {
    backLabel: browsing.isBackOutside ? text.backToSheet : text.back,
    onBack: () => {
      browsing.back();
      if (browsing.isBackOutside) onReturn();
    },
    receiverName: character.name,
    connected: false,
    openerOf: () => undefined,
    onRoll: () => undefined,
    rollTitle: text.roll,
  };
  const list = { lastId, receiverName: character.name, compendium };
  return (
    <>
      {!item && !spell && (
        <button type="button" className="button button-quiet panel-back" onClick={onReturn}>
          <ArrowLeft aria-hidden />
          {text.backToSheet}
        </button>
      )}
      {item && (
        <ItemPage
          key={item.id}
          item={item}
          pictureOf={compendium.pictureOf}
          hasOwnPicture={false}
          pictureActions={undefined}
          findItem={compendium.findItem}
          onGive={(given, lookId) =>
            give({ ...given, ...(typeof given.item !== 'string' && compendium.looksOf(lookId)) })
          }
          onPlace={undefined}
          placeInto={undefined}
          onEdit={undefined}
          onCopy={(one, lookId) => setModel({ item: one, lookId })}
          {...page}
        />
      )}
      {spell && (
        <SpellPage
          key={spell.id}
          spell={spell}
          isKnown={character.state.spells.some((known) => known.spell === spell.id)}
          onAdd={() => teach(spell.id)}
          onCopy={(one) => setModel({ spell: one })}
          {...page}
        />
      )}
      {!item && !spell && (
        <>
          {shelf === 'spells' ? (
            <SpellShelf
              filter={filters.spells}
              onFilter={(spells) => browsing.setFilters({ spells })}
              onOpen={(id) => browsing.open({ shelf, id })}
              onAdd={(id) => reporting(teach(id))}
              {...list}
            />
          ) : (
            <ItemShelf
              filter={filters.items}
              onFilter={(items) => browsing.setFilters({ items })}
              onOpen={(id) => browsing.open({ shelf: 'items', id })}
              onAdd={(id) => reporting(give({ item: id, quantity: 1, note: '' }))}
              placeHidden={false}
              onPlaceHidden={() => undefined}
              {...list}
            />
          )}
          <CompendiumLicense />
        </>
      )}
      {model && 'item' in model && (
        <ItemForm
          isNew
          start={copyItem(model.item)}
          onClose={close}
          onSave={async (own) => {
            await give({ item: own, quantity: 1, note: '', ...compendium.looksOf(model.lookId) });
            close();
          }}
        />
      )}
      {model && 'spell' in model && (
        <SpellForm
          isNew
          start={model.spell}
          onClose={close}
          onSave={async (own) => {
            await teach(own);
            close();
          }}
        />
      )}
    </>
  );
}

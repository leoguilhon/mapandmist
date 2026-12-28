import type { Formula } from '@app/dice';
import {
  copyItem,
  newItem,
  type CharacterChange,
  type Item,
  type ItemStack,
  type Spell,
} from '@app/dnd5e';
import {
  ITEMS_MAX,
  type CampaignDetail,
  type Character,
  type CreatureInput,
  type PictureKind,
} from '@app/shared';
import { ArrowLeft, Copy, MapPinPlus, PackageOpen, Pencil, Plus } from 'lucide-react';
import { useState } from 'react';
import { api } from '../api.js';
import { BestiaryPanel } from '../bestiary/BestiaryPanel.js';
import { CreatureForm } from '../bestiary/CreatureForm.js';
import { CreatureSheet } from '../bestiary/CreatureSheet.js';
import type { Listed } from '../bestiary/search.js';
import type { Bestiary } from '../bestiary/use-bestiary.js';
import { newId } from '../characters/new-id.js';
import type { Rolls } from '../chat/use-rolls.js';
import { copy } from '../copy.js';
import { Emblem } from '../symbols/Emblem.js';
import { PictureSlot, type PictureActions } from '../symbols/PictureSlot.js';
import { ConfirmDialog } from '../ui/ConfirmDialog.js';
import { ItemForm } from './ItemForm.js';
import { ItemPage, type GivenItem } from './ItemPage.js';
import type { ListedItem } from './search.js';
import { CompendiumLicense, ItemShelf, SpellShelf } from './Shelves.js';
import { SpellForm } from './SpellForm.js';
import { SpellPage } from './SpellPage.js';
import { SHELVES, type Browsing } from './use-browsing.js';
import type { Compendium } from './use-compendium.js';

const text = copy.compendium;
const { hints: pictureHints } = copy.pictures;

type OpenDialog =
  | {
      readonly kind: 'creature';
      readonly creature: Listed | undefined;
      /** What a new one is a copy of. */
      readonly model?: CreatureInput & { readonly id: string };
    }
  | { readonly kind: 'remove-creature'; readonly creature: Listed }
  | {
      readonly kind: 'item';
      readonly item: ListedItem | undefined;
      readonly model: Item;
      /** What a new one is made from. */
      readonly copyOf?: string;
    }
  | { readonly kind: 'remove-item'; readonly item: ListedItem }
  | { readonly kind: 'spell'; readonly model: Spell };

interface CompendiumPanelProps {
  readonly campaign: CampaignDetail;
  readonly browsing: Browsing;
  readonly bestiary: Bestiary;
  readonly compendium: Compendium;
  /** Everyone who can receive an item or a spell. */
  readonly characters: readonly Character[];
  readonly receiver: Character | undefined;
  readonly onReceiver: (characterId: string) => void;
  readonly onChangeCharacter: (characterId: string, change: CharacterChange) => Promise<void>;
  /** Tells about something that failed away from a form. */
  readonly onFailure: (failure: unknown) => void;
  /** Where the panel was opened from, to go back to. */
  readonly origin: { readonly label: string; readonly onReturn: () => void } | undefined;
  readonly rolls: Rolls;
  readonly connected: boolean;
  readonly openerOf: (name: string) => (() => void) | undefined;
  /** Undefined while there is no map or the last creature is still on its way. */
  readonly onPlace: ((creatureId: string) => void) | undefined;
  /** The same for an item, which players do not put there. */
  readonly onPlaceItem: ((stack: ItemStack) => void) | undefined;
  /** The chest on the map that is selected: items go into it, instead of on the map. */
  readonly container: { readonly name: string; readonly count: number } | undefined;
  /** New tokens start out of the players' sight. */
  readonly placeHidden: boolean;
  readonly onPlaceHidden: (hidden: boolean) => void;
}

/** Everything the table can look up: creatures for the game master, items and spells for all. */
export function CompendiumPanel(props: CompendiumPanelProps) {
  const { campaign, browsing, bestiary, compendium, characters, receiver, origin, rolls } = props;
  const { onChangeCharacter, connected, openerOf, onPlace, onPlaceItem, container } = props;
  const { shelf, entry, filters, lastId } = browsing;
  const isGameMaster = campaign.role === 'gm';
  const [dialog, setDialog] = useState<OpenDialog>();
  const closeDialog = () => setDialog(undefined);

  /** To the last entry, to where the panel was opened from or to the list. */
  const outside = browsing.isBackOutside ? origin : undefined;
  const back = {
    backLabel: outside?.label ?? text.back,
    onBack: () => {
      browsing.back();
      outside?.onReturn();
    },
  };
  const textActions = (label: string) => ({
    connected,
    openerOf,
    onRoll: (formula: Formula) => void rolls.roll({ formula, label, secret: isGameMaster }),
    rollTitle: isGameMaster ? text.secretRoll : text.roll,
  });

  /** A copy looks like what it was made from. */
  const stackOf = (given: GivenItem, fromId?: string): ItemStack => ({
    ...given,
    ...(fromId && typeof given.item !== 'string' && compendium.looksOf(fromId)),
  });
  /** One of an item, as the lists give it. */
  const oneOf = (id: string): GivenItem => {
    const own = compendium.own.find((one) => one.id === id);
    return { item: own ? copyItem(own) : id, quantity: 1, note: '' };
  };
  async function give(given: GivenItem, fromId?: string) {
    if (!receiver) return;
    const change = { kind: 'add-item', id: newId(), ...stackOf(given, fromId) } as const;
    await onChangeCharacter(receiver.id, change);
  }
  async function teach(spell: string | Spell) {
    if (!receiver) return;
    await onChangeCharacter(receiver.id, { kind: 'add-spell', id: newId(), spell, prepared: true });
  }
  const pictureActions = (
    kind: PictureKind,
    id: string,
    hint: string,
  ): PictureActions | undefined => {
    if (!isGameMaster) return undefined;
    const { hasOwnPicture, hasArtwork } = kind === 'creatures' ? bestiary : compendium;
    // An item of the campaign may stop looking like the one it was made from.
    const isRemovable =
      hasOwnPicture(id) || (kind === 'items' && compendium.own.some((own) => own.id === id));
    return {
      hint,
      isSquare: kind === 'creatures',
      onChoose: (file) => api.setPicture(campaign.id, kind, id, file),
      onRemove: isRemovable ? () => api.removePicture(campaign.id, kind, id) : undefined,
      isUndo: hasOwnPicture(id) && hasArtwork(id),
    };
  };
  /** From a list there is no form to show what went wrong. */
  const reporting = (work: Promise<void>) =>
    work.catch((failure: unknown) => {
      props.onFailure(failure);
      throw failure;
    });

  async function saveCreature(
    creature: Listed | undefined,
    copyOf: string | undefined,
    input: CreatureInput,
  ) {
    if (creature) await api.updateCreature(campaign.id, creature.id, input);
    else {
      const { id } = await api.addCreature(campaign.id, { ...input, ...(copyOf && { copyOf }) });
      browsing.open({ shelf: 'creatures', id });
    }
    closeDialog();
  }
  /** The game master's go to the campaign; a player has only the sheet to keep them. */
  async function saveItem(own: ListedItem | undefined, copyOf: string | undefined, item: Item) {
    if (!isGameMaster) await give({ item, quantity: 1, note: '' }, copyOf);
    else if (own) await api.updateItem(campaign.id, own.id, item);
    else {
      const { id } = await api.addItem(campaign.id, { item, ...(copyOf && { copyOf }) });
      browsing.open({ shelf: 'items', id });
    }
    closeDialog();
  }

  const creature = entry?.shelf === 'creatures' ? bestiary.find(entry.id) : undefined;
  const item = entry?.shelf === 'items' ? compendium.findItem(entry.id) : undefined;
  const spell = entry?.shelf === 'spells' ? compendium.findSpell(entry.id) : undefined;
  const isOwnItem = compendium.own.some(({ id }) => id === item?.id);
  const receiverName = receiver?.name;
  const mayCopy = isGameMaster || receiver !== undefined;
  const shelves = SHELVES.filter((one) => isGameMaster || one !== 'creatures');
  const isList = !creature && !item && !spell;
  return (
    <>
      {isList && origin && (
        <button type="button" className="button button-quiet panel-back" onClick={origin.onReturn}>
          <ArrowLeft aria-hidden />
          {origin.label}
        </button>
      )}
      {isList && (
        <div className="segments shelves" role="group" aria-label={text.title}>
          {shelves.map((one) => (
            <button
              key={one}
              type="button"
              aria-pressed={shelf === one}
              onClick={() => browsing.showShelf(one)}
            >
              {text.shelves[one]}
            </button>
          ))}
        </div>
      )}
      {(item || spell || (isList && shelf !== 'creatures')) && (
        <Receiver characters={characters} receiver={receiver} onReceiver={props.onReceiver} />
      )}
      {container && (item || (isList && shelf === 'items')) && (
        <p className="container-hint" role="status">
          <PackageOpen aria-hidden />
          {text.filling(container.name, container.count)}
        </p>
      )}

      {creature && (
        <CreatureSheet
          campaign={campaign}
          creature={creature}
          emblem={<Emblem kind="creature" symbol={creature.statBlock.type} />}
          picture={
            <PictureSlot
              key={creature.id}
              name={creature.name}
              imageId={bestiary.pictureOf(creature.id)}
              actions={pictureActions('creatures', creature.id, pictureHints.creature)}
            />
          }
          rolls={rolls}
          connected={connected}
          openerOf={openerOf}
          {...back}
        >
          <button
            type="button"
            className="button button-primary"
            disabled={!onPlace}
            onClick={() => onPlace?.(creature.id)}
          >
            <MapPinPlus aria-hidden />
            {copy.bestiary.place}
          </button>
          {bestiary.creatures.some(({ id }) => id === creature.id) && (
            <button
              type="button"
              className="button"
              onClick={() => setDialog({ kind: 'creature', creature })}
            >
              <Pencil aria-hidden />
              {copy.bestiary.edit}
            </button>
          )}
          <button
            type="button"
            className="button"
            onClick={() => setDialog({ kind: 'creature', creature: undefined, model: creature })}
          >
            <Copy aria-hidden />
            {copy.bestiary.copy}
          </button>
        </CreatureSheet>
      )}
      {item && (
        <ItemPage
          key={item.id}
          item={item}
          pictureOf={compendium.pictureOf}
          hasOwnPicture={compendium.hasOwnPicture(item.id)}
          pictureActions={pictureActions(
            'items',
            item.id,
            isOwnItem ? pictureHints.ownItem : pictureHints.srdItem,
          )}
          findItem={compendium.findItem}
          receiverName={receiverName}
          onGive={give}
          onPlace={onPlaceItem && ((given, fromId) => onPlaceItem(stackOf(given, fromId)))}
          placeInto={container?.name}
          onEdit={isOwnItem ? () => setDialog({ kind: 'item', item, model: item }) : undefined}
          onCopy={
            mayCopy
              ? (model, copyOf) => setDialog({ kind: 'item', item: undefined, model, copyOf })
              : undefined
          }
          {...back}
          {...textActions(item.name)}
        />
      )}
      {spell && (
        <SpellPage
          key={spell.id}
          spell={spell}
          receiverName={receiverName}
          isKnown={receiver?.state.spells.some((known) => known.spell === spell.id) ?? false}
          onAdd={() => teach(spell.id)}
          onCopy={receiver && ((model) => setDialog({ kind: 'spell', model }))}
          {...back}
          {...textActions(spell.name)}
        />
      )}

      {isList && shelf === 'creatures' && (
        <BestiaryPanel
          bestiary={bestiary}
          filter={filters.creatures}
          onFilter={(creatures) => browsing.setFilters({ creatures })}
          lastId={lastId}
          onOpen={(id) => browsing.open({ shelf, id })}
          onCreate={() => setDialog({ kind: 'creature', creature: undefined })}
          onPlace={onPlace}
          hidden={props.placeHidden}
          onHidden={props.onPlaceHidden}
        />
      )}
      {isList && shelf === 'items' && (
        <>
          {isGameMaster && compendium.own.length < ITEMS_MAX && (
            <button
              type="button"
              className="button"
              onClick={() => setDialog({ kind: 'item', item: undefined, model: newItem() })}
            >
              <Plus aria-hidden />
              {text.createItem}
            </button>
          )}
          <ItemShelf
            compendium={compendium}
            filter={filters.items}
            onFilter={(items) => browsing.setFilters({ items })}
            lastId={lastId}
            onOpen={(id) => browsing.open({ shelf, id })}
            receiverName={receiverName}
            onAdd={(id) => reporting(give(oneOf(id), id))}
            onPlace={onPlaceItem && ((id) => onPlaceItem(stackOf(oneOf(id), id)))}
            placeInto={container?.name}
            placeHidden={props.placeHidden}
            onPlaceHidden={props.onPlaceHidden}
          />
          <CompendiumLicense />
        </>
      )}
      {isList && shelf === 'spells' && (
        <>
          <SpellShelf
            compendium={compendium}
            filter={filters.spells}
            onFilter={(spells) => browsing.setFilters({ spells })}
            lastId={lastId}
            onOpen={(id) => browsing.open({ shelf, id })}
            receiverName={receiverName}
            onAdd={(id) => reporting(teach(id))}
          />
          <CompendiumLicense />
        </>
      )}

      {dialog?.kind === 'creature' && (
        <CreatureForm
          creature={dialog.creature}
          model={dialog.model}
          onClose={closeDialog}
          onSave={(input) => saveCreature(dialog.creature, dialog.model?.id, input)}
          onRemove={() => {
            if (dialog.creature) setDialog({ kind: 'remove-creature', creature: dialog.creature });
          }}
        />
      )}
      {dialog?.kind === 'remove-creature' && (
        <ConfirmDialog
          {...copy.creatureRemoval}
          title={copy.creatureRemoval.title(dialog.creature.name)}
          onClose={closeDialog}
          onConfirm={async () => {
            await api.removeCreature(campaign.id, dialog.creature.id);
            browsing.back();
            closeDialog();
          }}
        />
      )}
      {dialog?.kind === 'item' && (
        <ItemForm
          isNew={!dialog.item}
          start={copyItem(dialog.model)}
          onClose={closeDialog}
          onSave={(input) => saveItem(dialog.item, dialog.copyOf, input)}
          {...(dialog.item && {
            onRemove: () => dialog.item && setDialog({ kind: 'remove-item', item: dialog.item }),
          })}
        />
      )}
      {dialog?.kind === 'remove-item' && (
        <ConfirmDialog
          {...copy.itemRemoval}
          title={copy.itemRemoval.title(dialog.item.name)}
          onClose={closeDialog}
          onConfirm={async () => {
            await api.removeItem(campaign.id, dialog.item.id);
            browsing.back();
            closeDialog();
          }}
        />
      )}
      {dialog?.kind === 'spell' && (
        <SpellForm
          isNew
          start={dialog.model}
          onClose={closeDialog}
          onSave={async (own) => {
            await teach(own);
            closeDialog();
          }}
        />
      )}
    </>
  );
}

interface ReceiverProps {
  readonly characters: readonly Character[];
  readonly receiver: Character | undefined;
  readonly onReceiver: (characterId: string) => void;
}

/** Whose sheet the buttons of the page add to. */
function Receiver({ characters, receiver, onReceiver }: ReceiverProps) {
  if (!receiver) return <p className="muted">{text.noReceiver}</p>;
  if (characters.length === 1) return null;
  return (
    <label className="receiver">
      {text.receiver}
      <select value={receiver.id} onChange={(event) => onReceiver(event.target.value)}>
        {characters.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}

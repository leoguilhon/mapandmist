import type { Formula } from '@app/dice';
import {
  ABILITIES,
  abilityModifier,
  armorClassOf,
  copyItem,
  copySpell,
  initiativeModifier,
  LEVEL_MAX,
  newItem,
  newSpell,
  passivePerception,
  proficiencyBonus,
  saveModifier,
  skillModifier,
  type CharacterChange,
  type Check,
  type HitPointChange,
  type Kit,
  type KitItem,
  type Sheet,
} from '@app/dnd5e';
import type { CampaignDetail, Character } from '@app/shared';
import { ArrowLeft, ChevronsUp, ImagePlus, MoonStar, Pencil } from 'lucide-react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useAccount } from '../account/account-context.js';
import { RollOptions } from '../chat/RollOptions.js';
import type { Rolls } from '../chat/use-rolls.js';
import { ItemForm } from '../compendium/ItemForm.js';
import { SpellForm } from '../compendium/SpellForm.js';
import type { Compendium } from '../compendium/use-compendium.js';
import { copy } from '../copy.js';
import { ConfirmDialog } from '../ui/ConfirmDialog.js';
import { LoadError, Loading } from '../ui/Notice.js';
import { Attacks } from './Attacks.js';
import type { CharacterCalls } from './calls.js';
import { describe, SKILLS_BY_NAME } from './describe.js';
import { Face } from './Face.js';
import { formatDistance, signed } from './format.js';
import { HeldItemPage } from './HeldItemPage.js';
import { HitPoints } from './HitPoints.js';
import { Inventory } from './Inventory.js';
import type { TileActions } from './ItemTile.js';
import { KnownSpellPage } from './KnownSpellPage.js';
import { newId } from './new-id.js';
import { PortraitDialog } from './PortraitDialog.js';
import { SaveCharacter } from './SaveCharacter.js';
import { Spellbook } from './Spellbook.js';

/** With what every class gains at every level, which few games need. */
const LevelUpDialog = lazy(async () => {
  const { LevelUpDialog: component } = await import('./LevelUpDialog.js');
  return { default: component };
});

const text = copy.sheet;
const { abilities: abilityNames, skills: skillNames } = copy.rules;

export const SHEET_PARTS = ['sheet', 'inventory', 'spells'] as const;
export type SheetPart = (typeof SHEET_PARTS)[number];

interface CharacterSheetProps {
  /** Null for a character at home, where there are no dice and nothing is spent. */
  readonly campaign: CampaignDetail | null;
  readonly character: Character;
  readonly calls: CharacterCalls;
  readonly compendium: Compendium;
  readonly rolls: Rolls;
  readonly connected: boolean;
  readonly openerOf: (name: string) => (() => void) | undefined;
  /** The part on screen, which stays while the compendium is open. */
  readonly part: SheetPart;
  readonly onPart: (part: SheetPart) => void;
  readonly onBack: () => void;
  readonly onEdit: () => void;
  readonly onHitPoints: (change: HitPointChange) => Promise<void>;
  readonly onChange: (change: CharacterChange) => Promise<void>;
  /** Tells about something that failed away from a form. */
  readonly onFailure: (failure: unknown) => void;
  /** Opens the compendium to add something to this sheet. */
  readonly onFind: (shelf: 'items' | 'spells') => void;
  /** Asks with whom to share coins; undefined while there is nobody. */
  readonly onShareCoins: (() => void) | undefined;
  /** Puts an item on the map; undefined while the character is not there. */
  readonly onDrop?: ((held: KitItem) => void) | undefined;
  /** The same, by dragging it there. */
  readonly onGrab?: TileActions['onGrab'];
}

/** A sheet to play with: every number that can be rolled is a button. */
export function CharacterSheet({
  campaign,
  character,
  calls,
  compendium,
  rolls,
  connected,
  openerOf,
  part,
  onPart,
  onBack,
  onEdit,
  onHitPoints,
  onChange,
  onFailure,
  onFind,
  onShareCoins,
  onDrop,
  onGrab,
}: CharacterSheetProps) {
  const { id, sheet, state } = character;
  const ref = useRef<HTMLDivElement>(null);
  /** The item or spell on screen instead of the sheet, by its id in the character. */
  const [openId, setOpenId] = useState<string>();
  const [lastId, setLastId] = useState<string>();
  const [dialog, setDialog] = useState<'item' | 'spell' | 'edit' | 'rest' | 'portrait' | 'level'>();
  const account = useAccount();
  /** As the server has it: their own, or one of nobody in a campaign they run. */
  const canSave =
    campaign !== null &&
    (character.ownerId === account.id || (campaign.role === 'gm' && character.ownerId === null));
  const kit = compendium.kitOf(state);
  const held = kit?.items.find((one) => one.id === openId);
  const known = kit?.spells.find((one) => one.id === openId);
  const pageId = held?.id ?? known?.id;
  // Another page starts at its top; the list goes on at the row that was open.
  useEffect(() => {
    if (pageId) ref.current?.closest('.table-panel')?.scrollTo(0, 0);
  }, [pageId]);

  /** One of the SRD that becomes their own keeps looking the same. */
  const looksFor = ({ srdId }: KitItem) => (srdId === null ? {} : compendium.looksOf(srdId));
  const closeDialog = () => setDialog(undefined);
  const change = (what: CharacterChange) => void onChange(what).catch(onFailure);
  const saving = async (what: CharacterChange) => {
    await onChange(what);
    closeDialog();
  };
  function closePage() {
    setLastId(openId);
    setOpenId(undefined);
  }
  const check = (what: Check) => rolls.check(id, what);
  const roll = (what: Check) => ({
    type: 'button' as const,
    disabled: !connected,
    onClick: () => void check(what),
  });
  const textActions = (label: string) => ({
    connected,
    openerOf,
    onRoll: (formula: Formula) => void rolls.roll({ formula, label, secret: false }),
    rollTitle: copy.compendium.roll,
  });

  const dialogs = (
    <>
      {dialog === 'portrait' && (
        <PortraitDialog calls={calls} character={character} onClose={closeDialog} />
      )}
      {dialog === 'level' && (
        <Suspense fallback={null}>
          <LevelUpDialog
            calls={calls}
            isHome={!campaign}
            character={character}
            spellName={(srdId) => compendium.findSpell(srdId)?.name ?? srdId}
            canSave={canSave}
            onSpells={() => {
              closeDialog();
              onPart('spells');
              onFind('spells');
            }}
            onClose={closeDialog}
          />
        </Suspense>
      )}
      {dialog === 'rest' && (
        <ConfirmDialog
          {...copy.longRest}
          onClose={closeDialog}
          onConfirm={() => saving({ kind: 'long-rest' })}
        />
      )}
      {(dialog === 'item' || (dialog === 'edit' && held)) && (
        <ItemForm
          isNew={dialog === 'item'}
          start={dialog === 'edit' && held ? copyItem(held.item) : newItem()}
          onClose={closeDialog}
          onSave={(item) =>
            saving(
              dialog === 'edit' && held
                ? { kind: 'change-item', id: held.id, to: { item, ...looksFor(held) } }
                : { kind: 'add-item', id: newId(), item, quantity: 1, note: '' },
            )
          }
        />
      )}
      {(dialog === 'spell' || (dialog === 'edit' && known)) && (
        <SpellForm
          isNew={dialog === 'spell'}
          start={
            dialog === 'edit' && known
              ? copySpell(known.spell)
              : { ...newSpell(), ...copy.spellForm.start }
          }
          onClose={closeDialog}
          onSave={(spell) =>
            saving(
              dialog === 'edit' && known
                ? { kind: 'change-spell', id: known.id, to: { spell } }
                : { kind: 'add-spell', id: newId(), spell, prepared: true },
            )
          }
        />
      )}
    </>
  );

  if (held || known) {
    const page = {
      onEdit: () => setDialog('edit'),
      onBack: closePage,
      ...textActions(held?.item.name ?? known?.spell.name ?? ''),
    };
    return (
      <div ref={ref} className={campaign ? 'sheet' : 'sheet sheet-home'}>
        {campaign && (
          <RollOptions choice={rolls.choice} onChange={rolls.setChoice} campaign={campaign} />
        )}
        {held && (
          <HeldItemPage
            key={held.id}
            sheet={sheet}
            held={held}
            imageId={compendium.pictureOfHeld(held)}
            onChange={(to) => change({ kind: 'change-item', id: held.id, to })}
            onDrop={onDrop && (() => onDrop(held))}
            onRemove={() => {
              change({ kind: 'remove-item', id: held.id });
              closePage();
            }}
            {...page}
          />
        )}
        {known && (
          <KnownSpellPage
            key={known.id}
            sheet={sheet}
            state={state}
            known={known}
            onCheck={check}
            onCast={(slot) => rolls.cast(id, known.id, slot)}
            onPrepare={(prepared) =>
              change({ kind: 'change-spell', id: known.id, to: { prepared } })
            }
            onRemove={() => {
              change({ kind: 'remove-spell', id: known.id });
              closePage();
            }}
            {...page}
          />
        )}
        {dialogs}
      </div>
    );
  }

  return (
    <div ref={ref} className={campaign ? 'sheet' : 'sheet sheet-home'}>
      <header className="sheet-header">
        <button
          type="button"
          className="icon-button"
          aria-label={copy.characters.back}
          title={copy.characters.back}
          onClick={onBack}
        >
          <ArrowLeft aria-hidden />
        </button>
        <button
          type="button"
          className="portrait-button"
          aria-label={copy.portrait.title(character.name)}
          title={copy.portrait.title(character.name)}
          onClick={() => setDialog('portrait')}
        >
          {character.portrait ? <Face {...character} /> : <ImagePlus aria-hidden />}
        </button>
        <div>
          <h3>{character.name}</h3>
          <p className="muted">{describe(sheet)}</p>
        </div>
        <button
          type="button"
          className="icon-button"
          aria-label={copy.characters.edit}
          title={copy.characters.edit}
          onClick={onEdit}
        >
          <Pencil aria-hidden />
        </button>
      </header>

      <div className="segments shelves" role="group" aria-label={character.name}>
        {SHEET_PARTS.map((one) => (
          <button key={one} type="button" aria-pressed={part === one} onClick={() => onPart(one)}>
            {text.parts[one]}
          </button>
        ))}
      </div>
      {campaign && part !== 'inventory' && (
        <RollOptions choice={rolls.choice} onChange={rolls.setChoice} campaign={campaign} />
      )}
      {!kit &&
        (compendium.failed ? (
          <LoadError message={copy.errors['server-error']} onRetry={compendium.retry} />
        ) : (
          <Loading />
        ))}

      {part === 'sheet' && (
        <>
          {campaign && (
            <HitPoints health={{ ...state, maximum: sheet.maxHitPoints }} onChange={onHitPoints} />
          )}
          <div className="sheet-growth">
            {campaign && (
              <button type="button" className="button" onClick={() => setDialog('rest')}>
                <MoonStar aria-hidden />
                {text.longRest}
              </button>
            )}
            {sheet.level < LEVEL_MAX && (
              <button type="button" className="button" onClick={() => setDialog('level')}>
                <ChevronsUp aria-hidden />
                {copy.levelUp.open(sheet.level + 1)}
              </button>
            )}
            {canSave && <SaveCharacter character={character} />}
          </div>
          <dl className="sheet-facts">
            {!campaign && (
              <div>
                <dt>{copy.atHome.hitPoints}</dt>
                <dd>{sheet.maxHitPoints}</dd>
              </div>
            )}
            <div>
              <dt>{text.armorClass}</dt>
              <dd>{kit ? armorClassOf(sheet, kit.items).total : '…'}</dd>
            </div>
            <div>
              <dt>{text.speed}</dt>
              <dd>{formatDistance(sheet.speed)}</dd>
            </div>
            <div>
              <dt>{text.proficiency}</dt>
              <dd>{signed(proficiencyBonus(sheet))}</dd>
            </div>
            <div>
              <dt>{text.passivePerception}</dt>
              <dd>{passivePerception(sheet)}</dd>
            </div>
          </dl>
          {kit && <ArmorParts sheet={sheet} kit={kit} />}
          <button {...roll({ kind: 'initiative' })} className="roll-row">
            <span>{text.initiative}</span>
            <strong>{signed(initiativeModifier(sheet))}</strong>
          </button>

          {kit && <Attacks sheet={sheet} kit={kit} connected={connected} onCheck={check} />}

          <section aria-label={text.abilities}>
            <h4>{text.abilities}</h4>
            <ul className="abilities">
              {ABILITIES.map((ability) => {
                const trained = sheet.saves.includes(ability);
                return (
                  <li key={ability}>
                    <button {...roll({ kind: 'ability', ability })} className="ability">
                      <span>{abilityNames[ability]}</span>
                      <strong>{signed(abilityModifier(sheet, ability))}</strong>
                      <span className="muted">{sheet.abilities[ability]}</span>
                    </button>
                    <button
                      {...roll({ kind: 'save', ability })}
                      className={trained ? 'save trained' : 'save'}
                      aria-label={`${text.save}: ${abilityNames[ability]} ${signed(saveModifier(sheet, ability))}${trained ? `, ${text.proficient}` : ''}`}
                    >
                      <span>{text.save}</span>
                      <strong>{signed(saveModifier(sheet, ability))}</strong>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-label={text.skills}>
            <h4>{text.skills}</h4>
            <ul className="skills">
              {SKILLS_BY_NAME.map((skill) => {
                const training = sheet.skills[skill];
                return (
                  <li key={skill}>
                    <button
                      {...roll({ kind: 'skill', skill })}
                      className={training ? `roll-row trained trained-${training}` : 'roll-row'}
                    >
                      <span>
                        {skillNames[skill]}
                        {training && <span className="visually-hidden">, {text[training]}</span>}
                      </span>
                      <strong>{signed(skillModifier(sheet, skill))}</strong>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          {sheet.appearance && (
            <section aria-label={text.appearance}>
              <h4>{text.appearance}</h4>
              <p className="sheet-notes">{sheet.appearance}</p>
            </section>
          )}
          {sheet.notes && (
            <section aria-label={text.notes}>
              <h4>{text.notes}</h4>
              <p className="sheet-notes">{sheet.notes}</p>
            </section>
          )}
        </>
      )}
      {part === 'inventory' && kit && (
        <Inventory
          character={character}
          kit={kit}
          pictureOf={compendium.pictureOfHeld}
          lastId={lastId}
          onOpen={setOpenId}
          onGrab={onGrab}
          onEquip={(itemId, equipped) =>
            change({ kind: 'change-item', id: itemId, to: { equipped } })
          }
          onCoins={(coins) => onChange({ kind: 'coins', coins })}
          onShareCoins={onShareCoins}
          onFind={() => onFind('items')}
          onWrite={() => setDialog('item')}
        />
      )}
      {part === 'spells' && kit && (
        <Spellbook
          sheet={sheet}
          state={state}
          kit={kit}
          lastId={lastId}
          onOpen={setOpenId}
          onPrepare={(spellId, prepared) =>
            change({ kind: 'change-spell', id: spellId, to: { prepared } })
          }
          onSlots={campaign && ((level, used) => change({ kind: 'slots', level, used }))}
          onFind={() => onFind('spells')}
          onWrite={() => setDialog('spell')}
        />
      )}
      {dialogs}
    </div>
  );
}

/** What the armor class is made of, when it is more than the number of the sheet. */
function ArmorParts({ sheet, kit }: { readonly sheet: Sheet; readonly kit: Kit }) {
  const { parts } = armorClassOf(sheet, kit.items);
  if (parts.length === 1 && parts[0]?.name === null) return null;
  return (
    <p className="muted sheet-note">
      {text.armorClass}:{' '}
      {parts
        .map(({ name, value }, index) =>
          index === 0
            ? `${name ?? text.unarmored} ${value}`
            : `${name ?? text.otherBonus} ${signed(value)}`,
        )
        .join(', ')}
    </p>
  );
}

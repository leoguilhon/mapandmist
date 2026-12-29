import { CREATURE_TYPES, HIT_POINTS_MAX } from '@app/dnd5e';
import {
  faceOf,
  followLook,
  INITIATIVE_BONUS_MAX,
  ITEM_SYMBOLS,
  TOKEN_COLORS,
  TOKEN_NAME_MAX,
  TOKEN_SIZES,
  type CampaignDetail,
  type Character,
  type Token,
  type TokenInput,
} from '@app/shared';
import { ImageUp, Undo2, X } from 'lucide-react';
import { useId, useState } from 'react';
import { api } from '../api.js';
import { copy } from '../copy.js';
import { GameSymbol } from '../symbols/GameSymbol.js';
import { Dialog } from '../ui/Dialog.js';
import { Field } from '../ui/Field.js';
import { NumberInput } from '../ui/NumberInput.js';
import { OptionalNumberInput } from '../ui/OptionalNumberInput.js';
import { SquareImageInput } from '../ui/SquareImageInput.js';
import { useObjectUrl } from '../ui/use-object-url.js';
import { useSubmit } from '../ui/use-submit.js';
import { inputOf } from './health.js';
import { TokenDisc } from './TokenDisc.js';

const text = copy.tokenForm;
const SYMBOL_NAMES = { ...copy.creatureTypes, ...copy.items.categories, ...copy.items.symbols };

/** A new picture, the one of its creature or item, none anymore, or undefined to keep things as they are. */
export type PictureChange = File | 'original' | null | undefined;

interface TokenFormProps {
  /** The token to edit; a new one when left out. */
  readonly token: Token | undefined;
  readonly members: CampaignDetail['members'];
  readonly characters: readonly Character[];
  /** The name of the creature the token is, if it is one. */
  readonly creatureName: string | undefined;
  /** What a creature looks like. */
  readonly pictureOf: (creatureId: string) => string | undefined;
  /** What the item looks like that the token is, if it is one. */
  readonly itemPicture: string | undefined;
  /** An item with something in it keeps holding others. */
  readonly holdsSomething: boolean;
  readonly onSave: (input: TokenInput, picture: PictureChange) => Promise<void>;
  readonly onClose: () => void;
}

const NEW_TOKEN: TokenInput = {
  name: '',
  size: 1,
  color: TOKEN_COLORS[0],
  symbol: null,
  ownerId: null,
  hidden: false,
  characterId: null,
  creatureId: null,
  maxHitPoints: null,
  initiativeBonus: 0,
  takeable: null,
  holds: false,
};

export function TokenForm({
  token,
  members,
  characters,
  creatureName,
  pictureOf,
  itemPicture,
  holdsSomething,
  onSave,
  onClose,
}: TokenFormProps) {
  const [input, setInput] = useState<TokenInput>(() => (token ? inputOf(token) : NEW_TOKEN));
  const [picture, setPicture] = useState<PictureChange>();
  const preview = useObjectUrl(picture instanceof File ? picture : undefined);
  const { busy, error, submit } = useSubmit();
  const hintId = useId();
  const change = (changes: Partial<TokenInput>) => setInput({ ...input, ...changes });
  const sheetOf = (id: string | null | undefined) => characters.find((one) => one.id === id);
  const isItem = input.takeable !== null;
  const lookOf = ({ characterId, creatureId }: Pick<TokenInput, 'characterId' | 'creatureId'>) => {
    if (isItem) return itemPicture ?? null;
    return creatureId === null ? faceOf(sheetOf(characterId)) : (pictureOf(creatureId) ?? null);
  };
  const look = lookOf(input);
  const isSame = token?.characterId === input.characterId && token?.creatureId === input.creatureId;
  /** Without a picture a character still has a face; a creature or an item is only a symbol. */
  const hasOriginal = isItem || input.creatureId !== null;
  const bare = hasOriginal ? null : look;
  const kept =
    picture === 'original'
      ? look
      : picture === null
        ? bare
        : token && isSame
          ? token.imageId
          : followLook(token?.imageId ?? null, token ? lookOf(token) : null, look);
  const shown = preview ?? api.tokenPicture({ imageId: kept });
  /** A sheet also says whose token it is, and what to call it while it has no name. */
  function chooseSheet(id: string | null) {
    if (picture === 'original') setPicture(undefined);
    const character = sheetOf(id);
    if (!character) return change({ characterId: null, creatureId: id });
    change({
      characterId: id,
      creatureId: null,
      // The sheet has them.
      maxHitPoints: null,
      name: input.name.trim() ? input.name : character.name.slice(0, TOKEN_NAME_MAX),
      ownerId: character.ownerId ?? input.ownerId,
    });
  }

  return (
    <Dialog title={token ? text.editTitle : text.createTitle} onClose={onClose}>
      <form
        className="form"
        onSubmit={(event) => {
          event.preventDefault();
          void submit(() => onSave(input, picture));
        }}
      >
        <div className="token-picture">
          <TokenDisc
            className="token-large"
            name={input.name}
            color={input.color}
            symbol={input.symbol}
            picture={shown}
            isItem={isItem}
          />
          <div className="token-picture-actions">
            <SquareImageInput describedBy={hintId} onFile={setPicture}>
              <ImageUp aria-hidden />
              {text.chooseImage}
            </SquareImageInput>
            {(preview ?? kept !== bare) && (
              <button type="button" className="button" onClick={() => setPicture(null)}>
                <X aria-hidden />
                {text.removeImage}
              </button>
            )}
            {hasOriginal && look && (preview ?? kept !== look) && (
              <button type="button" className="button" onClick={() => setPicture('original')}>
                <Undo2 aria-hidden />
                {isItem ? text.itemImage : text.creatureImage}
              </button>
            )}
            <p id={hintId} className="field-hint">
              {isItem ? text.itemHint : text.imageHint}
            </p>
          </div>
        </div>
        <Field label={text.name}>
          {(control) => (
            <input
              {...control}
              data-autofocus
              autoComplete="off"
              required
              pattern=".*\S.*"
              maxLength={TOKEN_NAME_MAX}
              placeholder={text.namePlaceholder}
              value={input.name}
              onChange={(event) => change({ name: event.target.value })}
            />
          )}
        </Field>
        <div className="field-pair">
          <Field label={text.size}>
            {(control) => (
              <select
                {...control}
                value={input.size}
                onChange={(event) =>
                  change({ size: TOKEN_SIZES[event.target.selectedIndex] ?? input.size })
                }
              >
                {TOKEN_SIZES.map((size) => (
                  <option key={size} value={size}>
                    {(isItem ? text.itemSizes : text.sizes)[size]}
                  </option>
                ))}
              </select>
            )}
          </Field>
          {!isItem && (
            <Field label={text.owner} hint={text.ownerHint}>
              {(control) => (
                <select
                  {...control}
                  value={input.ownerId ?? ''}
                  onChange={(event) => change({ ownerId: event.target.value || null })}
                >
                  <option value="">{text.onlyGameMaster}</option>
                  {members
                    .filter(({ role, userId }) => role === 'player' || userId === input.ownerId)
                    .map(({ userId, displayName }) => (
                      <option key={userId} value={userId}>
                        {displayName}
                      </option>
                    ))}
                </select>
              )}
            </Field>
          )}
        </div>
        {!isItem && (
          <div className="field-pair">
            <Field label={text.character} hint={text.characterHint}>
              {(control) => (
                <select
                  {...control}
                  value={input.characterId ?? input.creatureId ?? ''}
                  onChange={(event) => chooseSheet(event.target.value || null)}
                >
                  <option value="">{text.noCharacter}</option>
                  {token?.creatureId && (
                    <option value={token.creatureId}>
                      {text.fromBestiary(creatureName ?? token.name)}
                    </option>
                  )}
                  {characters.map(({ id, name }) => (
                    <option key={id} value={id}>
                      {name}
                    </option>
                  ))}
                </select>
              )}
            </Field>
            {input.characterId === null && (
              <Field label={text.maxHitPoints} hint={text.maxHitPointsHint}>
                {(control) => (
                  <OptionalNumberInput
                    {...control}
                    inputMode="numeric"
                    min={1}
                    max={HIT_POINTS_MAX}
                    value={input.maxHitPoints}
                    onValue={(maxHitPoints) => change({ maxHitPoints })}
                  />
                )}
              </Field>
            )}
            {input.characterId === null && input.creatureId === null && (
              <Field label={text.initiativeBonus}>
                {(control) => (
                  <NumberInput
                    {...control}
                    inputMode="text"
                    min={-INITIATIVE_BONUS_MAX}
                    max={INITIATIVE_BONUS_MAX}
                    step={1}
                    value={input.initiativeBonus}
                    onValue={(initiativeBonus) => change({ initiativeBonus })}
                  />
                )}
              </Field>
            )}
          </div>
        )}
        <fieldset className="swatches">
          <legend>{text.color}</legend>
          {TOKEN_COLORS.map((color) => (
            <label key={color} title={text.colors[color]} style={{ color }}>
              <input
                type="radio"
                name="color"
                aria-label={text.colors[color]}
                checked={color === input.color}
                onChange={() => change({ color })}
              />
            </label>
          ))}
        </fieldset>
        {!shown && (
          <fieldset className="choices symbol-choices">
            <legend>{text.symbol}</legend>
            {[null, ...(isItem ? ITEM_SYMBOLS : CREATURE_TYPES)].map((symbol) => {
              const label = symbol ? SYMBOL_NAMES[symbol] : text.initial;
              return (
                <label key={symbol} title={label}>
                  <input
                    type="radio"
                    name="symbol"
                    aria-label={label}
                    checked={symbol === input.symbol}
                    onChange={() => change({ symbol })}
                  />
                  {symbol ? (
                    <GameSymbol name={symbol} />
                  ) : (
                    <span aria-hidden>{[...input.name.trim()][0]?.toUpperCase() ?? 'A'}</span>
                  )}
                </label>
              );
            })}
          </fieldset>
        )}
        {input.takeable !== null && (
          <label className="check">
            <input
              type="checkbox"
              checked={input.takeable}
              onChange={(event) => change({ takeable: event.target.checked })}
            />
            {input.holds ? text.openable : text.takeable}
          </label>
        )}
        {/* Nothing holds others while it lies in something itself. */}
        {isItem && !token?.insideId && (
          <label className="check">
            <input
              type="checkbox"
              checked={input.holds}
              disabled={holdsSomething}
              onChange={(event) => change({ holds: event.target.checked })}
            />
            {text.holds}
          </label>
        )}
        <label className="check">
          <input
            type="checkbox"
            checked={input.hidden}
            onChange={(event) => change({ hidden: event.target.checked })}
          />
          {text.hidden}
        </label>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <div className="form-actions">
          <button type="button" className="button" onClick={onClose}>
            {copy.common.cancel}
          </button>
          <button type="submit" className="button button-primary" disabled={busy}>
            {token ? text.save : text.create}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

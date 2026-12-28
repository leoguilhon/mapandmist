import { hasCoins } from '@app/dnd5e';
import type { TakenPart, Token } from '@app/shared';
import { Backpack, Coins, EyeOff, Hand, HandCoins, PackageOpen, Package, Plus } from 'lucide-react';
import { formatPurse } from '../compendium/describe.js';
import { copy } from '../copy.js';
import { ToolButton } from '../ui/ToolButton.js';
import { lookOf, TokenDisc } from './TokenDisc.js';

const text = copy.container;

/** What the game master does with it besides handing it out. */
export interface ContainerActions {
  readonly onOpen: (open: boolean) => void;
  /** Selects one of the things inside. */
  readonly onSelect: (tokenId: string) => void;
  /** Looks for something more to put in it. */
  readonly onFill: () => void;
}

interface ContainerViewProps {
  readonly container: Token;
  readonly contents: readonly Token[];
  /** Undefined while nobody could receive anything. */
  readonly onTake: ((token: Token, part: TakenPart) => void) | undefined;
  /** Undefined while there is nobody to share coins with. */
  readonly onShare: (() => void) | undefined;
  /** Only for the game master, who has the coins above, where they can change them. */
  readonly actions?: ContainerActions;
}

/** What is in a chest or something like it, to take one by one or all at once. */
export function ContainerView({
  container,
  contents,
  onTake,
  onShare,
  actions,
}: ContainerViewProps) {
  const { coins, open, takeable } = container;
  const state = open ? text.opened : takeable ? text.closed : text.locked;
  const purse = coins && hasCoins(coins) ? coins : undefined;
  const isEmpty = contents.length === 0 && !purse;
  const canTakeAll =
    purse !== undefined || contents.some((token) => !token.hidden && token.takeable);
  return (
    <section className="container-view" aria-label={text.inside}>
      {actions && (
        <div className="container-state">
          <span className="muted">{state}</span>
          <button type="button" className="button" onClick={() => actions.onOpen(!open)}>
            {open ? <Package aria-hidden /> : <PackageOpen aria-hidden />}
            {open ? copy.tokens.close : copy.tokens.open}
          </button>
        </div>
      )}
      <h4>{text.inside}</h4>
      {isEmpty && <p className="muted">{text.empty}</p>}
      <ul className="token-list">
        {purse && !actions && (
          <li className="container-row">
            <span className="token-row">
              <Coins className="container-coins" aria-hidden />
              <span className="token-row-name">{formatPurse(purse)}</span>
            </span>
            {onShare && (
              <ToolButton
                icon={HandCoins}
                label={copy.inventory.shareCoins}
                disabled={!onTake}
                onClick={onShare}
              />
            )}
            <ToolButton
              icon={Hand}
              label={text.takeCoins}
              disabled={!onTake}
              onClick={() => onTake?.(container, 'coins')}
            />
          </li>
        )}
        {contents.map((token) => (
          <li key={token.id} className="container-row">
            {actions ? (
              <button
                type="button"
                className="token-row"
                onClick={() => actions.onSelect(token.id)}
              >
                <Thing token={token} />
              </button>
            ) : (
              <span className="token-row">
                <Thing token={token} />
              </span>
            )}
            {(actions ?? token.takeable) && (
              <ToolButton
                icon={actions ? Backpack : Hand}
                label={actions ? text.giveOne(token.name) : text.takeOne(token.name)}
                disabled={!onTake}
                onClick={() => onTake?.(token, 'item')}
              />
            )}
          </li>
        ))}
      </ul>
      <div className="sheet-actions">
        {actions && (
          <button type="button" className="button" onClick={actions.onFill}>
            <Plus aria-hidden />
            {text.fill}
          </button>
        )}
        {canTakeAll && (
          <button
            type="button"
            className={actions ? 'button' : 'button button-primary'}
            disabled={!onTake}
            onClick={() => onTake?.(container, 'contents')}
          >
            {actions ? <Backpack aria-hidden /> : <Hand aria-hidden />}
            {actions ? text.giveAll : text.takeAll}
          </button>
        )}
      </div>
    </section>
  );
}

function Thing({ token }: { readonly token: Token }) {
  return (
    <>
      <TokenDisc {...lookOf(token)} />
      <span className="token-row-name">{token.name}</span>
      {token.hidden && <EyeOff aria-label={copy.board.hiddenMark} />}
    </>
  );
}

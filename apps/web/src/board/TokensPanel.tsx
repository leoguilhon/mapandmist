import type { Token } from '@app/shared';
import { EyeOff, Plus } from 'lucide-react';
import { useAccount } from '../account/account-context.js';
import { copy } from '../copy.js';
import { lookOf, TokenDisc } from './TokenDisc.js';

const text = copy.tokens;

interface TokensPanelProps {
  readonly tokens: readonly Token[];
  readonly selectedId: string | undefined;
  readonly onSelect: (tokenId: string) => void;
  /** Only the game master creates tokens. */
  readonly onCreate: (() => void) | undefined;
}

/** Every token on the map, to find one and to select it without a pointer. */
export function TokensPanel({ tokens, selectedId, onSelect, onCreate }: TokensPanelProps) {
  const account = useAccount();
  return (
    <>
      {onCreate && (
        <button type="button" className="button button-primary" onClick={onCreate}>
          <Plus aria-hidden />
          {text.create}
        </button>
      )}
      {tokens.length === 0 && <p className="muted">{text.empty}</p>}
      <ul className="token-list">
        {tokens.map((token) => (
          <li key={token.id}>
            <button
              type="button"
              className="token-row"
              aria-pressed={token.id === selectedId}
              onClick={() => onSelect(token.id)}
            >
              <TokenDisc {...lookOf(token)} />
              <span className="token-row-name">{token.name}</span>
              {token.ownerId === account.id && <span className="token-yours">{text.yours}</span>}
              {token.hidden && <EyeOff aria-label={copy.board.hiddenMark} />}
            </button>
          </li>
        ))}
      </ul>
      {tokens.length > 0 && <p className="field-hint token-hint">{text.hint}</p>}
    </>
  );
}

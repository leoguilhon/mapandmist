import { api } from '../api.js';
import { GameSymbol } from './GameSymbol.js';
import type { SymbolName } from './shapes.js';

interface EmblemProps {
  /** Each kind has its color. */
  readonly kind: 'creature' | 'item' | 'spell';
  readonly symbol: SymbolName;
  readonly imageId?: string | undefined;
}

/** What something looks like, beside its name: its picture or, without one, its symbol. */
export function Emblem({ kind, symbol, imageId }: EmblemProps) {
  return (
    <span className={`emblem emblem-${kind}`} aria-hidden>
      {imageId ? (
        <img src={api.smallImageUrl(imageId)} alt="" loading="lazy" />
      ) : (
        <GameSymbol name={symbol} />
      )}
    </span>
  );
}

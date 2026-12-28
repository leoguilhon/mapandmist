import type { Token } from '@app/shared';
import { api } from '../api.js';
import { GameSymbol } from '../symbols/GameSymbol.js';

type TokenDiscProps = Pick<Token, 'name' | 'color' | 'symbol'> & {
  readonly picture: string | undefined;
  /** Items have corners, so nobody takes them for a creature. */
  readonly isItem?: boolean;
  readonly className?: string;
};

/** A token as it looks on the map, for lists and forms. */
export function TokenDisc({
  name,
  color,
  symbol,
  picture,
  isItem = false,
  className = '',
}: TokenDiscProps) {
  return (
    <span
      className={`token ${isItem ? 'token-item' : ''} ${className}`}
      style={{ borderColor: color }}
      aria-hidden
    >
      {picture ? (
        <img src={picture} alt="" />
      ) : symbol ? (
        <GameSymbol name={symbol} />
      ) : (
        [...name.trim()][0]?.toUpperCase()
      )}
    </span>
  );
}

/** What of a token on the map its disc shows. */
export const lookOf = (token: Token) => ({
  ...{ name: token.name, color: token.color, symbol: token.symbol },
  ...{ picture: api.tokenPicture(token), isItem: token.takeable !== null },
});

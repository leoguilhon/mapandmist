import { SHAPES, SOFT, SYMBOL_SIDE, type SymbolName } from './shapes.js';

const MIDDLE = SYMBOL_SIDE / 2;

/** A symbol in the color of the text around it. It says nothing the text does not. */
export function GameSymbol({ name }: { readonly name: SymbolName }) {
  return (
    <svg className="game-symbol" viewBox={`0 0 ${SYMBOL_SIDE} ${SYMBOL_SIDE}`} aria-hidden>
      {SHAPES[name].map(({ d, soft, line, turn }, index) => (
        <path
          key={index}
          d={d}
          opacity={soft ? SOFT : undefined}
          transform={turn ? `rotate(${turn} ${MIDDLE} ${MIDDLE})` : undefined}
          {...(line
            ? { className: 'game-symbol-line', strokeWidth: line }
            : { fillRule: 'evenodd' })}
        />
      ))}
    </svg>
  );
}

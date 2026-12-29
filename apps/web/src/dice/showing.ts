import type { Quaternion } from 'three';
import { solidOf, turnToShow } from './solids.js';
import { placeOf, type Piece } from './throw.js';

/**
 * How each die is turned from the start, so that it ends with the number of the server on top.
 * The throw itself stays as it was: the die has the same shape either way.
 */
export function showing(
  pieces: readonly Piece[],
  liesOn: readonly number[],
  rolled: readonly { readonly value: number }[],
): readonly Quaternion[] {
  return pieces.map((piece, index) =>
    turnToShow(solidOf(piece.kind), liesOn[index]!, placeOf(piece, rolled[piece.die]!.value)),
  );
}

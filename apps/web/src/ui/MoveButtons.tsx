import { ArrowDown, ArrowUp } from 'lucide-react';
import { copy } from '../copy.js';
import type { Step } from './swap.js';
import { ToolButton } from './ToolButton.js';

interface MoveButtonsProps<Order> {
  /** Of what they move. */
  readonly name: string;
  /** The order after a step; undefined at the end of the way. */
  readonly move: (step: Step) => Order | undefined;
  readonly onMove: (order: Order) => void;
}

/** Two arrows that move something in a list one place up or down. */
export function MoveButtons<Order>({ name, move, onMove }: MoveButtonsProps<Order>) {
  const [up, down] = [move(-1), move(1)];
  return (
    <>
      <ToolButton
        icon={ArrowUp}
        label={copy.common.moveUp(name)}
        disabled={!up}
        onClick={() => up && onMove(up)}
      />
      <ToolButton
        icon={ArrowDown}
        label={copy.common.moveDown(name)}
        disabled={!down}
        onClick={() => down && onMove(down)}
      />
    </>
  );
}

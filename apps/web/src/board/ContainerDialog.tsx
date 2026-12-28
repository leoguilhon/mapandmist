import type { Token } from '@app/shared';
import { copy } from '../copy.js';
import { Dialog } from '../ui/Dialog.js';
import { lookOf, TokenDisc } from './TokenDisc.js';

interface ContainerDialogProps {
  readonly itemName: string;
  readonly containers: readonly Token[];
  readonly onChoose: (container: Token) => void;
  readonly onClose: () => void;
}

/** What an item of the map goes into, when there is more than one chest or the like. */
export function ContainerDialog({ itemName, containers, onChoose, onClose }: ContainerDialogProps) {
  return (
    <Dialog title={copy.tokens.whereTo(itemName)} onClose={onClose}>
      <ul className="token-list">
        {containers.map((container) => (
          <li key={container.id}>
            <button type="button" className="token-row" onClick={() => onChoose(container)}>
              <TokenDisc {...lookOf(container)} />
              <span className="token-row-name">{container.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}

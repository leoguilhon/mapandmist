import type { Board, CombatMessage } from '@app/shared';
import { Swords } from 'lucide-react';
import { useAccount } from '../account/account-context.js';
import { copy } from '../copy.js';

const text = copy.combat;

interface TurnNoticeProps {
  readonly board: Board;
  readonly isGameMaster: boolean;
  readonly connected: boolean;
  readonly onAct: (request: CombatMessage) => void;
}

/** Over the map during a fight: whose turn it is, and what this person has to do. */
export function TurnNotice({
  board: { tokens, combat },
  isGameMaster,
  connected,
  onAct,
}: TurnNoticeProps) {
  const account = useAccount();
  if (!combat) return null;
  const { round, turn, combatants } = combat;
  const find = (tokenId: string | null) => tokens.find(({ id }) => id === tokenId);
  const isMine = (tokenId: string | null) => find(tokenId)?.ownerId === account.id;
  const unrolled = combatants.find(
    ({ tokenId, initiative }) => initiative === null && isMine(tokenId),
  );
  const current = find(turn);
  return (
    <>
      {unrolled && (
        <p className="table-notice table-notice-turn" role="status">
          <Swords aria-hidden />
          <span className="turn-text">{text.rollPrompt(find(unrolled.tokenId)?.name ?? '')}</span>
          <button
            type="button"
            className="button button-primary"
            disabled={!connected}
            onClick={() => onAct({ kind: 'roll', tokenId: unrolled.tokenId })}
          >
            {text.roll}
          </button>
        </p>
      )}
      {round > 0 && (
        <p className="table-notice table-notice-turn" role="status">
          <Swords aria-hidden />
          <span className="turn-text">
            <span className="muted">{text.round(round)}</span>
            <strong>
              {!current
                ? text.unseenTurn
                : isMine(turn)
                  ? text.yourTurn(current.name)
                  : text.turnOf(current.name)}
            </strong>
          </span>
          {turn && (isGameMaster || isMine(turn)) && (
            <button
              type="button"
              className="button button-primary"
              disabled={!connected}
              onClick={() => onAct({ kind: 'next', turn })}
            >
              {isGameMaster ? text.next : text.endTurn}
            </button>
          )}
        </p>
      )}
    </>
  );
}

import type { Health } from '@app/dnd5e';
import {
  INITIATIVE_MAX,
  upNext,
  type Board,
  type Combat,
  type Combatant,
  type CombatMessage,
  type Token,
} from '@app/shared';
import { ChevronRight, Dices, EyeOff, HeartPulse, Play, Plus, Skull, Undo2, X } from 'lucide-react';
import { useAccount } from '../account/account-context.js';
import { lookOf, TokenDisc } from '../board/TokenDisc.js';
import { copy } from '../copy.js';
import { locale } from '../language.js';
import { ToolButton } from '../ui/ToolButton.js';

const text = copy.combat;
const initiatives = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });

interface CombatPanelProps {
  readonly board: Board;
  readonly isGameMaster: boolean;
  readonly connected: boolean;
  readonly onAct: (request: CombatMessage) => void;
  /** The hit points of a token, where this person knows them. */
  readonly healthOf: (token: Token) => Health | undefined;
  /** Shows a token on the map. */
  readonly onFind: (tokenId: string) => void;
  /** Ending a fight erases the order, so it is confirmed first. */
  readonly onEnd: () => void;
}

/** The order of the turns; the game master also prepares and runs the fight here. */
export function CombatPanel({
  board: { tokens, combat },
  isGameMaster,
  connected,
  onAct,
  healthOf,
  onFind,
  onEnd,
}: CombatPanelProps) {
  const fighting = new Set(combat?.combatants.map(({ tokenId }) => tokenId));
  // Items do not fight.
  const fighters = tokens.filter(({ takeable }) => takeable === null);
  const outside = isGameMaster ? fighters.filter(({ id }) => !fighting.has(id)) : [];
  return (
    <>
      {!combat && (
        <p className="muted">
          {!isGameMaster ? text.none : fighters.length > 0 ? text.prepare : text.noTokens}
        </p>
      )}
      {combat && (
        <>
          <p className="combat-round">
            {combat.round > 0 ? text.round(combat.round) : text.preparing}
          </p>
          {isGameMaster && (
            <CombatControls combat={combat} tokens={tokens} connected={connected} onAct={onAct} />
          )}
          <ol className="combatants" aria-label={text.order}>
            {combat.combatants.map((combatant) => {
              const token = tokens.find(({ id }) => id === combatant.tokenId);
              return (
                token && (
                  <CombatantRow
                    key={token.id}
                    combatant={combatant}
                    token={token}
                    turn={
                      combat.turn === token.id
                        ? 'now'
                        : upNext(combat) === token.id
                          ? 'next'
                          : undefined
                    }
                    hasStarted={combat.round > 0}
                    isGameMaster={isGameMaster}
                    connected={connected}
                    health={healthOf(token)}
                    onAct={onAct}
                    onFind={() => onFind(token.id)}
                  />
                )
              );
            })}
          </ol>
          {isGameMaster && <p className="field-hint">{text.tieHint}</p>}
        </>
      )}
      {outside.length > 0 && (
        <section className="combat-outside" aria-label={text.outside}>
          <header>
            {combat && <h3>{text.outside}</h3>}
            <button
              type="button"
              className={combat ? 'button' : 'button button-primary'}
              disabled={!connected}
              onClick={() => onAct({ kind: 'add', tokenIds: outside.map(({ id }) => id) })}
            >
              {text.addAll}
            </button>
          </header>
          <ul className="combatants">
            {outside.map((token) => (
              <li key={token.id} className="combatant">
                <TokenName token={token} onFind={() => onFind(token.id)} />
                <ToolButton
                  icon={Plus}
                  label={text.add(token.name)}
                  disabled={!connected}
                  onClick={() => onAct({ kind: 'add', tokenIds: [token.id] })}
                />
              </li>
            ))}
          </ul>
        </section>
      )}
      {isGameMaster && combat && (
        <button type="button" className="button button-danger" onClick={onEnd}>
          {text.end}
        </button>
      )}
    </>
  );
}

interface CombatControlsProps {
  readonly combat: Combat;
  readonly tokens: readonly Token[];
  readonly connected: boolean;
  readonly onAct: (request: CombatMessage) => void;
}

function CombatControls({ combat, tokens, connected, onAct }: CombatControlsProps) {
  const { round, turn, combatants } = combat;
  const canRoll = combatants.some(
    ({ tokenId, initiative }) =>
      initiative === null && !tokens.find(({ id }) => id === tokenId)?.ownerId,
  );
  return (
    <div className="combat-controls">
      {canRoll && (
        <button
          type="button"
          className="button"
          disabled={!connected}
          onClick={() => onAct({ kind: 'roll', tokenId: null })}
        >
          <Dices aria-hidden />
          {text.rollAll}
        </button>
      )}
      {round === 0 && (
        <button
          type="button"
          className="button button-primary"
          disabled={!connected}
          onClick={() => onAct({ kind: 'start' })}
        >
          <Play aria-hidden />
          {text.start}
        </button>
      )}
      {turn && (
        <>
          <button
            type="button"
            className="button button-primary"
            disabled={!connected}
            onClick={() => onAct({ kind: 'next', turn })}
          >
            {text.next}
            <ChevronRight aria-hidden />
          </button>
          <ToolButton
            icon={Undo2}
            label={text.previous}
            disabled={!connected}
            onClick={() => onAct({ kind: 'previous', turn })}
          />
        </>
      )}
    </div>
  );
}

interface CombatantRowProps {
  readonly combatant: Combatant;
  readonly token: Token;
  readonly turn: 'now' | 'next' | undefined;
  readonly hasStarted: boolean;
  readonly isGameMaster: boolean;
  readonly connected: boolean;
  readonly health: Health | undefined;
  readonly onAct: (request: CombatMessage) => void;
  readonly onFind: () => void;
}

function CombatantRow({
  combatant: { tokenId, initiative, defeated },
  token,
  turn,
  hasStarted,
  isGameMaster,
  connected,
  health,
  onAct,
  onFind,
}: CombatantRowProps) {
  const account = useAccount();
  const { name } = token;
  const mayRoll = isGameMaster || token.ownerId === account.id;
  const state = defeated
    ? text.defeated
    : turn === 'now'
      ? text.now
      : turn === 'next'
        ? text.upNext
        : undefined;
  const life = health && copy.tokens.shortHealth(health.hitPoints, health.maximum);
  const note = [life, state].filter(Boolean).join(' · ');
  return (
    <li
      className={defeated ? 'combatant combatant-defeated' : 'combatant'}
      aria-current={turn === 'now' ? 'step' : undefined}
    >
      {isGameMaster ? (
        <InitiativeInput
          // Shows what the server has whenever that changes.
          key={initiative}
          label={text.initiativeOf(name)}
          value={initiative}
          disabled={!connected}
          onValue={(value) => onAct({ kind: 'set', tokenId, initiative: value })}
        />
      ) : (
        <strong className="combatant-initiative">
          {initiative === null ? (
            <span title={text.notRolled}>–</span>
          ) : (
            initiatives.format(initiative)
          )}
        </strong>
      )}
      <TokenName token={token} note={note} onFind={onFind} />
      {initiative === null && mayRoll && (
        <ToolButton
          icon={Dices}
          label={text.rollFor(name)}
          disabled={!connected}
          onClick={() => onAct({ kind: 'roll', tokenId })}
        />
      )}
      {isGameMaster && initiative !== null && hasStarted && (
        <ToolButton
          icon={defeated ? HeartPulse : Skull}
          label={defeated ? text.recover(name) : text.defeat(name)}
          disabled={!connected}
          onClick={() => onAct({ kind: 'defeat', tokenId, defeated: !defeated })}
        />
      )}
      {isGameMaster && (
        <ToolButton
          icon={X}
          label={text.remove(name)}
          disabled={!connected}
          onClick={() => onAct({ kind: 'remove', tokenId })}
        />
      )}
    </li>
  );
}

interface TokenNameProps {
  readonly token: Token;
  readonly note?: string | undefined;
  readonly onFind: () => void;
}

/** A token by its picture and name; choosing it shows it on the map. */
function TokenName({ token, note, onFind }: TokenNameProps) {
  const account = useAccount();
  return (
    <button type="button" className="combatant-token" onClick={onFind}>
      <TokenDisc {...lookOf(token)} />
      <span className="combatant-name">
        <span>{token.name}</span>
        {(note || token.ownerId === account.id) && (
          <small>
            {[token.ownerId === account.id && copy.tokens.yours, note].filter(Boolean).join(' · ')}
          </small>
        )}
      </span>
      {token.hidden && <EyeOff aria-label={copy.board.hiddenMark} />}
    </button>
  );
}

interface InitiativeInputProps {
  readonly label: string;
  readonly value: number | null;
  readonly disabled: boolean;
  readonly onValue: (value: number | null) => void;
}

/** Changes the order only when the number is complete, not while it is typed. */
function InitiativeInput({ label, value, disabled, onValue }: InitiativeInputProps) {
  return (
    <input
      className="combatant-initiative"
      type="number"
      inputMode="decimal"
      step="any"
      min={-INITIATIVE_MAX}
      max={INITIATIVE_MAX}
      placeholder="–"
      aria-label={label}
      title={label}
      disabled={disabled}
      defaultValue={value ?? ''}
      onFocus={(event) => event.target.select()}
      onKeyDown={(event) => {
        if (event.key === 'Enter') event.currentTarget.blur();
      }}
      onBlur={({ target }) => {
        const typed = target.value === '' ? null : target.valueAsNumber;
        // Half a number, or one out of bounds, is not an initiative.
        if (!target.validity.valid) target.value = value === null ? '' : String(value);
        else if (typed !== value) onValue(typed);
      }}
    />
  );
}

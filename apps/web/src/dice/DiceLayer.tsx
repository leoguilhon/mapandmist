import type { DiceThrow, ThrownRoll } from '@app/shared';
import { Dices, Lock, X } from 'lucide-react';
import {
  useEffect,
  useEffectEvent,
  useImperativeHandle,
  useRef,
  useState,
  type PointerEvent,
  type Ref,
} from 'react';
import { copy } from '../copy.js';
import type { DiceView } from './dice-view.js';
import type { Hand } from './use-hand.js';

const text = copy.dice;
/** A roll does not wait longer than this for the dice to be fetched. */
const LOADING_MS = 5000;
const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

export interface DiceHandle {
  /** Throws the waiting dice without a gesture; false when that reached nobody. */
  readonly throwForMe: () => boolean;
  /** The server did not roll what was thrown last. */
  readonly forget: () => void;
}

interface DiceLayerProps {
  readonly ref: Ref<DiceHandle>;
  /** Rolls to show; none for who turned the dice off. */
  readonly rolling: readonly ThrownRoll[];
  readonly watches: boolean;
  readonly onSettled: (messageId: string) => void;
  /** The dice waiting to be thrown. */
  readonly hand: Hand | undefined;
  /** Whether they were asked for with a button, whose focus goes to them and comes back. */
  readonly takesFocus: boolean;
  /** Whether a panel covers the lower half of the map. */
  readonly covered: boolean;
  readonly connected: boolean;
  /** Without a gesture it is rolled like any other. */
  readonly onThrow: (thrown?: DiceThrow) => boolean;
  readonly onPutAway: () => void;
}

/** The dice over the map: the ones to throw, and those that someone just threw. */
export function DiceLayer({
  ref,
  rolling,
  watches,
  onSettled,
  hand,
  takesFocus,
  covered,
  connected,
  onThrow,
  onPutAway,
}: DiceLayerProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<DiceView | 'failed'>();
  const dice = view === 'failed' ? undefined : view;
  /** The next dice may be the same as the ones just thrown, and are others anyway. */
  const [throws, setThrows] = useState(0);
  const settled = useEffectEvent(onSettled);
  const thrown = useEffectEvent((how?: DiceThrow) => {
    const sent = onThrow(how);
    if (sent) setThrows((count) => count + 1);
    return sent;
  });

  // What draws the dice is fetched the first time there are any.
  const isNeeded = hand !== undefined || (watches && rolling.length > 0);
  const [isWanted, setIsWanted] = useState(isNeeded);
  if (isNeeded && !isWanted) setIsWanted(true);
  useEffect(() => {
    if (!isWanted) return;
    let made: DiceView | undefined;
    let left = false;
    import('./dice-view.js')
      .then(async ({ DiceView: View }) => {
        await View.prepare();
        if (left || !hostRef.current) return;
        made = new View(
          hostRef.current,
          { onThrow: (how) => thrown(how), onSettled: (id) => settled(id) },
          () => lessMotion.matches,
        );
        setView(made);
      })
      .catch(() => {
        if (!left) setView('failed');
      });
    return () => {
      left = true;
      made?.destroy();
    };
  }, [isWanted]);

  useEffect(() => {
    if (rolling.length === 0) return;
    if (dice && watches) {
      for (const roll of rolling) dice.watch(roll);
      return;
    }
    if (!watches || view === 'failed') {
      for (const { message } of rolling) settled(message.id);
      return;
    }
    const timer = setTimeout(() => {
      for (const { message } of rolling) settled(message.id);
    }, LOADING_MS);
    return () => clearTimeout(timer);
  }, [rolling, dice, view, watches]);

  const sides = hand?.sides.join();
  useEffect(() => dice?.setHand(sides?.split(',').map(Number)), [dice, sides, throws]);
  useEffect(() => dice?.setCovered(covered), [dice, covered]);

  /** Enter and a click on the button do the same, also before the dice are there. */
  const throwForMe = () => (dice ? dice.throwForMe() : onThrow());
  useImperativeHandle(ref, () => ({ throwForMe, forget: () => dice?.forget() }));

  const putAway = useEffectEvent(onPutAway);
  const isWaiting = hand !== undefined;
  const throwRef = useRef<HTMLButtonElement>(null);
  const focuses = isWaiting && takesFocus;
  useEffect(() => {
    if (!focuses) return;
    const host = hostRef.current;
    const before = document.activeElement;
    throwRef.current?.focus({ preventScroll: true });
    return () => {
      const { activeElement } = document;
      const isLost = activeElement === document.body || host?.contains(activeElement);
      if (isLost && before instanceof HTMLElement) before.focus({ preventScroll: true });
    };
  }, [focuses]);
  useEffect(() => {
    if (!isWaiting) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      // A dialog closes first.
      if (document.querySelector('dialog[open]')) return;
      putAway();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isWaiting]);

  const at = ({ clientX: x, clientY: y }: PointerEvent) => ({ x, y });
  return (
    <div ref={hostRef} className="dice-layer">
      {hand && (
        <>
          <div className="dice-bar" role="group" aria-label={text.title}>
            <p>
              {hand.isPrivate && (
                <>
                  <Lock aria-hidden />
                  <span className="visually-hidden">{text.private}: </span>
                </>
              )}
              <strong>{hand.title || hand.formula}</strong>
              {hand.title && <span className="muted">{hand.formula}</span>}
              {hand.mode !== 'normal' && (
                <span className="muted">{copy.chat.modes[hand.mode]}</span>
              )}
            </p>
            <p className="muted" role="status">
              {view === 'failed' ? text.failed : dice ? text.hint : text.loading}
            </p>
            <div>
              <button
                ref={throwRef}
                type="button"
                className="button"
                disabled={!connected}
                onClick={() => void throwForMe()}
              >
                <Dices aria-hidden />
                {view === 'failed' ? text.roll : text.throwForMe}
              </button>
              <button
                type="button"
                className="icon-button"
                aria-label={text.putAway}
                title={text.putAway}
                onClick={onPutAway}
              >
                <X aria-hidden />
              </button>
            </div>
          </div>
          {dice && (
            <button
              type="button"
              className="dice-hand"
              aria-label={text.grab}
              disabled={!connected}
              onPointerDown={(event) => {
                if (!event.isPrimary || event.button !== 0) return;
                event.currentTarget.setPointerCapture(event.pointerId);
                dice.lift(at(event), event.timeStamp);
              }}
              onPointerMove={(event) => {
                if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
                dice.carry(at(event), event.timeStamp);
              }}
              onPointerUp={(event) => {
                if (event.isPrimary) dice.letGo(event.timeStamp);
              }}
              onPointerCancel={() => dice.putBack()}
              onContextMenu={(event) => event.preventDefault()}
              onClick={(event) => {
                // With a pointer they were already thrown when it let go.
                if (event.detail === 0) void throwForMe();
              }}
            />
          )}
        </>
      )}
    </div>
  );
}

import type { Point } from '../board/geometry.js';

/** What would happen to something that is let go where it is. */
export interface Outcome {
  /** Whether it could be let go there. */
  readonly lands: boolean;
  /** Says so, where it is not plain to see. */
  readonly hint?: string | undefined;
}

/** What follows something while it is dragged across the page. */
export interface Drag {
  /** It is at this point of the window, and stays exactly there while someone holds Alt. */
  readonly onMove: (at: Point, free: boolean) => Outcome;
  /** It was let go, or put back where it came from. */
  readonly onEnd: (dropped: boolean) => void;
}

/** Pixels a pointer may wander before it means more than a click. */
const MOUSE_SLOP = 5;
const TOUCH_SLOP = 10;
/** How long a finger holds something to lift it. */
const HOLD_MS = 350;

/**
 * Lets someone drag an element: with a mouse by pulling it, with a finger by holding it
 * first, because one that moves at once scrolls. A picture of it follows the pointer.
 * Returns how to stop it.
 */
export function allowDrag(
  element: HTMLElement,
  start: (byTouch: boolean) => Drag | undefined,
): () => void {
  /** Ends the press that goes on, which may have become a drag. */
  let end: ((dropped: boolean) => void) | undefined;
  let dragging = false;
  let touching = false;

  function press({ pointerId, pointerType, clientX, clientY }: PointerEvent) {
    const events = new AbortController();
    const { signal } = events;
    const from = { x: clientX, y: clientY };
    let last = from;
    /** A finger that only held it, and never went anywhere, does not let it go there. */
    let moved = false;
    let drag: Drag | undefined;
    let ghost: HTMLElement | undefined;
    const caption = document.createElement('span');
    caption.className = 'drag-hint';
    touching = pointerType !== 'mouse';

    function lift() {
      drag = start(touching);
      if (!drag) return end?.(false);
      dragging = true;
      ghost = element.cloneNode(true) as HTMLElement;
      ghost.classList.add('drag-ghost');
      ghost.inert = true;
      ghost.append(caption);
      document.body.append(ghost);
      element.toggleAttribute('data-dragged', true);
      document.documentElement.toggleAttribute('data-dragging', true);
      follow(false);
    }
    function follow(free: boolean) {
      if (!drag || !ghost) return;
      ghost.style.translate = `${last.x}px ${last.y}px`;
      if (!moved) return;
      const { lands, hint = '' } = drag.onMove(last, free);
      ghost.toggleAttribute('data-lands', lands);
      if (caption.textContent !== hint) caption.textContent = hint;
    }
    const timer = touching ? setTimeout(lift, HOLD_MS) : undefined;

    end = (dropped) => {
      end = undefined;
      clearTimeout(timer);
      events.abort();
      touching = false;
      if (!drag) return;
      dragging = false;
      ghost?.remove();
      element.toggleAttribute('data-dragged', false);
      document.documentElement.toggleAttribute('data-dragging', false);
      ignoreNextClick();
      drag.onEnd(dropped && moved);
    };

    const isOther = (event: PointerEvent) => event.pointerId !== pointerId;
    window.addEventListener(
      'pointermove',
      (event) => {
        if (isOther(event)) return;
        last = { x: event.clientX, y: event.clientY };
        const distance = Math.hypot(last.x - from.x, last.y - from.y);
        const wandered = distance > (touching ? TOUCH_SLOP : MOUSE_SLOP);
        // One that moves before it lifted anything scrolls.
        if (wandered && !drag && touching) return end?.(false);
        moved ||= wandered;
        if (drag) follow(event.altKey);
        else if (moved) lift();
      },
      { signal },
    );
    window.addEventListener('pointerup', (event) => !isOther(event) && end?.(true), { signal });
    window.addEventListener('pointercancel', (event) => !isOther(event) && end?.(false), {
      signal,
    });
    window.addEventListener('blur', () => end?.(false), { signal });
    window.addEventListener(
      'keydown',
      (event) => {
        if (event.key !== 'Escape' || !drag) return;
        event.stopPropagation();
        end?.(false);
      },
      { signal, capture: true },
    );
  }

  const events = new AbortController();
  const { signal } = events;
  element.addEventListener(
    'pointerdown',
    (event) => {
      if (event.isPrimary && event.button === 0 && !end) press(event);
    },
    { signal },
  );
  // Browsers only let these keep the page from scrolling when they are there from the start.
  element.addEventListener('touchmove', (event) => dragging && event.preventDefault(), {
    signal,
    passive: false,
  });
  // Holding a finger still would open a menu.
  element.addEventListener('contextmenu', (event) => touching && event.preventDefault(), {
    signal,
  });
  // Browsers drag pictures by themselves.
  element.addEventListener('dragstart', (event) => event.preventDefault(), { signal });
  return () => {
    end?.(false);
    events.abort();
  };
}

/** What is let go where it was lifted would count as clicked. */
function ignoreNextClick() {
  const events = new AbortController();
  window.addEventListener(
    'click',
    (event) => {
      event.preventDefault();
      event.stopPropagation();
    },
    { capture: true, once: true, signal: events.signal },
  );
  setTimeout(() => events.abort(), 50);
}

import { useEffect, useRef, type ReactNode } from 'react';
import { copy } from '../copy.js';

interface SpoilerProps {
  /** What it says, without links or rolls: those come after it is revealed. */
  readonly written: string;
  readonly revealed: boolean;
  readonly onReveal: () => void;
  readonly children: ReactNode;
}

/** A passage that gives something away, blurred until whoever reads it asks for it. */
export function Spoiler({ written, revealed, onReveal, children }: SpoilerProps) {
  const passage = useRef<HTMLSpanElement>(null);
  const asked = useRef(false);
  // Whoever revealed it with the keyboard goes on from there.
  useEffect(() => {
    if (revealed && asked.current) passage.current?.focus({ preventScroll: true });
    asked.current = false;
  }, [revealed]);
  if (revealed) {
    return (
      <span ref={passage} tabIndex={-1} className="revealed">
        {children}
      </span>
    );
  }
  const reveal = () => {
    asked.current = true;
    onReveal();
  };
  // Not a button: those do not break into lines with the text around them.
  return (
    <span
      role="button"
      tabIndex={0}
      className="spoiler"
      aria-label={copy.story.reveal}
      title={copy.story.reveal}
      onClick={reveal}
      onKeyDown={(event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        reveal();
      }}
    >
      <span aria-hidden>{written}</span>
    </span>
  );
}

import { APP_NAME } from '@app/shared';
import { useId } from 'react';

/** The mark: a pin of the map that is a twenty-sided die, with its tip lost in the mist. */
export function Mark() {
  // Each one on a page needs a gradient of its own.
  const id = useId();
  return (
    <svg className="mark" viewBox="0 0 48 48" aria-hidden>
      <defs>
        <linearGradient id={id} x1="6" y1="2" x2="42" y2="47" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--mist)" />
          <stop offset="0.55" stopColor="var(--dusk)" />
          <stop offset="1" stopColor="var(--lantern)" />
        </linearGradient>
      </defs>
      <g
        fill="none"
        stroke={`url(#${id})`}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M7 30V13L24 3l17 10v17" />
        <path d="M24 11.5 34.5 28h-21z" fill={`url(#${id})`} fillOpacity="0.22" />
        <path
          strokeWidth="1.6"
          d="M24 3v8.5M7 13l17-1.5L41 13M7 13l6.5 15L7 30M41 13l-6.5 15L41 30"
        />
        <path className="mark-mist" d="M7 35.5q4.25-3.5 8.5 0t8.5 0 8.5 0 8.5 0" />
        <path className="mark-mist" d="M13.5 40.5q3.5-3 7 0t7 0 7 0" />
        <path className="mark-mist" d="M20 45q2-1.8 4 0t4 0" />
      </g>
    </svg>
  );
}

/** The name of the product as it is written in its logo. */
export function Wordmark() {
  return (
    <span className="wordmark">
      {APP_NAME.split(/(&)/).map((part) =>
        part === '&' ? (
          <span key={part} className="wordmark-and">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </span>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <Mark />
      <Wordmark />
    </span>
  );
}

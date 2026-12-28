import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';

interface PageHeaderProps {
  /** What it looks like. */
  readonly emblem: ReactNode;
  readonly title: string;
  /** What it is, in a line. */
  readonly kind: string;
  readonly backLabel: string;
  readonly onBack: () => void;
  readonly children?: ReactNode;
}

/** The top of the page of an item or spell, with the way back. */
export function PageHeader({ emblem, title, kind, backLabel, onBack, children }: PageHeaderProps) {
  return (
    <header className="sheet-header">
      <button
        type="button"
        className="icon-button"
        aria-label={backLabel}
        title={backLabel}
        onClick={onBack}
      >
        <ArrowLeft aria-hidden />
      </button>
      {emblem}
      <div>
        <h3>{title}</h3>
        <p className="muted">{kind}</p>
      </div>
      {children}
    </header>
  );
}

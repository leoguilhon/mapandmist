import type { LucideIcon } from 'lucide-react';

interface ToolButtonProps {
  readonly icon: LucideIcon;
  readonly label: string;
  readonly pressed?: boolean;
  /** A count shown on the button when there is one. */
  readonly badge?: number;
  readonly disabled?: boolean;
  readonly onClick: () => void;
}

/** A button with only an icon; its label is there for everyone who needs it. */
export function ToolButton({
  icon: Icon,
  label,
  pressed,
  badge,
  disabled,
  onClick,
}: ToolButtonProps) {
  return (
    <button
      type="button"
      className="icon-button"
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      disabled={disabled}
      onClick={onClick}
    >
      <Icon aria-hidden />
      {badge ? (
        <span className="badge" aria-hidden>
          {badge > 99 ? '99+' : badge}
        </span>
      ) : null}
    </button>
  );
}

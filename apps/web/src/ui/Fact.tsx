import type { ReactNode } from 'react';

/** One line of what is known about something; goes inside a "stat-facts" list. */
export function Fact({
  label,
  children,
}: {
  readonly label: string;
  readonly children: ReactNode;
}) {
  return (
    <div>
      <dt>{label}</dt> <dd>{children}</dd>
    </div>
  );
}

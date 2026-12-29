import type { PublicTable } from '@app/shared';
import { DoorOpen, Languages, Mail, UsersRound } from 'lucide-react';
import { copy } from '../copy.js';
import { LANGUAGE_NAMES } from '../language.js';

const text = copy.tables;

/** What helps to choose a public table, in one line. */
export function PublicTableFacts({ table }: { readonly table: PublicTable }) {
  const Way = table.access === 'open' ? DoorOpen : Mail;
  return (
    <p className="facts">
      <span className="fact-icon">
        <UsersRound aria-hidden />
        {text.seats.left(table.openSeats, table.seats)}
      </span>
      <span className="fact-icon">
        <Way aria-hidden />
        {text.find.ways[table.access]}
      </span>
      <span className="fact-icon">
        <Languages aria-hidden />
        {LANGUAGE_NAMES[table.language]}
      </span>
      {table.isLive && <span className="fact-live">{text.find.live}</span>}
    </p>
  );
}

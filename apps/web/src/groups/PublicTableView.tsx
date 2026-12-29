import type { PublicTable } from '@app/shared';
import { copy } from '../copy.js';
import { Avatar } from '../profile/Avatar.js';
import { BackLink } from './BackLink.js';
import { PublicTableFacts } from './PublicTableFacts.js';
import { TableCover } from './TableCover.js';
import { WayIn } from './WayIn.js';

const text = copy.tables;

interface PublicTableViewProps {
  readonly table: PublicTable;
  /** Loads the table again: from outside, or from inside after joining it. */
  readonly onChanged: () => void;
}

/** A public table as people outside it see it, with the way in. */
export function PublicTableView({ table, onChanged }: PublicTableViewProps) {
  const { campaign, gameMaster } = table;
  return (
    <main className="page">
      <BackLink to="/find" />
      <header className="campaign-banner">
        <TableCover campaign={campaign} />
        <div className="campaign-banner-body">
          <h1>{table.name}</h1>
          <PublicTableFacts table={table} />
          <WayIn table={table} onChanged={onChanged} />
        </div>
      </header>
      <div className="campaign-columns">
        <div className="lobby-main">
          <p className={table.description ? 'campaign-text' : 'muted'}>
            {table.description || copy.campaigns.noDescription}
          </p>
        </div>
        <aside className="campaign-side">
          <section className="group">
            <h2>{text.campaignTitle}</h2>
            <p>{campaign ? campaign.name : text.noCampaign}</p>
            {campaign && <p className="muted">{copy.systems[campaign.system]}</p>}
          </section>
          <section className="group">
            <h2>{copy.roles.gm}</h2>
            <p className="public-master">
              <Avatar name={gameMaster.displayName} looks={gameMaster} />
              {gameMaster.displayName}
            </p>
          </section>
        </aside>
      </div>
    </main>
  );
}

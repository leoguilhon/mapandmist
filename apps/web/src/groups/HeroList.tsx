import type { Hero, TableDetail } from '@app/shared';
import { UserRoundCheck } from 'lucide-react';
import { Link } from 'react-router';
import { useAccount } from '../account/account-context.js';
import { describe } from '../characters/describe.js';
import { Face } from '../characters/Face.js';
import { copy } from '../copy.js';

const text = copy.heroes;

interface HeroListProps {
  readonly table: TableDetail;
  readonly heroes: readonly Hero[];
  /** Whether the person still has to choose who to play. */
  readonly mustChoose: boolean;
}

/** Who plays whom, and who is still free. */
export function HeroList({ table, heroes, mustChoose }: HeroListProps) {
  const account = useAccount();
  const stateOf = ({ ownerId }: Hero) => {
    if (ownerId === null) return text.free;
    if (ownerId === account.id) return text.yours;
    return text.takenBy(table.members.find(({ userId }) => userId === ownerId)?.displayName ?? '');
  };
  const isPlayer = table.role === 'player';
  if (heroes.length === 0 && !(isPlayer && mustChoose)) return null;
  return (
    <section className="group">
      <h2>{text.listTitle}</h2>
      <p className="muted">{isPlayer ? text.listPlayer : text.listMaster}</p>
      {heroes.length > 0 && (
        <ul className="pick-list">
          {heroes.map((hero) => (
            <li key={hero.id}>
              <Face {...hero} />
              <span className="character-row">
                <strong>{hero.name}</strong>
                <span className="muted">{describe(hero)}</span>
              </span>
              <span className={hero.ownerId === null ? 'pick-free' : 'muted'}>{stateOf(hero)}</span>
            </li>
          ))}
        </ul>
      )}
      {isPlayer && mustChoose && table.campaign && (
        <div className="campaign-actions">
          <Link className="button button-primary" to={`/campaigns/${table.campaign.id}/table`}>
            <UserRoundCheck aria-hidden />
            {text.choose}
          </Link>
        </div>
      )}
    </section>
  );
}

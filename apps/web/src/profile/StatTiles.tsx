import type { Stats } from '@app/shared';
import {
  BookOpen,
  Dices,
  Hourglass,
  Images,
  Sparkles,
  Swords,
  UserRound,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';
import { copy } from '../copy.js';
import { locale } from '../language.js';

const text = copy.profile.stats;
const whole = new Intl.NumberFormat(locale);

/** What someone did at the tables, in numbers. */
export function StatTiles({ stats, isOwn }: { readonly stats: Stats; readonly isOwn: boolean }) {
  const tiles: readonly (readonly [icon: LucideIcon, label: string, value: number | null])[] = [
    [Hourglass, text.sessions, stats.sessions],
    [BookOpen, text.campaignsAsGm, stats.campaignsAsGm],
    [Swords, text.campaignsAsPlayer, stats.campaignsAsPlayer],
    [UsersRound, isOwn ? text.companions : text.companionsOf, stats.companions],
    [Dices, text.rolls, stats.rolls],
    [Sparkles, text.spells, stats.spells],
    [UserRound, text.characters, stats.characters],
    [Images, text.maps, stats.maps],
  ];
  return (
    <section className="stat-section" aria-label={text.title}>
      <dl className="stat-tiles">
        {tiles.map(
          ([Icon, label, value]) =>
            value !== null && (
              <div key={label} className="stat-tile">
                <dt>
                  <Icon aria-hidden />
                  {label}
                </dt>
                <dd>{whole.format(value)}</dd>
              </div>
            ),
        )}
      </dl>
      <p className="muted stat-note">
        {text.note}
        {!isOwn && ` ${text.publicNote}`}
      </p>
    </section>
  );
}

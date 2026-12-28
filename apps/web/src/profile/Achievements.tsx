import { ACHIEVEMENT_CODES, ACHIEVEMENTS, type Achieved, type Stats } from '@app/shared';
import { ACHIEVEMENT_ART } from '../brand/art.js';
import { copy } from '../copy.js';
import { formatDay } from './dates.js';

const text = copy.profile.achievements;

interface AchievementsProps {
  readonly achieved: readonly Achieved[];
  /** To show how far the others are; without it, only what was achieved shows. */
  readonly stats: Stats | undefined;
}

export function Achievements({ achieved, stats }: AchievementsProps) {
  const dates = new Map(achieved.map(({ code, at }) => [code, at]));
  const shown = ACHIEVEMENT_CODES.filter((code) => stats || dates.has(code)).toSorted(
    (a, b) => Number(dates.has(b)) - Number(dates.has(a)),
  );
  return (
    <section aria-labelledby="achievements-title">
      <header className="section-header">
        <h2 id="achievements-title">{text.title}</h2>
        <p className="muted">{text.count(achieved.length, ACHIEVEMENT_CODES.length)}</p>
      </header>
      {shown.length === 0 && <p className="muted">{text.none}</p>}
      <ul className="achievements">
        {shown.map((code) => {
          const [name, how] = text.names[code];
          const at = dates.get(code);
          const { of, goal } = ACHIEVEMENTS[code];
          const progress = stats ? Math.min(goal, of(stats)) : 0;
          return (
            <li key={code} className={at ? 'achievement achievement-earned' : 'achievement'}>
              <img src={ACHIEVEMENT_ART[code]} alt="" loading="lazy" />
              <div>
                <strong>{name}</strong>
                <p className="muted">{how}</p>
                {at && <p className="achievement-date">{text.earned(formatDay(at))}</p>}
                {!at && goal > 1 && (
                  <p className="achievement-progress">
                    <progress value={progress} max={goal} aria-hidden />
                    {text.count(progress, goal)}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

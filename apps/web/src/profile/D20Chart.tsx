import { copy } from '../copy.js';
import { locale } from '../language.js';

const text = copy.profile.d20;
const tenths = new Intl.NumberFormat(locale, {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
/** The faces with a number below their bar; the others tell theirs when pointed at. */
const LABELLED = new Set([1, 5, 10, 15, 20]);

/** How often each face of the d20 came up. */
export function D20Chart({ counts }: { readonly counts: readonly number[] }) {
  const most = Math.max(...counts);
  const rolls = counts.reduce((sum, times) => sum + times, 0);
  const total = counts.reduce((sum, times, index) => sum + times * (index + 1), 0);
  return (
    <section className="card d20" aria-labelledby="d20-title">
      <h2 id="d20-title">{text.title}</h2>
      {rolls === 0 ? (
        <p className="muted">{text.empty}</p>
      ) : (
        <>
          <ol className="d20-bars">
            {counts.map((times, index) => {
              const face = index + 1;
              return (
                <li key={face}>
                  <span className="d20-tip">{text.face(face, times)}</span>
                  <span className="d20-room" aria-hidden>
                    <span className="d20-bar" style={{ height: `${(times / most) * 100}%` }} />
                  </span>
                  <span className="d20-face" aria-hidden>
                    {LABELLED.has(face) && face}
                  </span>
                </li>
              );
            })}
          </ol>
          <p className="muted">{text.average(tenths.format(total / rolls))}</p>
        </>
      )}
    </section>
  );
}

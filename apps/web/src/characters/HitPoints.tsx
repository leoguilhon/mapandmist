import { HIT_POINTS_MAX, type Health, type HitPointChange } from '@app/dnd5e';
import { useState } from 'react';
import { copy } from '../copy.js';
import { useSubmit } from '../ui/use-submit.js';

const text = copy.sheet;
const CHANGES = ['damage', 'heal', 'temporary'] as const;

interface HitPointsProps {
  readonly health: Health;
  readonly onChange: (change: HitPointChange) => Promise<void>;
}

/** The hit points of a character or creature, and how to change them. Enter is damage. */
export function HitPoints({ health: { hitPoints, temporary, maximum }, onChange }: HitPointsProps) {
  const [amount, setAmount] = useState('');
  const { busy, error, submit } = useSubmit();
  const value = /^\d{1,4}$/.test(amount) ? Math.min(Number(amount), HIT_POINTS_MAX) : undefined;
  const change = (kind: HitPointChange['kind']) => {
    if (value === undefined) return;
    void submit(async () => {
      await onChange({ kind, amount: value });
      setAmount('');
    });
  };
  return (
    <section className="hit-points" aria-label={text.hitPoints}>
      <p>
        <strong className="hit-points-now">{hitPoints}</strong> {text.ofMaximum(maximum)}
        {temporary > 0 && <span className="token-yours"> {text.temporary(temporary)}</span>}
      </p>
      <meter min={0} max={maximum} low={maximum / 2} value={hitPoints} aria-label={text.hitPoints}>
        {hitPoints}
      </meter>
      <div className="hit-points-change">
        <input
          inputMode="numeric"
          autoComplete="off"
          aria-label={text.amount}
          placeholder="0"
          maxLength={4}
          value={amount}
          onChange={(event) => setAmount(event.target.value.replace(/\D/g, ''))}
          onKeyDown={(event) => {
            if (event.key === 'Enter') change('damage');
          }}
        />
        {CHANGES.map((kind) => (
          <button
            key={kind}
            type="button"
            className="button"
            disabled={busy || value === undefined}
            onClick={() => change(kind)}
          >
            {text.changes[kind]}
          </button>
        ))}
      </div>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}

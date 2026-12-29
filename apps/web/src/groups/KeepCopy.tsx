import { useId } from 'react';
import { copy } from '../copy.js';

const text = copy.tables.roles;

interface KeepCopyProps {
  readonly checked: boolean;
  readonly onChange: (checked: boolean) => void;
}

/** Whether a game master who stops takes along a copy of what they prepared. */
export function KeepCopy({ checked, onChange }: KeepCopyProps) {
  const id = useId();
  return (
    <div>
      <label className="check">
        <input
          type="checkbox"
          checked={checked}
          aria-describedby={id}
          onChange={({ target }) => onChange(target.checked)}
        />
        {text.keepCopy}
      </label>
      <p id={id} className="field-hint">
        {text.keepCopyHint}
      </p>
    </div>
  );
}

import { useState, type ComponentProps } from 'react';

interface OptionalNumberInputProps extends Omit<
  ComponentProps<'input'>,
  'type' | 'value' | 'onChange' | 'min' | 'max'
> {
  /** Null while there is none. */
  readonly value: number | null;
  readonly min: number;
  readonly max: number;
  readonly onValue: (value: number | null) => void;
}

/** A number that may be left out. Keeps what is typed as it is, like NumberInput. */
export function OptionalNumberInput({ value, onValue, ...props }: OptionalNumberInputProps) {
  const [typed, setTyped] = useState(() => (value === null ? '' : String(value)));
  return (
    <input
      inputMode="decimal"
      placeholder="–"
      {...props}
      type="number"
      value={typed}
      onChange={({ target }) => {
        setTyped(target.value);
        // Half a number also reads as empty, but is not valid.
        if (target.validity.valid) onValue(target.value === '' ? null : target.valueAsNumber);
      }}
    />
  );
}

import { useState, type ComponentProps } from 'react';

interface NumberInputProps extends Omit<
  ComponentProps<'input'>,
  'type' | 'value' | 'onChange' | 'min' | 'max'
> {
  readonly value: number;
  readonly min: number;
  readonly max: number;
  readonly onValue: (value: number) => void;
}

/** Keeps what is typed as it is, and passes it on whenever it is a valid number. */
export function NumberInput({ value, onValue, ...props }: NumberInputProps) {
  const [typed, setTyped] = useState(() => String(value));
  return (
    <input
      required
      inputMode="decimal"
      {...props}
      type="number"
      value={typed}
      onChange={(event) => {
        setTyped(event.target.value);
        if (event.target.validity.valid) onValue(event.target.valueAsNumber);
      }}
    />
  );
}

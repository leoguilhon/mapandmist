import { Field } from './Field.js';

interface SelectFieldProps<Value extends string | number> {
  readonly label: string;
  readonly hint?: string;
  readonly options: readonly Value[];
  readonly nameOf: (option: Value) => string;
  readonly value: Value;
  readonly onValue: (value: Value) => void;
}

/** A labelled choice between known values. */
export function SelectField<Value extends string | number>({
  label,
  hint,
  options,
  nameOf,
  value,
  onValue,
}: SelectFieldProps<Value>) {
  return (
    <Field label={label} {...(hint && { hint })}>
      {(control) => (
        <select
          {...control}
          value={value}
          onChange={({ target }) => onValue(options[target.selectedIndex] ?? value)}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {nameOf(option)}
            </option>
          ))}
        </select>
      )}
    </Field>
  );
}

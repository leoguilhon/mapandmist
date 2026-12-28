interface FilterSelectProps<Value extends string | number> {
  readonly label: string;
  /** What it says while nothing is filtered. */
  readonly any: string;
  readonly options: readonly Value[];
  readonly nameOf: (option: Value) => string;
  /** Null for any. */
  readonly value: Value | null;
  readonly onValue: (value: Value | null) => void;
}

/** One filter of a list, which stands out while it is in use. */
export function FilterSelect<Value extends string | number>({
  label,
  any,
  options,
  nameOf,
  value,
  onValue,
}: FilterSelectProps<Value>) {
  return (
    <select
      aria-label={label}
      className={value === null ? undefined : 'roll-option-set'}
      value={value ?? ''}
      onChange={({ target }) => onValue(options[target.selectedIndex - 1] ?? null)}
    >
      <option value="">{any}</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {nameOf(option)}
        </option>
      ))}
    </select>
  );
}

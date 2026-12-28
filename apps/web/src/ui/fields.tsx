import type { ComponentProps } from 'react';
import { Field } from './Field.js';
import { NumberInput } from './NumberInput.js';
import { OptionalNumberInput } from './OptionalNumberInput.js';

/** The usual inputs with their label. */

type Labelled<Props> = Props & { readonly label: string; readonly hint?: string };

export function TextField({ label, hint, ...props }: Labelled<ComponentProps<'input'>>) {
  return (
    <Field label={label} {...(hint && { hint })}>
      {(control) => <input autoComplete="off" {...props} {...control} />}
    </Field>
  );
}

export function NumberField({
  label,
  hint,
  ...props
}: Labelled<ComponentProps<typeof NumberInput>>) {
  return (
    <Field label={label} {...(hint && { hint })}>
      {(control) => <NumberInput {...props} {...control} />}
    </Field>
  );
}

export function OptionalNumberField({
  label,
  hint,
  ...props
}: Labelled<ComponentProps<typeof OptionalNumberInput>>) {
  return (
    <Field label={label} {...(hint && { hint })}>
      {(control) => <OptionalNumberInput {...props} {...control} />}
    </Field>
  );
}

interface CheckFieldProps {
  readonly label: string;
  readonly checked: boolean;
  readonly onChecked: (checked: boolean) => void;
}

export function CheckField({ label, checked, onChecked }: CheckFieldProps) {
  return (
    <label className="check">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChecked(event.target.checked)}
      />
      {label}
    </label>
  );
}

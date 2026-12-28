import { parseFormula } from '@app/dice';
import type { ComponentProps } from 'react';
import { copy } from '../copy.js';
import { TextField } from './fields.js';

interface DiceFieldProps extends Omit<
  ComponentProps<typeof TextField>,
  'onChange' | 'pattern' | 'type'
> {
  readonly value: string;
  /** Whether a number without dice will do too. */
  readonly allowsNumber?: boolean;
  readonly onValue: (value: string) => void;
}

/** Dice such as "2d6 + 1", or nothing. */
export function DiceField({ allowsNumber = false, onValue, ...props }: DiceFieldProps) {
  return (
    <TextField
      {...props}
      onChange={({ target }) => {
        const written = target.value.trim();
        const isNumber = allowsNumber && /^\d{1,3}$/.test(written);
        const valid = !written || isNumber || parseFormula(written) !== undefined;
        target.setCustomValidity(
          valid ? '' : allowsNumber ? copy.spellForm.higherInvalid : copy.sheetForm.damageInvalid,
        );
        onValue(target.value);
      }}
    />
  );
}

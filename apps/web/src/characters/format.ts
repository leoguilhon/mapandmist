import type { Language } from '@app/dnd5e';
import { language, locale } from '../language.js';

/** Numbers of a sheet the way the tables of each language write them. */

/** A modifier always shows its sign. */
export function signed(value: number): string {
  return value < 0 ? `−${-value}` : `+${value}`;
}

/**
 * The sheets keep feet and kilograms. Tables in English play in feet and pounds;
 * the ones in Portuguese, in metres and kilograms: 5 feet are 1.5 m, one square,
 * and the rules in Portuguese count a pound as half a kilogram.
 */
interface Units {
  readonly distance: {
    readonly unit: string;
    /** One square, as distances are counted on the map. */
    readonly square: number;
    readonly of: (feet: number) => number;
    readonly toFeet: (distance: number) => number;
  };
  readonly weight: {
    readonly unit: string;
    readonly of: (kilograms: number) => number;
    readonly toKilograms: (weight: number) => number;
  };
}

export const UNITS: Record<Language, Units> = {
  en: {
    distance: { unit: 'ft.', square: 5, of: (feet) => feet, toFeet: Math.round },
    weight: { unit: 'lb.', of: (kilograms) => kilograms * 2, toKilograms: (pounds) => pounds / 2 },
  },
  pt: {
    distance: {
      ...{ unit: 'm', square: 1.5 },
      of: (feet) => Math.round(feet * 3) / 10,
      toFeet: (metres) => Math.round(metres / 0.3),
    },
    weight: { unit: 'kg', of: (kilograms) => kilograms, toKilograms: (kilograms) => kilograms },
  },
};

export const units = UNITS[language];
const tenths = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });

export function formatDistance(feet: number): string {
  return `${tenths.format(units.distance.of(feet))} ${units.distance.unit}`;
}

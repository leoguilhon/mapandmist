import { locale } from '../language.js';

const day = new Intl.DateTimeFormat(locale, { dateStyle: 'long' });
const month = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' });

export const formatDay = (iso: string): string => day.format(new Date(iso));
export const formatMonth = (iso: string): string => month.format(new Date(iso));

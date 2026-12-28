import { LANGUAGES, type Language } from '@app/dnd5e';
import { z } from 'zod';
import type { Looks } from './profile.js';

export const DISPLAY_NAME_MAX = 40;
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 200;
export const EMAIL_MAX = 254;

const Email = z.string().trim().toLowerCase().max(EMAIL_MAX).pipe(z.email());

export const RegisterInput = z.strictObject({
  displayName: z.string().trim().min(2).max(DISPLAY_NAME_MAX),
  email: Email,
  password: z.string().min(PASSWORD_MIN).max(PASSWORD_MAX),
  /** The one the person was reading when they signed up. */
  language: z.enum(LANGUAGES),
});
export type RegisterInput = z.infer<typeof RegisterInput>;

export const LoginInput = z.strictObject({
  email: Email,
  password: z.string().max(PASSWORD_MAX),
  /** Only when the person has just chosen another one; else the account's stays. */
  language: z.enum(LANGUAGES).optional(),
});
export type LoginInput = z.infer<typeof LoginInput>;

export const LanguageInput = z.strictObject({ language: z.enum(LANGUAGES) });
export type LanguageInput = z.infer<typeof LanguageInput>;

/** What signed-in users learn about their own account. */
export interface Account extends Looks {
  readonly id: string;
  readonly displayName: string;
  readonly email: string;
  readonly language: Language;
}

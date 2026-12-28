/** Error codes the API answers with, as `{ error: code }`; the client owns the wording. */
export const ERROR_CODES = [
  'invalid-request',
  'email-taken',
  'wrong-credentials',
  'too-many-attempts',
  'signed-out',
  'not-found',
  'invite-not-found',
  'game-master-only',
  'image-invalid',
  'image-too-large',
  'limit-reached',
  'fog-too-detailed',
  'too-many-messages',
  'no-spell-slot',
  'too-far',
  'no-token',
  'saved-not-accepted',
  'server-error',
] as const;

export type ErrorCode = (typeof ERROR_CODES)[number];

export function isErrorCode(value: unknown): value is ErrorCode {
  return ERROR_CODES.includes(value as ErrorCode);
}

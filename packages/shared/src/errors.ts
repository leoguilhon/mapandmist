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
  'table-owner-only',
  'campaign-elsewhere',
  'table-full',
  'table-invite-only',
  'table-changed',
  'request-gone',
  'too-many-requests',
  'image-invalid',
  'image-too-large',
  'image-too-detailed',
  'limit-reached',
  'fog-too-detailed',
  'too-many-messages',
  'no-spell-slot',
  'too-far',
  'no-token',
  'saved-not-accepted',
  'character-taken',
  'server-error',
] as const;

export type ErrorCode = (typeof ERROR_CODES)[number];

export function isErrorCode(value: unknown): value is ErrorCode {
  return ERROR_CODES.includes(value as ErrorCode);
}

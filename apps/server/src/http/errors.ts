import { HttpException } from '@nestjs/common';
import type { ErrorCode } from '@app/shared';
import type { z } from 'zod';

const STATUS: Record<ErrorCode, number> = {
  'invalid-request': 400,
  'wrong-credentials': 401,
  'signed-out': 401,
  'game-master-only': 403,
  'table-owner-only': 403,
  'table-invite-only': 403,
  'saved-not-accepted': 403,
  'not-found': 404,
  'invite-not-found': 404,
  'email-taken': 409,
  'limit-reached': 409,
  'campaign-elsewhere': 409,
  'table-full': 409,
  'table-changed': 409,
  'request-gone': 409,
  'too-many-requests': 409,
  'fog-too-detailed': 409,
  'no-spell-slot': 409,
  'too-far': 409,
  'no-token': 409,
  'character-taken': 409,
  'image-too-large': 413,
  'image-too-detailed': 413,
  'image-invalid': 415,
  'too-many-attempts': 429,
  'too-many-messages': 429,
  'server-error': 500,
};

/** A refusal the client knows how to word. */
export function refuse(error: ErrorCode): HttpException {
  return new HttpException({ error }, STATUS[error]);
}

/** Request bodies are untrusted: parse them with a schema or answer 400. */
export function parseBody<T>(schema: z.ZodType<T>, body: unknown): T {
  const parsed = schema.safeParse(body);
  if (!parsed.success) throw refuse('invalid-request');
  return parsed.data;
}

import { createHash, randomBytes } from 'node:crypto';

/** The session cookie holds an opaque random token; only its SHA-256 is stored. */
export const SESSION_COOKIE = 'tabletop_session';
export const SESSION_MS = 30 * 24 * 60 * 60 * 1000;

export function newSessionToken(): string {
  return randomBytes(32).toString('base64url');
}

/** The session token in a raw Cookie header; WebSocket upgrades have no parsed cookies. */
export function sessionTokenFrom(cookieHeader: string | null | undefined): string | undefined {
  const prefix = `${SESSION_COOKIE}=`;
  return cookieHeader
    ?.split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(prefix))
    ?.slice(prefix.length);
}

export function hashSessionToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

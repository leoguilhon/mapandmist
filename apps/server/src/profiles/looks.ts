import { ACCENTS, DEFAULT_ACCENT, type Looks } from '@app/shared';
import type { User } from '../generated/prisma/client.js';

/** How someone looks; the default color when the database holds one that no longer exists. */
export function looksOf({ avatarId, accent }: Pick<User, 'avatarId' | 'accent'>): Looks {
  return { avatarId, accent: ACCENTS.find((known) => known === accent) ?? DEFAULT_ACCENT };
}

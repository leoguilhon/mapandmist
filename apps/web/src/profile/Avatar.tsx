import type { Looks } from '@app/shared';
import { api } from '../api.js';

interface AvatarProps {
  readonly name: string;
  readonly looks: Looks;
  /** The whole picture instead of the small copy, for where it is large. */
  readonly large?: boolean;
}

/** Someone's picture or, without one, the first letter of the name, in their color. */
export function Avatar({ name, looks: { avatarId, accent }, large = false }: AvatarProps) {
  return (
    <span className={`avatar accent-${accent}${large ? ' avatar-large' : ''}`} aria-hidden>
      {avatarId ? (
        <img src={large ? api.imageUrl(avatarId) : api.smallImageUrl(avatarId)} alt="" />
      ) : (
        [...name.trim()][0]?.toUpperCase()
      )}
    </span>
  );
}

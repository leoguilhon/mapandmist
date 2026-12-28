import type { Portrait } from '@app/shared';
import { api } from '../api.js';

interface FaceProps {
  readonly name: string;
  readonly portrait: Pick<Portrait, 'faceId'> | null;
}

/** The face of a character or, without a portrait, the first letter of the name. */
export function Face({ name, portrait }: FaceProps) {
  return (
    <span className="token face" aria-hidden>
      {portrait ? (
        <img src={api.smallImageUrl(portrait.faceId)} alt="" loading="lazy" />
      ) : (
        [...name.trim()][0]?.toUpperCase()
      )}
    </span>
  );
}

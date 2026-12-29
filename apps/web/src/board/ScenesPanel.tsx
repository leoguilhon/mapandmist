import type { SceneList } from '@app/shared';
import { ArrowUpDown, ImageUp, SlidersHorizontal } from 'lucide-react';
import { useId, useState } from 'react';
import { api } from '../api.js';
import { copy } from '../copy.js';
import { ImageInput } from '../ui/ImageInput.js';
import { MoveButtons } from '../ui/MoveButtons.js';
import { swap } from '../ui/swap.js';

const text = copy.scenes;

interface UploadMapProps {
  readonly uploading: boolean;
  readonly onUpload: (file: File) => void;
}

export function UploadMap({ uploading, onUpload }: UploadMapProps) {
  const hintId = useId();
  return (
    <div className="upload-map">
      <ImageInput
        className="button-primary"
        disabled={uploading}
        describedBy={hintId}
        onFile={onUpload}
      >
        <ImageUp aria-hidden />
        <span role="status">{uploading ? text.uploading : text.upload}</span>
      </ImageInput>
      <p id={hintId} className="field-hint">
        {text.uploadHint}
      </p>
    </div>
  );
}

interface ScenesPanelProps extends UploadMapProps {
  readonly list: SceneList;
  /** The scene on screen. */
  readonly viewedId: string | undefined;
  /** For who plays alone: the pictures of the other maps are blurred, so as not to give them away. */
  readonly blurred: boolean;
  readonly onView: (sceneId: string) => void;
  /** Opens the settings of the scene on screen. */
  readonly onAdjust: () => void;
  readonly onOrder: (sceneIds: readonly string[]) => void;
}

/** The game master's maps: choose the one to look at or send another. */
export function ScenesPanel({
  list,
  viewedId,
  blurred,
  onView,
  onAdjust,
  onOrder,
  ...upload
}: ScenesPanelProps) {
  const [ordering, setOrdering] = useState(false);
  return (
    <>
      <UploadMap {...upload} />
      {list.scenes.length > 1 && (
        <button
          type="button"
          className={ordering ? 'button' : 'button button-quiet'}
          aria-pressed={ordering}
          onClick={() => setOrdering(!ordering)}
        >
          <ArrowUpDown aria-hidden />
          {ordering ? copy.common.reordered : copy.common.reorder}
        </button>
      )}
      <ul className="scenes">
        {list.scenes.map((scene) => (
          <li key={scene.id}>
            <button
              type="button"
              className="scene"
              aria-current={scene.id === viewedId}
              onClick={() => onView(scene.id)}
            >
              <span
                className={blurred && scene.id !== viewedId ? 'scene-map is-blurred' : 'scene-map'}
              >
                <img src={api.smallImageUrl(scene.imageId)} alt="" loading="lazy" />
              </span>
              <span className="scene-name">{scene.name}</span>
              {scene.id === list.activeId && <span className="scene-active">{text.active}</span>}
            </button>
            {ordering && (
              <div className="scene-order">
                <MoveButtons
                  name={scene.name}
                  move={(step) => swap(list.scenes, ({ id }) => id === scene.id, step)}
                  onMove={(scenes) => onOrder(scenes.map(({ id }) => id))}
                />
              </div>
            )}
            {scene.id === viewedId && !ordering && (
              <button type="button" className="button scene-adjust" onClick={onAdjust}>
                <SlidersHorizontal aria-hidden />
                {text.adjust}
              </button>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

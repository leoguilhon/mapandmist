import type { SceneList } from '@app/shared';
import { ImageUp, SlidersHorizontal } from 'lucide-react';
import { useId } from 'react';
import { api } from '../api.js';
import { copy } from '../copy.js';
import { ImageInput } from '../ui/ImageInput.js';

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
  readonly onView: (sceneId: string) => void;
  /** Opens the settings of the scene on screen. */
  readonly onAdjust: () => void;
}

/** The game master's maps: choose the one to look at or send another. */
export function ScenesPanel({ list, viewedId, onView, onAdjust, ...upload }: ScenesPanelProps) {
  return (
    <>
      <UploadMap {...upload} />
      <ul className="scenes">
        {list.scenes.map((scene) => (
          <li key={scene.id}>
            <button
              type="button"
              className="scene"
              aria-current={scene.id === viewedId}
              onClick={() => onView(scene.id)}
            >
              <img src={api.smallImageUrl(scene.imageId)} alt="" loading="lazy" />
              <span className="scene-name">{scene.name}</span>
              {scene.id === list.activeId && <span className="scene-active">{text.active}</span>}
            </button>
            {scene.id === viewedId && (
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

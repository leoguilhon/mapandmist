import type { Crop, PictureSize } from '@app/shared';
import { ZoomIn, ZoomOut } from 'lucide-react';
import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { copy } from '../copy.js';
import { moveCrop, pictureInFrame, resizeCrop, sizeOfZoom, startCrop, zoomOf } from './crop.js';
import { Dialog } from './Dialog.js';
import { Loading } from './Notice.js';
import { useSubmit } from './use-submit.js';

const text = copy.crop;

/** How far an arrow key moves the picture, in parts of the frame. */
const KEY_STEP = 0.05;
/** The picture goes the way of the arrow, so the square goes the other way. */
const KEYS: Record<string, readonly [right: number, down: number]> = {
  ArrowLeft: [KEY_STEP, 0],
  ArrowRight: [-KEY_STEP, 0],
  ArrowUp: [0, KEY_STEP],
  ArrowDown: [0, -KEY_STEP],
};

interface CropDialogProps {
  /** The address of the picture. */
  readonly picture: string;
  /** The square it has now; the most likely one when left out. */
  readonly start?: Crop | undefined;
  readonly onDone: (crop: Crop, picture: HTMLImageElement) => Promise<void> | void;
  readonly onClose: () => void;
}

/**
 * Chooses the part of a picture that a token shows: the frame stays, and the picture
 * moves under it by dragging, pinching, the wheel or the keyboard. It may be opened from
 * a form of another dialog, so it lives outside of it.
 */
export function CropDialog({ picture, start, onDone, onClose }: CropDialogProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const [size, setSize] = useState<PictureSize>();
  const [crop, setCrop] = useState<Crop>();
  const [failed, setFailed] = useState(false);
  const { busy, error, submit } = useSubmit();
  const zoomId = useId();

  return createPortal(
    <Dialog title={text.title} onClose={onClose}>
      <div className="form">
        <p className="field-hint">{text.hint}</p>
        <CropStage size={size} crop={crop} onCrop={setCrop}>
          <img
            ref={imageRef}
            src={picture}
            alt=""
            draggable={false}
            style={size && crop ? pictureInFrame(size, crop) : { visibility: 'hidden' }}
            onLoad={({ currentTarget: { naturalWidth: width, naturalHeight: height } }) => {
              setSize({ width, height });
              setCrop(start ?? startCrop({ width, height }));
            }}
            onError={() => setFailed(true)}
          />
        </CropStage>
        {!size && !failed && <Loading />}
        {size && crop && (
          <div className="crop-zoom">
            <label htmlFor={zoomId}>{text.zoom}</label>
            <ZoomOut aria-hidden />
            <input
              id={zoomId}
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={zoomOf(crop.size)}
              onChange={(event) =>
                setCrop(resizeCrop(size, crop, sizeOfZoom(event.target.valueAsNumber)))
              }
            />
            <ZoomIn aria-hidden />
          </div>
        )}
        {(failed || error) && (
          <p className="form-error" role="alert">
            {failed ? copy.errors['image-invalid'] : error}
          </p>
        )}
        <div className="form-actions">
          <button type="button" className="button" onClick={onClose}>
            {copy.common.cancel}
          </button>
          <button
            type="button"
            className="button button-primary"
            disabled={busy || !crop}
            onClick={() =>
              void submit(async () => {
                if (crop && imageRef.current) await onDone(crop, imageRef.current);
              })
            }
          >
            {busy ? copy.pictures.sending : text.done}
          </button>
        </div>
      </div>
    </Dialog>,
    document.body,
  );
}

interface CropStageProps {
  readonly size: PictureSize | undefined;
  readonly crop: Crop | undefined;
  readonly onCrop: (next: (crop: Crop | undefined) => Crop | undefined) => void;
  readonly children: ReactNode;
}

/** The frame, and what fingers, mouse and keys do to the picture under it. */
function CropStage({ size, crop, onCrop, children }: CropStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  /** Where each finger is. */
  const pointers = useRef(new Map<number, { x: number; y: number }>());

  // React listens to the wheel without a say in whether the page scrolls.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !size) return;
    const zoom = (event: WheelEvent) => {
      event.preventDefault();
      // Touchpads send many small steps; the wheel of a mouse, a few of about a hundred pixels.
      const isPixels = event.deltaMode === WheelEvent.DOM_DELTA_PIXEL;
      const steps = isPixels ? event.deltaY / 100 : Math.sign(event.deltaY);
      onCrop((now) => now && resizeCrop(size, now, now.size * Math.exp(steps * 0.12)));
    };
    stage.addEventListener('wheel', zoom, { passive: false });
    return () => stage.removeEventListener('wheel', zoom);
  }, [size, onCrop]);

  /** The middle of all fingers, and how far apart they are. */
  function grip() {
    const all = [...pointers.current.values()];
    const x = all.reduce((sum, one) => sum + one.x, 0) / all.length;
    const y = all.reduce((sum, one) => sum + one.y, 0) / all.length;
    const [first, second] = all;
    const apart = first && second ? Math.hypot(first.x - second.x, first.y - second.y) : 0;
    return { x, y, apart };
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    if (!size || !pointers.current.has(event.pointerId)) return;
    const before = grip();
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const after = grip();
    const side = frameRef.current?.clientWidth || 1;
    onCrop((now) => {
      if (!now) return now;
      const scale = before.apart && after.apart ? before.apart / after.apart : 1;
      const resized = resizeCrop(size, now, now.size * scale);
      // The picture goes along with the finger, so the square goes the other way.
      return moveCrop(size, resized, (before.x - after.x) / side, (before.y - after.y) / side);
    });
  }

  function press(event: KeyboardEvent<HTMLDivElement>) {
    const step = KEYS[event.key];
    if (!step || !size) return;
    event.preventDefault();
    onCrop((now) => now && moveCrop(size, now, ...step));
  }

  const release = (event: PointerEvent) => void pointers.current.delete(event.pointerId);
  return (
    <div
      ref={stageRef}
      className="crop-stage"
      role="group"
      aria-label={text.stage}
      data-autofocus
      tabIndex={crop ? 0 : -1}
      onKeyDown={press}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
      }}
      onPointerMove={drag}
      onPointerUp={release}
      onPointerCancel={release}
    >
      <div ref={frameRef} className="crop-frame">
        {children}
      </div>
    </div>
  );
}

import { cropInPixels, type Crop } from '@app/shared';
import { useState, type ReactNode } from 'react';
import { CropDialog } from './CropDialog.js';
import { ImageInput } from './ImageInput.js';
import { useObjectUrl } from './use-object-url.js';

/** As large as the server keeps them. */
const SIDE = 512;

interface SquareImageInputProps {
  readonly disabled?: boolean;
  readonly describedBy?: string;
  /** Gets only the part that was chosen. */
  readonly onFile: (file: File) => void;
  readonly children: ReactNode;
}

/** Chooses a picture for a token, and then which square of it. */
export function SquareImageInput({ onFile, ...input }: SquareImageInputProps) {
  const [file, setFile] = useState<File>();
  const url = useObjectUrl(file);
  const close = () => setFile(undefined);
  return (
    <>
      <ImageInput {...input} onFile={setFile} />
      {url && (
        <CropDialog
          picture={url}
          onClose={close}
          onDone={async (crop, picture) => {
            onFile(await cutOut(picture, crop));
            close();
          }}
        />
      )}
    </>
  );
}

async function cutOut(picture: HTMLImageElement, crop: Crop): Promise<File> {
  const { left, top, side } = cropInPixels(
    { width: picture.naturalWidth, height: picture.naturalHeight },
    crop,
  );
  const canvas = document.createElement('canvas');
  // More pixels than there are would only make the file larger.
  canvas.width = canvas.height = Math.min(SIDE, side);
  const context = canvas.getContext('2d');
  if (!context) throw new Error('This browser cannot draw');
  context.imageSmoothingQuality = 'high';
  context.drawImage(picture, left, top, side, side, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/png'));
  if (!blob) throw new Error('This browser cannot save pictures');
  return new File([blob], 'token.png', { type: blob.type });
}

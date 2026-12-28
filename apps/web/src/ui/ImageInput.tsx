import { IMAGE_TYPES } from '@app/shared';
import type { ReactNode } from 'react';

interface ImageInputProps {
  readonly className?: string;
  readonly disabled?: boolean;
  readonly describedBy?: string;
  readonly onFile: (file: File) => void;
  readonly children: ReactNode;
}

/** A button that opens the system's file picker for one picture. */
export function ImageInput({
  className = '',
  disabled = false,
  describedBy,
  onFile,
  children,
}: ImageInputProps) {
  return (
    <label className={`button image-input ${className}`} aria-disabled={disabled}>
      <input
        type="file"
        accept={IMAGE_TYPES.join(',')}
        disabled={disabled}
        aria-describedby={describedBy}
        onChange={(event) => {
          const file = event.target.files?.[0];
          // Choosing the same file again must count as a choice.
          event.target.value = '';
          if (file) onFile(file);
        }}
      />
      {children}
    </label>
  );
}

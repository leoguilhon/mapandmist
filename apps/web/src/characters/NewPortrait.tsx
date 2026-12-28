import { UserRound, X } from 'lucide-react';
import { copy } from '../copy.js';
import { pictureInFrame } from '../ui/crop.js';
import { useObjectUrl } from '../ui/use-object-url.js';
import { PortraitPicker, urlOf, type PortraitChoice } from './PortraitPicker.js';

const text = copy.portrait;

interface NewPortraitProps {
  readonly choice: PortraitChoice | undefined;
  readonly disabled: boolean;
  readonly onChoose: (choice: PortraitChoice | undefined) => void;
}

/** The portrait of a character that does not exist yet: it goes along when it is created. */
export function NewPortrait({ choice, disabled, onChoose }: NewPortraitProps) {
  const fileUrl = useObjectUrl(choice && 'file' in choice ? choice.file : undefined);
  const look = choice && 'look' in choice ? choice.look : undefined;
  const url = look ? urlOf(look) : fileUrl;
  return (
    <fieldset className="new-portrait">
      <legend>{text.new}</legend>
      <span className="token face" aria-hidden>
        {choice && url ? (
          <img src={url} alt="" style={pictureInFrame(choice.size, choice.crop)} />
        ) : (
          <UserRound />
        )}
      </span>
      <PortraitPicker
        hasPortrait={!!choice}
        look={look}
        disabled={disabled}
        hint={text.newHint}
        onChoose={onChoose}
      >
        {choice && (
          <button
            type="button"
            className="button"
            disabled={disabled}
            onClick={() => onChoose(undefined)}
          >
            <X aria-hidden />
            {copy.pictures.remove}
          </button>
        )}
      </PortraitPicker>
    </fieldset>
  );
}

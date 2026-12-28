import { LANGUAGES, type Language } from '@app/dnd5e';
import { Languages } from 'lucide-react';
import { copy } from '../copy.js';
import { language, LANGUAGE_NAMES } from '../language.js';

interface LanguageSelectProps {
  readonly disabled?: boolean;
  readonly onChoose: (next: Language) => void;
}

/** The languages of the interface, each one written in itself. */
export function LanguageSelect({ disabled = false, onChoose }: LanguageSelectProps) {
  return (
    <label className="language">
      <Languages aria-hidden />
      <span className="visually-hidden">{copy.language.label}</span>
      <select
        value={language}
        disabled={disabled}
        onChange={({ target }) => onChoose(LANGUAGES[target.selectedIndex] ?? language)}
      >
        {LANGUAGES.map((option) => (
          <option key={option} value={option} lang={option}>
            {LANGUAGE_NAMES[option]}
          </option>
        ))}
      </select>
    </label>
  );
}

import { copySpell, type Spell } from '@app/dnd5e';
import type { SrdSpell } from '@app/dnd5e/compendium';
import { Copy, Plus } from 'lucide-react';
import { useState } from 'react';
import { copy } from '../copy.js';
import { Emblem } from '../symbols/Emblem.js';
import type { TextActions } from '../text/RichText.js';
import { useSubmit } from '../ui/use-submit.js';
import { describeSpell, originalNameOf } from './describe.js';
import { PageHeader } from './PageHeader.js';
import { SpellView } from './SpellView.js';

const text = copy.compendium;

interface SpellPageProps extends TextActions {
  readonly spell: SrdSpell;
  readonly receiverName: string | undefined;
  /** Whether the character who would receive it has it already. */
  readonly isKnown: boolean;
  readonly onAdd: () => Promise<void>;
  /** Undefined when there is nowhere to keep the copy. */
  readonly onCopy: ((model: Spell) => void) | undefined;
  readonly backLabel: string;
  readonly onBack: () => void;
}

/** One spell of the SRD, to read, give to a character or start another one from. */
export function SpellPage({
  spell,
  receiverName,
  isKnown,
  onAdd,
  onCopy,
  backLabel,
  onBack,
  ...actions
}: SpellPageProps) {
  const { name } = spell;
  const [added, setAdded] = useState(false);
  const { busy, error, submit } = useSubmit();
  const status =
    receiverName === undefined
      ? ''
      : added
        ? text.added(name, receiverName)
        : isKnown
          ? text.known(receiverName)
          : '';
  return (
    <div className="sheet">
      <PageHeader
        emblem={<Emblem kind="spell" symbol={spell.school} />}
        title={name}
        kind={[originalNameOf(spell), describeSpell(spell)].filter(Boolean).join(' · ')}
        backLabel={backLabel}
        onBack={onBack}
      />
      {receiverName !== undefined && !isKnown && !added && (
        <div className="sheet-actions">
          <button
            type="button"
            className="button button-primary"
            disabled={busy}
            onClick={() => void submit(() => onAdd().then(() => setAdded(true)))}
          >
            <Plus aria-hidden />
            {text.add}
          </button>
        </div>
      )}
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <p role="status" className="given">
        {status}
      </p>
      <SpellView spell={spell} {...actions} />
      {onCopy && (
        <div className="sheet-actions">
          <button type="button" className="button" onClick={() => onCopy(copySpell(spell))}>
            <Copy aria-hidden />
            {text.copy}
          </button>
        </div>
      )}
    </div>
  );
}

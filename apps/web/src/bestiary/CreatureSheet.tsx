import type { Health, HitPointChange } from '@app/dnd5e';
import type { CampaignDetail } from '@app/shared';
import { ArrowLeft, EyeOff } from 'lucide-react';
import type { ReactNode } from 'react';
import { HitPoints } from '../characters/HitPoints.js';
import { RollOptions } from '../chat/RollOptions.js';
import type { Rolls } from '../chat/use-rolls.js';
import { originalNameOf } from '../compendium/describe.js';
import { copy } from '../copy.js';
import { describeCreature } from './describe.js';
import type { Listed } from './search.js';
import { StatBlockView } from './StatBlockView.js';

const text = copy.bestiary;

interface CreatureSheetProps {
  readonly campaign: CampaignDetail;
  /** Undefined for a token with only hit points. */
  readonly creature: Listed | undefined;
  /** What it looks like, beside the name. */
  readonly emblem: ReactNode;
  readonly rolls: Rolls;
  readonly connected: boolean;
  readonly openerOf: (name: string) => (() => void) | undefined;
  /** One of them on the map; without it, this is the page of the bestiary. */
  readonly token?: {
    readonly id: string;
    readonly name: string;
    readonly health: Health | undefined;
    /** The players do not know it is there. */
    readonly isSecret: boolean;
    readonly onHitPoints: (change: HitPointChange) => Promise<void>;
  };
  readonly onBack?: () => void;
  /** Where that goes, when it is not the list. */
  readonly backLabel?: string;
  /** What can be done with the creature. */
  readonly children?: ReactNode;
  /** Its picture, where it can be changed. */
  readonly picture?: ReactNode;
}

/** The game master's sheet of a creature, or of one of them on the map. */
export function CreatureSheet({
  campaign,
  creature,
  emblem,
  rolls,
  connected,
  openerOf,
  token,
  onBack,
  backLabel = copy.compendium.back,
  children,
  picture,
}: CreatureSheetProps) {
  const title = token?.name ?? creature?.name;
  const otherNames = new Set([creature?.name, creature && originalNameOf(creature)]);
  otherNames.delete(title);
  return (
    <div className="sheet">
      <header className="sheet-header">
        {onBack && (
          <button
            type="button"
            className="icon-button"
            aria-label={backLabel}
            title={backLabel}
            onClick={onBack}
          >
            <ArrowLeft aria-hidden />
          </button>
        )}
        {emblem}
        <div>
          <h3>{title}</h3>
          {creature && (
            <p className="muted">
              {[...otherNames, describeCreature(creature.statBlock)].filter(Boolean).join(' · ')}
            </p>
          )}
        </div>
      </header>
      {children && <div className="sheet-actions">{children}</div>}
      {picture}
      {token?.health && <HitPoints health={token.health} onChange={token.onHitPoints} />}
      {creature && (
        <>
          <RollOptions choice={rolls.choice} onChange={rolls.setChoice} campaign={campaign} />
          {token?.isSecret && rolls.choice.to === 'everyone' && (
            <p className="secret-note">
              <EyeOff aria-hidden />
              {text.secretRolls}
            </p>
          )}
          <StatBlockView
            statBlock={creature.statBlock}
            connected={connected}
            openerOf={openerOf}
            onRoll={({ formula, label }) =>
              rolls.roll({ formula, label, secret: false, tokenId: token?.id ?? null })
            }
          />
        </>
      )}
    </div>
  );
}

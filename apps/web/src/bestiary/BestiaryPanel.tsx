import { CHALLENGES, CREATURE_TYPES, SRD_ATTRIBUTION } from '@app/dnd5e';
import { MapPinPlus, Plus } from 'lucide-react';
import { copy } from '../copy.js';
import { Emblem } from '../symbols/Emblem.js';
import { LoadError, Loading } from '../ui/Notice.js';
import { focusOnce } from '../ui/focus-once.js';
import { ToolButton } from '../ui/ToolButton.js';
import { filterCreatures, type BestiaryFilter, type Listed } from './search.js';
import type { Bestiary } from './use-bestiary.js';

const text = copy.bestiary;

interface BestiaryPanelProps {
  readonly bestiary: Bestiary;
  readonly filter: BestiaryFilter;
  readonly onFilter: (filter: BestiaryFilter) => void;
  /** The creature that was open before the list, to go on from there. */
  readonly lastId: string | undefined;
  readonly onOpen: (creatureId: string) => void;
  readonly onCreate: () => void;
  /** Undefined while there is no map or the last one is still on its way. */
  readonly onPlace: ((creatureId: string) => void) | undefined;
  /** New tokens start out of the players' sight. */
  readonly hidden: boolean;
  readonly onHidden: (hidden: boolean) => void;
}

/** Every creature the game master can put on the map: their own and the ones of the SRD. */
export function BestiaryPanel({
  bestiary: { monsters, creatures, pictureOf, failed, retry },
  filter,
  onFilter,
  lastId,
  onOpen,
  onCreate,
  onPlace,
  hidden,
  onHidden,
}: BestiaryPanelProps) {
  const own = filterCreatures(creatures, filter);
  const fromSrd = filterCreatures(monsters ?? [], filter);
  const list = (items: readonly Listed[]) => (
    <ul className="token-list">
      {items.map((creature) => (
        <CreatureRow
          key={creature.id}
          creature={creature}
          imageId={pictureOf(creature.id)}
          wasOpen={creature.id === lastId}
          onOpen={onOpen}
          onPlace={onPlace}
        />
      ))}
    </ul>
  );
  return (
    <>
      <button type="button" className="button button-primary" onClick={onCreate}>
        <Plus aria-hidden />
        {text.create}
      </button>
      <div className="bestiary-filter" role="search">
        <input
          type="search"
          autoComplete="off"
          aria-label={text.search}
          placeholder={text.search}
          value={filter.query}
          onChange={(event) => onFilter({ ...filter, query: event.target.value })}
        />
        <select
          aria-label={text.challenge}
          className={filter.challenge === null ? undefined : 'roll-option-set'}
          value={filter.challenge ?? ''}
          onChange={(event) =>
            onFilter({ ...filter, challenge: CHALLENGES[event.target.selectedIndex - 1] ?? null })
          }
        >
          <option value="">{text.anyChallenge}</option>
          {CHALLENGES.map((challenge) => (
            <option key={challenge} value={challenge}>
              {text.challengeOf(challenge)}
            </option>
          ))}
        </select>
        <select
          aria-label={text.type}
          className={filter.type === null ? undefined : 'roll-option-set'}
          value={filter.type ?? ''}
          onChange={(event) =>
            onFilter({ ...filter, type: CREATURE_TYPES[event.target.selectedIndex - 1] ?? null })
          }
        >
          <option value="">{text.anyType}</option>
          {CREATURE_TYPES.map((type) => (
            <option key={type} value={type}>
              {copy.creatureTypes[type]}
            </option>
          ))}
        </select>
        <label className="check">
          <input
            type="checkbox"
            checked={hidden}
            onChange={(event) => onHidden(event.target.checked)}
          />
          {text.placeHidden}
        </label>
      </div>
      {own.length > 0 && (
        <section aria-label={text.own}>
          <h3>{text.own}</h3>
          {list(own)}
        </section>
      )}
      {failed && <LoadError message={copy.errors['server-error']} onRetry={retry} />}
      {!monsters && !failed && <Loading />}
      {fromSrd.length > 0 && (
        <section aria-label={text.srd}>
          <h3>{text.srd}</h3>
          {list(fromSrd)}
        </section>
      )}
      {monsters && own.length + fromSrd.length === 0 && <p className="muted">{text.nothing}</p>}
      <details className="license">
        <summary>{copy.sheet.license}</summary>
        <p lang="en">{SRD_ATTRIBUTION}</p>
        <p>{text.translated}</p>
      </details>
    </>
  );
}

interface CreatureRowProps {
  readonly creature: Listed;
  readonly imageId: string | undefined;
  readonly wasOpen: boolean;
  readonly onOpen: (creatureId: string) => void;
  readonly onPlace: ((creatureId: string) => void) | undefined;
}

function CreatureRow({
  creature: { id, name, statBlock },
  imageId,
  wasOpen,
  onOpen,
  onPlace,
}: CreatureRowProps) {
  return (
    <li className="creature-row">
      <button
        ref={wasOpen ? focusOnce : undefined}
        type="button"
        className="token-row"
        onClick={() => onOpen(id)}
      >
        <Emblem kind="creature" symbol={statBlock.type} imageId={imageId} />
        <span className="character-row">
          <strong>{name}</strong>
          <span className="muted">{copy.creatureTypes[statBlock.type]}</span>
        </span>
        <span className="muted">{text.challengeOf(statBlock.challenge)}</span>
      </button>
      <ToolButton
        icon={MapPinPlus}
        label={text.placeOne(name)}
        disabled={!onPlace}
        onClick={() => onPlace?.(id)}
      />
    </li>
  );
}

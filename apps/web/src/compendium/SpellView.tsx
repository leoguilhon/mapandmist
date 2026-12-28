import type { Spell } from '@app/dnd5e';
import { copy } from '../copy.js';
import { RichText, type TextActions } from '../text/RichText.js';
import { Fact } from '../ui/Fact.js';
import { describeComponents, describeDuration } from './describe.js';

const text = copy.spells;

/** What a spell takes and does. */
export function SpellView({ spell, ...actions }: { readonly spell: Spell } & TextActions) {
  const { castingTime, range, classes, save, ritual } = spell;
  const components = describeComponents(spell);
  return (
    <>
      <dl className="stat-facts">
        {castingTime && (
          <Fact label={text.facts.castingTime}>
            {ritual ? `${castingTime} (${text.ritual})` : castingTime}
          </Fact>
        )}
        {range && <Fact label={text.facts.range}>{range}</Fact>}
        {components && <Fact label={text.facts.components}>{components}</Fact>}
        {spell.duration && <Fact label={text.facts.duration}>{describeDuration(spell)}</Fact>}
        {save && <Fact label={text.facts.save}>{copy.rules.abilities[save]}</Fact>}
        {classes.length > 0 && (
          <Fact label={text.facts.classes}>
            {classes.map((caster) => text.casters[caster]).join(', ')}
          </Fact>
        )}
      </dl>
      {spell.text && <RichText {...actions}>{spell.text}</RichText>}
    </>
  );
}

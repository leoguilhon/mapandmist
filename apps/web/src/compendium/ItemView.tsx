import type { Item } from '@app/dnd5e';
import { signed } from '../characters/format.js';
import { copy } from '../copy.js';
import { RichText, type TextActions } from '../text/RichText.js';
import { Fact } from '../ui/Fact.js';
import { describeArmor, describeProperties, formatCost, formatWeight } from './describe.js';

const text = copy.items;

/** What an item is and does. */
export function ItemView({ item, ...actions }: { readonly item: Item } & TextActions) {
  const { attunement, weapon, armor, cost, weight } = item;
  const properties = weapon && describeProperties(weapon);
  return (
    <>
      {attunement !== null && <p className="muted">{text.attunement(attunement)}</p>}
      <dl className="stat-facts">
        {weapon?.damage && (
          <Fact label={text.facts.damage}>
            {[weapon.damage, weapon.damageType].filter(Boolean).join(' ')}
          </Fact>
        )}
        {weapon && weapon.bonus !== 0 && (
          <Fact label={text.facts.bonus}>{text.weaponBonus(signed(weapon.bonus))}</Fact>
        )}
        {weapon?.range && <Fact label={text.facts.range}>{weapon.range}</Fact>}
        {properties && <Fact label={text.facts.properties}>{properties}</Fact>}
        {armor && <Fact label={text.facts.armorClass}>{describeArmor(armor)}</Fact>}
        {armor && armor.strength > 0 && <Fact label={text.facts.strength}>{armor.strength}</Fact>}
        {armor?.noisy && <Fact label={text.facts.stealth}>{text.noisy}</Fact>}
        {cost > 0 && <Fact label={text.facts.cost}>{formatCost(cost)}</Fact>}
        {weight > 0 && <Fact label={text.facts.weight}>{formatWeight(weight)}</Fact>}
      </dl>
      {item.text && <RichText {...actions}>{item.text}</RichText>}
    </>
  );
}

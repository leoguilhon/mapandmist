import { newStatBlock } from '@app/dnd5e';
import { inEachLanguage } from '../in-each-language.js';
import type { ReadyCreature } from '../ready-campaign.js';

export const CREATURES = inEachLanguage<readonly ReadyCreature[]>((say) => [
  {
    id: 'magpie',
    name: say('Magpie', 'Gralha'),
    color: '#ff7d5c',
    statBlock: {
      ...newStatBlock(),
      ...{ size: 'medium', type: 'humanoid', subtype: say('human', 'humana') },
      alignment: say('chaotic neutral', 'caótica e neutra'),
      ...{ armorClass: 14, armorNote: say('leather', 'couro'), hitPoints: 27, hitDice: '5d8 + 5' },
      speed: say('30 ft.', '9 m'),
      abilities: {
        ...{ strength: 11, dexterity: 16, constitution: 12 },
        ...{ intelligence: 13, wisdom: 11, charisma: 14 },
      },
      skills: { deception: 4, perception: 2, stealth: 5 },
      senses: say('passive Perception 12', 'Percepção passiva 12'),
      languages: say('Common, thieves’ cant', 'Comum, gíria de ladrões'),
      challenge: '1/2',
      traits: [
        {
          name: say('Not Worth Dying For', 'Não Vale a Vida'),
          text: say(
            'Magpie gives up with 7 hit points or less, or as soon as the lamp is lit.',
            'Gralha se rende com 7 pontos de vida ou menos, ou assim que a lâmpada é acesa.',
          ),
        },
      ],
      actions: [
        {
          name: say('Rapier', 'Rapieira'),
          text: say(
            'Melee Weapon Attack: +5 to hit, reach 5 ft., one target. Hit: 7 (1d8 + 3) piercing damage.',
            'Ataque corpo a corpo com arma: +5 para acertar, alcance 1,5 m, um alvo. Acerto: 7 (1d8 + 3) de dano perfurante.',
          ),
        },
        {
          name: say('Dagger', 'Adaga'),
          text: say(
            'Ranged Weapon Attack: +5 to hit, range 20/60 ft., one target. Hit: 5 (1d4 + 3) piercing damage.',
            'Ataque à distância com arma: +5 para acertar, distância 6/18 m, um alvo. Acerto: 5 (1d4 + 3) de dano perfurante.',
          ),
        },
      ],
      reactions: [
        {
          name: say('Parry', 'Aparar'),
          text: say(
            'Magpie adds 2 to her AC against one melee attack that would hit her. To do so, she must see the attacker and be holding her rapier.',
            'Gralha soma 2 à CA contra um ataque corpo a corpo que a acertaria. Para isso, precisa ver quem ataca e estar com a rapieira na mão.',
          ),
        },
      ],
    },
  },
]);

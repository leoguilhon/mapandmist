import { newStatBlock } from '@app/dnd5e';
import { inEachLanguage } from '../in-each-language.js';
import { prose } from '../prose.js';
import type { ReadyCreature } from '../ready-campaign.js';

export const CREATURES = inEachLanguage<readonly ReadyCreature[]>((say) => [
  {
    id: 'sister-vesna',
    name: say('Sister Miriam', 'Irmã Miriam'),
    color: '#c79bff',
    statBlock: {
      ...newStatBlock(),
      ...{ size: 'medium', type: 'humanoid', subtype: say('human', 'humana') },
      alignment: say('neutral', 'neutra'),
      ...{ armorClass: 12, armorNote: say('leather', 'couro'), hitPoints: 27, hitDice: '6d8' },
      speed: say('30 ft.', '9 m'),
      abilities: {
        ...{ strength: 10, dexterity: 12, constitution: 11 },
        ...{ intelligence: 12, wisdom: 15, charisma: 13 },
      },
      saves: { wisdom: 4 },
      skills: { medicine: 4, religion: 3, persuasion: 3 },
      senses: say('passive Perception 12', 'Percepção passiva 12'),
      languages: say('Common, Celestial', 'Comum, Celestial'),
      challenge: '1/2',
      traits: [
        {
          name: say('Voice from the Other Side', 'Voz do Outro Lado'),
          text: say(
            'While the door has marks still lit, Miriam has advantage on saving throws against being charmed or frightened. If she stops believing the voice, she loses this trait and stops fighting.',
            'Enquanto a porta tiver riscos acesos, Miriam tem vantagem nas salvaguardas para não ficar enfeitiçada ou amedrontada. Se ela deixar de acreditar na voz, perde esta característica e para de lutar.',
          ),
        },
        {
          name: say('Spellcasting', 'Conjuração'),
          text: say(
            prose`
              Miriam is a 2nd-level spellcaster. Her spellcasting ability is Wisdom (spell save DC 12, +4 to hit with spell attacks). She has the following cleric spells prepared:
              Cantrips (at will): light, sacred flame, thaumaturgy
              1st level (3 slots): bless, command, cure wounds, sanctuary
            `,
            prose`
              Miriam é uma conjuradora de 2º nível. Seu atributo de conjuração é Sabedoria (CD da salvaguarda das magias 12, +4 para acertar com ataques de magia). Ela tem as seguintes magias de clérigo preparadas:
              Truques (à vontade): luz, chama sagrada, taumaturgia
              1º nível (3 espaços): bênção, comando, curar ferimentos, santuário
            `,
          ),
        },
      ],
      actions: [
        {
          name: say('Staff', 'Cajado'),
          text: say(
            'Melee Weapon Attack: +2 to hit, reach 5 ft., one target. Hit: 3 (1d6) bludgeoning damage.',
            'Ataque corpo a corpo com arma: +2 para acertar, alcance 1,5 m, um alvo. Acerto: 3 (1d6) de dano de concussão.',
          ),
        },
        {
          name: say('Sacred Flame', 'Chama Sagrada'),
          text: say(
            'A creature Miriam can see within 60 feet must succeed on a DC 12 Dexterity saving throw or take 4 (1d8) radiant damage.',
            'Uma criatura que Miriam consiga ver a até 18 m deve passar em uma salvaguarda de Destreza CD 12 ou sofre 4 (1d8) de dano radiante.',
          ),
        },
        {
          name: say('Breath of the River (Recharge 5–6)', 'Fôlego do Rio (Recarga 5–6)'),
          text: say(
            'The water of the channel rises and wraps around a creature within 30 feet. The target must succeed on a DC 12 Constitution saving throw or take 7 (2d6) bludgeoning damage and be unable to speak until the end of its next turn.',
            'A água do canal se ergue e envolve uma criatura a até 9 m. O alvo deve passar em uma salvaguarda de Constituição CD 12 ou sofre 7 (2d6) de dano de concussão e não pode falar até o fim do próximo turno dele.',
          ),
        },
      ],
    },
  },
]);

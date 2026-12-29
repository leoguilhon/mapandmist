import { newStatBlock } from '@app/dnd5e';
import { inEachLanguage } from '../in-each-language.js';
import type { ReadyCreature } from '../ready-campaign.js';

export const CREATURES = inEachLanguage<readonly ReadyCreature[]>((say) => [
  {
    id: 'jarl-skadrun',
    name: 'Hargrave',
    color: '#5cc8ff',
    statBlock: {
      ...newStatBlock(),
      ...{ size: 'huge', type: 'giant' },
      alignment: say('neutral evil', 'neutro e mau'),
      ...{ armorClass: 15, armorNote: say('ice and hides', 'gelo e peles') },
      ...{ hitPoints: 126, hitDice: '11d12 + 55' },
      speed: say('40 ft.', '12 m'),
      abilities: {
        ...{ strength: 22, dexterity: 9, constitution: 20 },
        ...{ intelligence: 11, wisdom: 12, charisma: 16 },
      },
      saves: { constitution: 8, wisdom: 4, charisma: 6 },
      skills: { athletics: 9, intimidation: 6, perception: 4 },
      immunities: say('cold', 'frio'),
      senses: say('passive Perception 14', 'Percepção passiva 14'),
      languages: say('Common, Giant', 'Comum, Gigante'),
      challenge: '7',
      traits: [
        {
          name: say('Winter’s Armor', 'Armadura do Inverno'),
          text: say(
            'Hargrave wears the winter itself. He has resistance to all damage except fire. When someone within 60 feet beats the rhythm of the thaw on the Thaw Drum, the armor cracks: until the end of that person’s next turn he loses this resistance and his Armor Class is 13.',
            'Hargrave veste o próprio inverno. Tem resistência a todo dano, menos fogo. Quando alguém a até 18 m bate o ritmo do degelo no Tambor do Degelo, a armadura racha: até o fim do próximo turno dessa pessoa, ele perde essa resistência, e a Classe de Armadura dele é 13.',
          ),
        },
        {
          name: say('Blue Fire', 'Fogo Azul'),
          text: say(
            'While the blue fire burns in his hall, Hargrave regains 10 hit points at the start of each of his turns if he has at least 1 hit point and stands within 60 feet of it.',
            'Enquanto o fogo azul arde no salão dele, Hargrave recupera 10 pontos de vida no começo de cada um dos seus turnos, se tiver pelo menos 1 ponto de vida e estiver a até 18 m do fogo.',
          ),
        },
        {
          name: say('Too Big for the Small', 'Grande Demais para o Pequeno'),
          text: say(
            'Hargrave has disadvantage on attack rolls against a creature that is under a table or behind a pillar of his hall.',
            'Hargrave tem desvantagem nas jogadas de ataque contra uma criatura que esteja debaixo de uma mesa ou atrás de um pilar do salão dele.',
          ),
        },
      ],
      actions: [
        {
          name: say('Multiattack', 'Ataques Múltiplos'),
          text: say(
            'Hargrave makes two attacks with his axe, or one with his axe and one kick.',
            'Hargrave faz dois ataques com o machado, ou um com o machado e um chute.',
          ),
        },
        {
          name: say('Axe', 'Machado'),
          text: say(
            'Melee Weapon Attack: +9 to hit, reach 10 ft., one target. Hit: 17 (2d10 + 6) slashing damage.',
            'Ataque corpo a corpo com arma: +9 para acertar, alcance 3 m, um alvo. Acerto: 17 (2d10 + 6) de dano cortante.',
          ),
        },
        {
          name: say('Kick', 'Chute'),
          text: say(
            'Melee Weapon Attack: +9 to hit, reach 5 ft., one target. Hit: 11 (1d10 + 6) bludgeoning damage, and a Medium or smaller target must succeed on a DC 16 Strength saving throw or be pushed 10 feet and knocked prone.',
            'Ataque corpo a corpo com arma: +9 para acertar, alcance 1,5 m, um alvo. Acerto: 11 (1d10 + 6) de dano de concussão, e um alvo Médio ou menor deve passar em uma salvaguarda de Força CD 16 ou é empurrado 3 m e cai no chão.',
          ),
        },
        {
          name: say('Thrown Bench', 'Banco Arremessado'),
          text: say(
            'Ranged Weapon Attack: +9 to hit, range 60/180 ft., one target. Hit: 17 (2d10 + 6) bludgeoning damage.',
            'Ataque à distância com arma: +9 para acertar, distância 18/54 m, um alvo. Acerto: 17 (2d10 + 6) de dano de concussão.',
          ),
        },
        {
          name: say('Blow the Winter Horn', 'Soprar a Trompa do Inverno'),
          text: say(
            'Only within 5 feet of the horn, and not twice in a row. A blizzard fills a 40-foot cone. Each creature there must make a DC 15 Constitution saving throw. It takes 28 (8d6) cold damage and its speed is halved until the end of its next turn on a failed save, or takes half as much damage and nothing else on a successful one.',
            'Só a até 1,5 m da trompa, e nunca duas vezes seguidas. Uma nevasca enche um cone de 12 m. Cada criatura ali deve fazer uma salvaguarda de Constituição CD 15. Se falhar, sofre 28 (8d6) de dano de frio e tem o deslocamento reduzido à metade até o fim do próximo turno dela. Se passar, sofre só metade do dano.',
          ),
        },
      ],
    },
  },
]);

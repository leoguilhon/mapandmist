import { newStatBlock } from '@app/dnd5e';
import { inEachLanguage } from '../in-each-language.js';
import type { ReadyCreature } from '../ready-campaign.js';

export const CREATURES = inEachLanguage<readonly ReadyCreature[]>((say) => [
  {
    id: 'king-grolk',
    name: say('King Grolk', 'Rei Grolk'),
    color: '#ffd166',
    statBlock: {
      ...newStatBlock(),
      ...{ size: 'small', type: 'humanoid', subtype: say('goblinoid', 'goblinoide') },
      alignment: say('neutral evil', 'neutro e mau'),
      armorClass: 14,
      armorNote: say('leather, magic cape', 'couro, capa mágica'),
      ...{ hitPoints: 18, hitDice: '4d6 + 4' },
      speed: say('30 ft.', '9 m'),
      abilities: {
        ...{ strength: 9, dexterity: 14, constitution: 12 },
        ...{ intelligence: 11, wisdom: 9, charisma: 14 },
      },
      skills: { deception: 4, stealth: 6 },
      senses: say(
        'darkvision 60 ft., passive Perception 9',
        'visão no escuro 18 m, Percepção passiva 9',
      ),
      languages: say('Common, Goblin', 'Comum, Goblin'),
      challenge: '1/2',
      traits: [
        {
          name: say('Royal Cape', 'Capa Real'),
          text: say(
            'Grolk wears a Cloak of Protection. Its bonus is already included in his Armor Class; he also has +1 on saving throws.',
            'Grolk usa um Manto da Proteção. O bônus já está incluído na Classe de Armadura; ele também tem +1 nas salvaguardas.',
          ),
        },
        {
          name: say('Royal Order', 'Ordem Real'),
          text: say(
            'As a bonus action, Grolk shouts at one goblin or bugbear within 30 feet that can hear him. It can immediately move up to half its speed without provoking opportunity attacks.',
            'Com uma ação bônus, Grolk berra com um goblin ou bugbear a até 9 m que consiga ouvi-lo. Ele pode se mover na mesma hora até metade do deslocamento sem provocar ataques de oportunidade.',
          ),
        },
      ],
      actions: [
        {
          name: say('Scepter', 'Cetro'),
          text: say(
            'Melee Weapon Attack: +4 to hit, reach 5 ft., one target. Hit: 5 (1d6 + 2) bludgeoning damage. It is a soup ladle.',
            'Ataque corpo a corpo com arma: +4 para acertar, alcance 1,5 m, um alvo. Acerto: 5 (1d6 + 2) de dano de concussão. É uma concha de sopa.',
          ),
        },
        {
          name: say('Throwing Spoon', 'Colher de Arremesso'),
          text: say(
            'Ranged Weapon Attack: +4 to hit, range 20/60 ft., one target. Hit: 4 (1d4 + 2) piercing damage. They are sharpened.',
            'Ataque à distância com arma: +4 para acertar, distância 6/18 m, um alvo. Acerto: 4 (1d4 + 2) de dano perfurante. Elas são afiadas.',
          ),
        },
      ],
    },
  },
  {
    id: 'urgat',
    name: say('Urgat Stonefist', 'Urgat Punho-de-Pedra'),
    color: '#c5d88c',
    statBlock: {
      ...newStatBlock(),
      ...{ size: 'medium', type: 'humanoid', subtype: 'orc' },
      alignment: say('chaotic evil', 'caótico e mau'),
      ...{ armorClass: 15, armorNote: say('chain shirt', 'cota de anéis leve') },
      ...{ hitPoints: 75, hitDice: '10d8 + 30' },
      speed: say('30 ft.', '9 m'),
      abilities: {
        ...{ strength: 18, dexterity: 12, constitution: 16 },
        ...{ intelligence: 11, wisdom: 12, charisma: 15 },
      },
      saves: { strength: 6, constitution: 5 },
      skills: { intimidation: 4 },
      senses: say(
        'darkvision 60 ft., passive Perception 11',
        'visão no escuro 18 m, Percepção passiva 11',
      ),
      languages: say('Common, Orc', 'Comum, Orc'),
      challenge: '3',
      traits: [
        {
          name: say('Forward!', 'Avante!'),
          text: say(
            'As a bonus action, Urgat and each orc within 30 feet that can hear him can move up to half their speed toward an enemy they can see.',
            'Com uma ação bônus, Urgat e cada orc a até 9 m que consiga ouvi-lo podem se mover até metade do deslocamento em direção a um inimigo que vejam.',
          ),
        },
      ],
      actions: [
        {
          name: say('Multiattack', 'Ataques Múltiplos'),
          text: say(
            'Urgat makes two attacks: one with his battleaxe and one with his stone fist.',
            'Urgat faz dois ataques: um com o machado de batalha e um com o punho de pedra.',
          ),
        },
        {
          name: say('Battleaxe', 'Machado de Batalha'),
          text: say(
            'Melee Weapon Attack: +6 to hit, reach 5 ft., one target. Hit: 8 (1d8 + 4) slashing damage.',
            'Ataque corpo a corpo com arma: +6 para acertar, alcance 1,5 m, um alvo. Acerto: 8 (1d8 + 4) de dano cortante.',
          ),
        },
        {
          name: say('Stone Fist', 'Punho de Pedra'),
          text: say(
            'Melee Weapon Attack: +6 to hit, reach 5 ft., one target. Hit: 7 (1d6 + 4) bludgeoning damage, and a Medium or smaller target must succeed on a DC 14 Strength saving throw or be knocked prone.',
            'Ataque corpo a corpo com arma: +6 para acertar, alcance 1,5 m, um alvo. Acerto: 7 (1d6 + 4) de dano de concussão, e um alvo Médio ou menor deve passar em uma salvaguarda de Força CD 14 ou cai no chão.',
          ),
        },
        {
          name: say('Javelin', 'Azagaia'),
          text: say(
            'Melee or Ranged Weapon Attack: +6 to hit, reach 5 ft. or range 30/120 ft., one target. Hit: 7 (1d6 + 4) piercing damage.',
            'Ataque corpo a corpo ou à distância com arma: +6 para acertar, alcance 1,5 m ou distância 9/36 m, um alvo. Acerto: 7 (1d6 + 4) de dano perfurante.',
          ),
        },
      ],
    },
  },
  {
    id: 'emberwing',
    name: say('Emberwing', 'Asa-de-Brasa'),
    color: '#ff7d5c',
    statBlock: {
      ...newStatBlock(),
      ...{ size: 'large', type: 'dragon' },
      alignment: say('chaotic evil', 'caótico e mau'),
      ...{ armorClass: 17, armorNote: say('natural armor', 'armadura natural') },
      ...{ hitPoints: 127, hitDice: '15d10 + 45' },
      speed: say('40 ft., climb 40 ft., fly 40 ft.', '12 m, escalada 12 m, voo 12 m'),
      abilities: {
        ...{ strength: 19, dexterity: 10, constitution: 17 },
        ...{ intelligence: 13, wisdom: 11, charisma: 17 },
      },
      saves: { dexterity: 3, constitution: 6, wisdom: 3, charisma: 6 },
      skills: { perception: 6, stealth: 3 },
      immunities: say('fire', 'fogo'),
      senses: say(
        'blindsight 30 ft., darkvision 120 ft., passive Perception 16',
        'percepção às cegas 9 m, visão no escuro 36 m, Percepção passiva 16',
      ),
      languages: say('Common, Draconic', 'Comum, Dracônico'),
      challenge: '7',
      traits: [
        {
          name: say('Old Wound', 'Ferida Antiga'),
          text: say(
            'Emberwing’s left wing never healed: it can’t fly higher than 20 feet and lands at the end of each of its turns. When it takes a critical hit, or any hit from Sir Aldric’s sword, the wound reopens and its flying speed becomes 0 until the end of the fight.',
            'A asa esquerda de Asa-de-Brasa nunca sarou: ele não voa a mais de 6 m do chão e pousa no fim de cada um dos seus turnos. Quando sofre um acerto crítico, ou qualquer acerto da espada de Dom Aldric, a ferida se reabre e o deslocamento de voo dele passa a ser 0 até o fim da luta.',
          ),
        },
        {
          name: say('Greed', 'Ganância'),
          text: say(
            'If Emberwing can see a creature that has taken some of its gold since its last turn, it has disadvantage on attack rolls against anyone else.',
            'Se Asa-de-Brasa vir uma criatura que pegou parte do ouro dele desde o último turno, tem desvantagem nas jogadas de ataque contra qualquer outra.',
          ),
        },
      ],
      actions: [
        {
          name: say('Multiattack', 'Ataques Múltiplos'),
          text: say(
            'Emberwing makes three attacks: one with its bite and two with its claws.',
            'Asa-de-Brasa faz três ataques: um com a mordida e dois com as garras.',
          ),
        },
        {
          name: say('Bite', 'Mordida'),
          text: say(
            'Melee Weapon Attack: +7 to hit, reach 10 ft., one target. Hit: 15 (2d10 + 4) piercing damage plus 3 (1d6) fire damage.',
            'Ataque corpo a corpo com arma: +7 para acertar, alcance 3 m, um alvo. Acerto: 15 (2d10 + 4) de dano perfurante mais 3 (1d6) de dano de fogo.',
          ),
        },
        {
          name: say('Claw', 'Garra'),
          text: say(
            'Melee Weapon Attack: +7 to hit, reach 5 ft., one target. Hit: 11 (2d6 + 4) slashing damage.',
            'Ataque corpo a corpo com arma: +7 para acertar, alcance 1,5 m, um alvo. Acerto: 11 (2d6 + 4) de dano cortante.',
          ),
        },
        {
          name: say('Fire Breath (Recharge 5–6)', 'Sopro de Fogo (Recarga 5–6)'),
          text: say(
            'Emberwing exhales fire in a 30-foot cone. Each creature in that area must make a DC 14 Dexterity saving throw, taking 35 (10d6) fire damage on a failed save, or half as much damage on a successful one.',
            'Asa-de-Brasa sopra fogo em um cone de 9 m. Cada criatura nessa área deve fazer uma salvaguarda de Destreza CD 14. Sofre 35 (10d6) de dano de fogo se falhar, ou metade se passar.',
          ),
        },
      ],
    },
  },
]);

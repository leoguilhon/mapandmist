import { newStatBlock } from '@app/dnd5e';
import { inEachLanguage } from '../in-each-language.js';
import type { ReadyCreature } from '../ready-campaign.js';

export const CREATURES = inEachLanguage<readonly ReadyCreature[]>((say) => [
  {
    id: 'madame-goose',
    name: 'Augusta',
    color: '#e8ebe4',
    statBlock: {
      ...newStatBlock(),
      ...{ size: 'small', type: 'beast' },
      alignment: say('unaligned', 'sem alinhamento'),
      ...{ armorClass: 11, hitPoints: 5, hitDice: '1d6 + 2' },
      speed: say(
        '25 ft., fly 30 ft. (briefly, and with complaints)',
        '7,5 m, voo 9 m (pouco, e reclamando)',
      ),
      abilities: {
        ...{ strength: 6, dexterity: 12, constitution: 14 },
        ...{ intelligence: 3, wisdom: 14, charisma: 13 },
      },
      skills: { perception: 4, intimidation: 3 },
      senses: say('passive Perception 14', 'Percepção passiva 14'),
      languages: '—',
      challenge: '0',
      traits: [
        {
          name: say('Light Sleeper', 'Sono Leve'),
          text: say(
            'Augusta can’t be surprised, and nobody within 30 feet of her is surprised either, whether they like it or not.',
            'Augusta não pode ser surpreendida, e ninguém a até 9 m dela é surpreendido, querendo ou não.',
          ),
        },
      ],
      actions: [
        {
          name: say('Peck', 'Bicada'),
          text: say(
            'Melee Weapon Attack: +3 to hit, reach 5 ft., one target. Hit: 1 piercing damage, and the dignity of the target.',
            'Ataque corpo a corpo com arma: +3 para acertar, alcance 1,5 m, um alvo. Acerto: 1 de dano perfurante, e a dignidade do alvo.',
          ),
        },
      ],
      reactions: [
        {
          name: say('Honk (Once per Fight)', 'Grasnado (Uma Vez por Luta)'),
          text: say(
            'When an enemy she can see attacks somebody who has fed her, Augusta honks. That attack is made with disadvantage.',
            'Quando um inimigo que ela vê ataca alguém que já lhe deu comida, Augusta grasna. Esse ataque é feito com desvantagem.',
          ),
        },
      ],
    },
  },
  {
    id: 'empty-coachman',
    name: say('The Coachman', 'O Cocheiro'),
    color: '#c79bff',
    statBlock: {
      ...newStatBlock(),
      ...{ size: 'medium', type: 'construct' },
      alignment: say('unaligned', 'sem alinhamento'),
      ...{ armorClass: 13, armorNote: say('stiff old leather', 'couro velho e duro') },
      ...{ hitPoints: 22, hitDice: '4d8 + 4' },
      speed: say('30 ft.', '9 m'),
      abilities: {
        ...{ strength: 14, dexterity: 13, constitution: 13 },
        ...{ intelligence: 6, wisdom: 10, charisma: 5 },
      },
      immunities: say('poison, psychic', 'psíquico, veneno'),
      conditionImmunities: say(
        'charmed, exhaustion, frightened, poisoned',
        'amedrontado, enfeitiçado, envenenado, exaustão',
      ),
      senses: say(
        'blindsight 60 ft., passive Perception 10',
        'percepção às cegas 18 m, Percepção passiva 10',
      ),
      languages: say('understands Common, but has no mouth', 'entende Comum, mas não tem boca'),
      challenge: '1/2',
      traits: [
        {
          name: say('Nobody Inside', 'Ninguém Dentro'),
          text: say(
            'It is a coat, a hat, a pair of gloves, and a pair of boots. When it drops to 0 hit points, they fall to the ground and are only clothes again until the next midnight.',
            'É um casaco, um chapéu, um par de luvas e um par de botas. Quando cai a 0 pontos de vida, tudo desaba e volta a ser só roupa até a meia-noite seguinte.',
          ),
        },
        {
          name: say('Where Is My Hat', 'Cadê o Meu Chapéu'),
          text: say(
            'A creature next to the Coachman can use its action to take the hat with a DC 13 Dexterity (Sleight of Hand) or Strength (Athletics) check. While somebody else has the hat, the Coachman attacks with disadvantage.',
            'Uma criatura ao lado do Cocheiro pode usar a ação para pegar o chapéu com um teste de Destreza (Prestidigitação) ou Força (Atletismo) CD 13. Enquanto outra pessoa está com o chapéu, o Cocheiro ataca com desvantagem.',
          ),
        },
      ],
      actions: [
        {
          name: say('Whip', 'Chicote'),
          text: say(
            'Melee Weapon Attack: +4 to hit, reach 10 ft., one target. Hit: 5 (1d6 + 2) slashing damage, and the target is pulled 5 feet toward the Coachman.',
            'Ataque corpo a corpo com arma: +4 para acertar, alcance 3 m, um alvo. Acerto: 5 (1d6 + 2) de dano cortante, e o alvo é puxado 1,5 m na direção do Cocheiro.',
          ),
        },
      ],
    },
  },
  {
    id: 'secretary-hush',
    name: say('Secretary Blackwood', 'Secretário Blackwood'),
    color: '#5cc8ff',
    statBlock: {
      ...newStatBlock(),
      ...{ size: 'medium', type: 'humanoid', subtype: say('human', 'humano') },
      alignment: say('lawful evil', 'leal e mau'),
      ...{ armorClass: 13, armorNote: say('padded coat', 'casaco forrado') },
      ...{ hitPoints: 27, hitDice: '6d8' },
      speed: say('30 ft.', '9 m'),
      abilities: {
        ...{ strength: 10, dexterity: 14, constitution: 10 },
        ...{ intelligence: 16, wisdom: 12, charisma: 15 },
      },
      saves: { intelligence: 5 },
      skills: { deception: 6, insight: 3, investigation: 5, persuasion: 4 },
      senses: say('passive Perception 11', 'Percepção passiva 11'),
      languages: say(
        'Common, Elvish, and the language of forms',
        'Comum, Élfico e a língua dos formulários',
      ),
      challenge: '1',
      traits: [
        {
          name: say('Always a Way Out', 'Sempre uma Saída'),
          text: say(
            'On each of his turns, Blackwood can use a bonus action to Dash, Disengage, or Hide.',
            'Em cada um dos seus turnos, Blackwood pode usar uma ação bônus para Disparar, Desengajar ou se Esconder.',
          ),
        },
        {
          name: say('Not Paid Enough', 'Não Me Pagam para Isso'),
          text: say(
            'With 9 hit points or fewer, Blackwood drops the sword, straightens his cuffs, and offers terms.',
            'Com 9 pontos de vida ou menos, Blackwood solta a espada, ajeita os punhos da camisa e propõe um acordo.',
          ),
        },
      ],
      actions: [
        {
          name: say('Multiattack', 'Ataques Múltiplos'),
          text: say(
            'Blackwood attacks twice with his thin sword.',
            'Blackwood ataca duas vezes com a espada fina.',
          ),
        },
        {
          name: say('Thin Sword', 'Espada Fina'),
          text: say(
            'Melee Weapon Attack: +4 to hit, reach 5 ft., one target. Hit: 5 (1d6 + 2) piercing damage.',
            'Ataque corpo a corpo com arma: +4 para acertar, alcance 1,5 m, um alvo. Acerto: 5 (1d6 + 2) de dano perfurante.',
          ),
        },
        {
          name: say('Blotting Sand (Recharge 5–6)', 'Areia de Secar Tinta (Recarga 5–6)'),
          text: say(
            'Blackwood throws fine sand in the face of one creature within 5 feet of him. It must succeed on a DC 12 Constitution saving throw or be blinded until the end of its next turn.',
            'Blackwood joga areia fina no rosto de uma criatura a até 1,5 m. Ela deve passar em uma salvaguarda de Constituição CD 12 ou fica cega até o fim do próximo turno dela.',
          ),
        },
      ],
    },
  },
  {
    id: 'lord-gloam',
    name: say('Lord Ravenshaw', 'Lorde Ravenshaw'),
    color: '#ff7d5c',
    statBlock: {
      ...newStatBlock(),
      ...{ size: 'medium', type: 'undead' },
      alignment: say('lawful evil', 'leal e mau'),
      ...{ armorClass: 14, armorNote: say('never quite where he seems', 'nunca bem onde parece') },
      ...{ hitPoints: 45, hitDice: '6d8 + 18' },
      speed: say('30 ft., climb 30 ft.', '9 m, escalada 9 m'),
      abilities: {
        ...{ strength: 14, dexterity: 16, constitution: 16 },
        ...{ intelligence: 13, wisdom: 12, charisma: 17 },
      },
      saves: { dexterity: 5, wisdom: 3 },
      skills: { insight: 3, perception: 3, performance: 5, persuasion: 5 },
      resistances: say('necrotic', 'necrótico'),
      senses: say(
        'darkvision 120 ft., passive Perception 13',
        'visão no escuro 36 m, Percepção passiva 13',
      ),
      languages: say(
        'Common, in an accent nobody has anymore',
        'Comum, com um sotaque que ninguém mais tem',
      ),
      challenge: '3',
      traits: [
        {
          name: say('Good Manners', 'Bons Modos'),
          text: say(
            'Lord Ravenshaw makes as many attacks on his turn as there are characters facing him: one against one, two against two, three against three. He has 45 hit points against one character, 65 against two, and 85 against three.',
            'Lorde Ravenshaw faz, no turno dele, tantos ataques quantos forem os personagens que o enfrentam: um contra um, dois contra dois, três contra três. Tem 45 pontos de vida contra um personagem, 65 contra dois e 85 contra três.',
          ),
        },
        {
          name: say('Borrowed Time', 'Tempo Emprestado'),
          text: say(
            'Lord Ravenshaw regains 5 hit points at the start of his turn if he has at least 1. He doesn’t if, since his last turn, he took radiant damage, touched running water, or stood in sunlight.',
            'Lorde Ravenshaw recupera 5 pontos de vida no começo do seu turno, se tiver pelo menos 1. Isso não acontece se, desde o último turno dele, ele sofreu dano radiante, tocou em água corrente ou ficou sob a luz do sol.',
          ),
        },
        {
          name: say('What He Cannot Do', 'O Que Ele Não Pode'),
          text: say(
            'He casts no reflection, he can’t cross running water on his own feet, and when the music is over he has to go home like everybody else. That is why it is never over.',
            'Ele não tem reflexo, não atravessa água corrente com os próprios pés e, quando a música acaba, tem que ir para casa como todo mundo. É por isso que ela nunca acaba.',
          ),
        },
        {
          name: say('Not the Ending', 'O Final, Não'),
          text: say(
            'Whoever holds a Piece of the Last Page in one hand is immune to “Please, Sit”.',
            'Quem segura em uma das mãos um Pedaço da Última Página é imune a “Sente-se, Por Favor”.',
          ),
        },
      ],
      actions: [
        {
          name: say('Sword Cane', 'Bengala-Espada'),
          text: say(
            'Melee Weapon Attack: +5 to hit, reach 5 ft., one target. Hit: 7 (1d8 + 3) piercing damage.',
            'Ataque corpo a corpo com arma: +5 para acertar, alcance 1,5 m, um alvo. Acerto: 7 (1d8 + 3) de dano perfurante.',
          ),
        },
        {
          name: say('Cold Hand', 'Mão Fria'),
          text: say(
            'Melee Spell Attack: +5 to hit, reach 5 ft., one creature. Hit: 7 (2d6) necrotic damage, and a grey hair.',
            'Ataque corpo a corpo com magia: +5 para acertar, alcance 1,5 m, uma criatura. Acerto: 7 (2d6) de dano necrótico, e um fio de cabelo branco.',
          ),
        },
        {
          name: say('Please, Sit (Recharge 5–6)', 'Sente-se, Por Favor (Recarga 5–6)'),
          text: say(
            'One creature within 30 feet that can hear him must succeed on a DC 13 Wisdom saving throw or sit down on whatever is nearest. It can’t move or attack until the end of its next turn, or until it takes damage.',
            'Uma criatura a até 9 m que possa ouvi-lo deve passar em uma salvaguarda de Sabedoria CD 13 ou se senta no que houver mais perto. Ela não pode se mover nem atacar até o fim do próximo turno dela, ou até sofrer dano.',
          ),
        },
      ],
    },
  },
]);

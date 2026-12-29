import { newStatBlock } from '@app/dnd5e';
import { inEachLanguage } from '../in-each-language.js';
import type { ReadyCreature } from '../ready-campaign.js';

export const CREATURES = inEachLanguage<readonly ReadyCreature[]>((say) => [
  {
    id: 'thirsty-cupbearer',
    name: say('The Cupbearer', 'O Copeiro'),
    color: '#5fe0a5',
    statBlock: {
      ...newStatBlock(),
      ...{ size: 'medium', type: 'undead' },
      alignment: say('lawful evil', 'leal e mau'),
      ...{ armorClass: 14, armorNote: say('gilded bandages', 'faixas douradas') },
      ...{ hitPoints: 75, hitDice: '10d8 + 30' },
      speed: say('30 ft.', '9 m'),
      abilities: {
        ...{ strength: 17, dexterity: 12, constitution: 16 },
        ...{ intelligence: 11, wisdom: 12, charisma: 16 },
      },
      saves: { constitution: 5, wisdom: 3 },
      skills: { insight: 3, perception: 3 },
      immunities: say('necrotic, poison', 'necrótico, veneno'),
      conditionImmunities: say(
        'charmed, exhaustion, frightened, poisoned',
        'enfeitiçado, exaustão, amedrontado, envenenado',
      ),
      senses: say(
        'darkvision 60 ft., passive Perception 13',
        'visão no escuro 18 m, Percepção passiva 13',
      ),
      languages: say('Common, the language of Tessaru', 'Comum, a língua de Tessaru'),
      challenge: '4',
      traits: [
        {
          name: say('Perfect Service', 'Serviço Perfeito'),
          text: say(
            'The Cupbearer can’t attack anyone who is seated at one of the two tables with a cup in front of them, nor include them in its pouring. This lasts until that person stands up, attacks, or casts a harmful spell.',
            'O Copeiro não pode atacar quem estiver sentado a uma das duas mesas com uma taça à frente, nem incluir essa pessoa quando serve. Isso dura até ela se levantar, atacar ou conjurar uma magia nociva.',
          ),
        },
        {
          name: say('Kept in the Dark', 'Guardado no Escuro'),
          text: say(
            'While the light of the mirrors falls on the Cupbearer, it has disadvantage on attack rolls and can’t use Pour.',
            'Enquanto a luz dos espelhos cai sobre o Copeiro, ele tem desvantagem nas jogadas de ataque e não pode usar Servir.',
          ),
        },
      ],
      actions: [
        {
          name: say('Multiattack', 'Ataques Múltiplos'),
          text: say(
            'The Cupbearer makes two attacks with its silver pitcher.',
            'O Copeiro faz dois ataques com a jarra de prata.',
          ),
        },
        {
          name: say('Silver Pitcher', 'Jarra de Prata'),
          text: say(
            'Melee Weapon Attack: +5 to hit, reach 5 ft., one target. Hit: 7 (1d8 + 3) bludgeoning damage plus 7 (2d6) necrotic damage. The mouth of the target goes as dry as sand.',
            'Ataque corpo a corpo com arma: +5 para acertar, alcance 1,5 m, um alvo. Acerto: 7 (1d8 + 3) de dano de concussão mais 7 (2d6) de dano necrótico. A boca do alvo fica seca como areia.',
          ),
        },
        {
          name: say('Pour (Recharge 5–6)', 'Servir (Recarga 5–6)'),
          text: say(
            'The Cupbearer empties its pitcher in a 15-foot cone of grey dust. Each creature in that area must make a DC 13 Constitution saving throw, taking 22 (5d8) necrotic damage on a failed save, or half as much damage on a successful one.',
            'O Copeiro esvazia a jarra em um cone de 4,5 m de poeira cinzenta. Cada criatura nessa área deve fazer uma salvaguarda de Constituição CD 13. Sofre 22 (5d8) de dano necrótico se falhar, ou metade se passar.',
          ),
        },
      ],
    },
  },
  {
    id: 'king-ozmereth',
    name: say('King Ozmereth', 'Rei Ozmereth'),
    color: '#ffd166',
    statBlock: {
      ...newStatBlock(),
      ...{ size: 'medium', type: 'undead' },
      alignment: say('lawful evil', 'leal e mau'),
      ...{ armorClass: 16, armorNote: say('golden burial plates', 'placas funerárias de ouro') },
      ...{ hitPoints: 130, hitDice: '20d8 + 40' },
      speed: say('30 ft., swim 30 ft.', '9 m, natação 9 m'),
      abilities: {
        ...{ strength: 18, dexterity: 10, constitution: 15 },
        ...{ intelligence: 14, wisdom: 14, charisma: 18 },
      },
      saves: { constitution: 5, wisdom: 5, charisma: 7 },
      skills: { history: 5, perception: 5 },
      resistances: say(
        'bludgeoning, piercing, and slashing from nonmagical attacks',
        'concussão, perfurante e cortante de ataques não mágicos',
      ),
      immunities: say('necrotic, poison', 'necrótico, veneno'),
      conditionImmunities: say(
        'charmed, exhaustion, frightened, paralyzed, poisoned',
        'enfeitiçado, exaustão, amedrontado, paralisado, envenenado',
      ),
      senses: say(
        'darkvision 60 ft., passive Perception 15',
        'visão no escuro 18 m, Percepção passiva 15',
      ),
      languages: say('Common, the language of Tessaru', 'Comum, a língua de Tessaru'),
      challenge: '7',
      traits: [
        {
          name: say('The King Who Drinks', 'O Rei Que Bebe'),
          text: say(
            'At the start of his turn, Ozmereth regains 10 hit points. He dies only if he starts his turn with 0 hit points and doesn’t regain any.',
            'No começo do seu turno, Ozmereth recupera 10 pontos de vida. Ele só morre se começar o turno com 0 pontos de vida e não recuperar nenhum.',
          ),
        },
        {
          name: say('The King Who Must Set', 'O Rei Que Precisa se Pôr'),
          text: say(
            'While the Sun Disc has its rim and sunlight falls on it, Ozmereth regains no hit points, loses his resistances, and can’t leave the island. The first time this happens in a fight, he is also stunned until the end of his next turn.',
            'Enquanto o Disco do Sol tiver a sua borda e a luz do sol cair nele, Ozmereth não recupera pontos de vida, perde as resistências e não pode sair da ilha. Na primeira vez que isso acontece em uma luta, ele também fica atordoado até o fim do seu próximo turno.',
          ),
        },
      ],
      actions: [
        {
          name: say('Multiattack', 'Ataques Múltiplos'),
          text: say(
            'Ozmereth makes two attacks with his golden sickle. He can use Royal Stare in place of one of them.',
            'Ozmereth faz dois ataques com a foice de ouro. Pode usar Olhar Real no lugar de um deles.',
          ),
        },
        {
          name: say('Golden Sickle', 'Foice de Ouro'),
          text: say(
            'Melee Weapon Attack: +7 to hit, reach 5 ft., one target. Hit: 11 (2d6 + 4) slashing damage plus 7 (2d6) necrotic damage.',
            'Ataque corpo a corpo com arma: +7 para acertar, alcance 1,5 m, um alvo. Acerto: 11 (2d6 + 4) de dano cortante mais 7 (2d6) de dano necrótico.',
          ),
        },
        {
          name: say('Royal Stare', 'Olhar Real'),
          text: say(
            'One creature within 60 feet that can see Ozmereth must succeed on a DC 15 Wisdom saving throw or be frightened of him until the end of his next turn. Whoever succeeds is immune to his stare for 24 hours.',
            'Uma criatura a até 18 m que consiga ver Ozmereth deve passar em uma salvaguarda de Sabedoria CD 15 ou fica amedrontada por ele até o fim do próximo turno dele. Quem passa fica imune a esse olhar por 24 horas.',
          ),
        },
        {
          name: say('Thirst (Recharge 5–6)', 'Sede (Recarga 5–6)'),
          text: say(
            'Ozmereth breathes in. Each creature of his choice within 30 feet must make a DC 15 Constitution saving throw, taking 22 (4d10) necrotic damage on a failed save, or half as much damage on a successful one.',
            'Ozmereth puxa o ar. Cada criatura que ele escolher a até 9 m deve fazer uma salvaguarda de Constituição CD 15. Sofre 22 (4d10) de dano necrótico se falhar, ou metade se passar.',
          ),
        },
      ],
      legendaryIntro: say(
        'Ozmereth can take 2 legendary actions, choosing from the options below. He can use only one at a time and only at the end of another creature’s turn. He regains them at the start of his turn.',
        'Ozmereth pode realizar 2 ações lendárias, escolhidas entre as opções abaixo. Só pode usar uma por vez, e só no fim do turno de outra criatura. Recupera todas no começo do seu turno.',
      ),
      legendary: [
        {
          name: say('Royal Pace', 'Passo Real'),
          text: say(
            'Ozmereth moves up to half his speed without provoking opportunity attacks.',
            'Ozmereth se move até metade do deslocamento sem provocar ataques de oportunidade.',
          ),
        },
        {
          name: say('Order', 'Ordem'),
          text: say(
            'One zombie that can hear Ozmereth moves up to its speed and makes one attack.',
            'Um zumbi que consiga ouvir Ozmereth se move até o seu deslocamento e faz um ataque.',
          ),
        },
        {
          name: say('Breath of Dust (Costs 2 Actions)', 'Sopro de Poeira (Custa 2 Ações)'),
          text: say(
            'A gust hits one mirror within 60 feet that Ozmereth can see. The mirror swings away, and the light is lost until someone sets it right.',
            'Uma rajada acerta um espelho a até 18 m que Ozmereth veja. O espelho gira, e a luz se perde até alguém acertá-lo de novo.',
          ),
        },
      ],
    },
  },
]);

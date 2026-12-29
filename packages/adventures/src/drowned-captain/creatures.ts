import { newStatBlock } from '@app/dnd5e';
import { inEachLanguage } from '../in-each-language.js';
import type { ReadyCreature } from '../ready-campaign.js';

export const CREATURES = inEachLanguage<readonly ReadyCreature[]>((say) => [
  {
    id: 'sahuagin-tidecaller',
    name: say('Ushkaal the Tidecaller', 'Ushkaal, o Chama-Maré'),
    color: '#c5d88c',
    statBlock: {
      ...newStatBlock(),
      ...{ size: 'medium', type: 'humanoid', subtype: 'sahuagin' },
      alignment: say('lawful evil', 'leal e mau'),
      ...{ armorClass: 14, armorNote: say('coral breastplate', 'peitoral de coral') },
      ...{ hitPoints: 60, hitDice: '8d8 + 24' },
      speed: say('30 ft., swim 40 ft.', '9 m, natação 12 m'),
      abilities: {
        ...{ strength: 15, dexterity: 12, constitution: 16 },
        ...{ intelligence: 12, wisdom: 16, charisma: 13 },
      },
      saves: { constitution: 5, wisdom: 5 },
      skills: { perception: 5, religion: 3 },
      senses: say(
        'darkvision 120 ft., passive Perception 15',
        'visão no escuro 36 m, Percepção passiva 15',
      ),
      languages: say('Sahuagin, Aquan, some Common', 'Sahuagin, Aquan, um pouco de Comum'),
      challenge: '3',
      traits: [
        {
          name: say('Limited Amphibiousness', 'Anfíbio Limitado'),
          text: say(
            'Ushkaal can breathe air and water, but he needs to be submerged at least once every 4 hours to avoid suffocating.',
            'Ushkaal respira no ar e na água, mas precisa ficar submerso pelo menos uma vez a cada 4 horas para não sufocar.',
          ),
        },
        {
          name: say('Shark Whistle', 'Assobio de Tubarão'),
          text: say(
            'The first time Ushkaal has half his hit points or fewer, a reef shark comes out of the hole in the temple floor and acts right after him.',
            'Na primeira vez em que Ushkaal fica com metade dos pontos de vida ou menos, um tubarão de recife sai do buraco no chão do templo e age logo depois dele.',
          ),
        },
        {
          name: say('Servant of the Deep', 'Servo do Fundo'),
          text: say(
            'Ushkaal can’t be moved or knocked prone by water, currents, or spells that create them.',
            'Ushkaal não pode ser movido nem derrubado por água, correntes ou magias que as criem.',
          ),
        },
      ],
      actions: [
        {
          name: say('Multiattack', 'Ataques Múltiplos'),
          text: say(
            'Ushkaal makes two attacks: one with his bite and one with his bone trident.',
            'Ushkaal faz dois ataques: um com a mordida e um com o tridente de osso.',
          ),
        },
        {
          name: say('Bite', 'Mordida'),
          text: say(
            'Melee Weapon Attack: +4 to hit, reach 5 ft., one target. Hit: 4 (1d4 + 2) piercing damage.',
            'Ataque corpo a corpo com arma: +4 para acertar, alcance 1,5 m, um alvo. Acerto: 4 (1d4 + 2) de dano perfurante.',
          ),
        },
        {
          name: say('Bone Trident', 'Tridente de Osso'),
          text: say(
            'Melee or Ranged Weapon Attack: +4 to hit, reach 5 ft. or range 20/60 ft., one target. Hit: 5 (1d6 + 2) piercing damage plus 3 (1d6) cold damage.',
            'Ataque corpo a corpo ou à distância com arma: +4 para acertar, alcance 1,5 m ou distância 6/18 m, um alvo. Acerto: 5 (1d6 + 2) de dano perfurante mais 3 (1d6) de dano de frio.',
          ),
        },
        {
          name: say('Call the Tide (Recharge 5–6)', 'Chamar a Maré (Recarga 5–6)'),
          text: say(
            'The water strikes in a 30-foot cone. Each creature of Ushkaal’s choice in that area must make a DC 13 Strength saving throw. On a failed save it takes 14 (4d6) bludgeoning damage and is pushed 15 feet; on a successful one it takes half as much damage and isn’t pushed.',
            'A água bate em um cone de 9 m. Cada criatura que Ushkaal escolher nessa área deve fazer uma salvaguarda de Força CD 13. Se falhar, sofre 14 (4d6) de dano de concussão e é empurrada 4,5 m; se passar, sofre metade do dano e não é empurrada.',
          ),
        },
      ],
    },
  },
  {
    id: 'captain-blacktide',
    name: say('Captain Blacktide', 'Capitão Maré-Negra'),
    color: '#5fe0a5',
    statBlock: {
      ...newStatBlock(),
      ...{ size: 'medium', type: 'undead' },
      alignment: say('neutral evil', 'neutro e mau'),
      ...{ armorClass: 16, armorNote: say('natural armor', 'armadura natural') },
      ...{ hitPoints: 127, hitDice: '15d8 + 60' },
      speed: say('30 ft., swim 40 ft.', '9 m, natação 12 m'),
      abilities: {
        ...{ strength: 18, dexterity: 14, constitution: 18 },
        ...{ intelligence: 13, wisdom: 12, charisma: 17 },
      },
      saves: { constitution: 7, wisdom: 4, charisma: 6 },
      skills: { athletics: 7, perception: 4 },
      resistances: say('cold, necrotic', 'frio, necrótico'),
      immunities: say('poison', 'veneno'),
      conditionImmunities: say(
        'charmed, exhaustion, frightened, poisoned',
        'amedrontado, enfeitiçado, envenenado, exaustão',
      ),
      senses: say(
        'darkvision 60 ft., passive Perception 14',
        'visão no escuro 18 m, Percepção passiva 14',
      ),
      languages: say('Common, Aquan', 'Comum, Aquan'),
      challenge: '7',
      traits: [
        {
          name: say('Made of the Sea', 'Feito de Mar'),
          text: say(
            'While he isn’t pinned, the captain regains 10 hit points at the start of each of his turns. If he drops to 0 hit points while he isn’t pinned, he turns into sea water, runs between the planks, and forms again at the next midnight.',
            'Enquanto não está pregado, o capitão recupera 10 pontos de vida no começo de cada um dos seus turnos. Se cair a 0 pontos de vida sem estar pregado, vira água do mar, escorre por entre as tábuas e se forma de novo à meia-noite seguinte.',
          ),
        },
        {
          name: say('Slip Away', 'Escorrer'),
          text: say(
            'As a bonus action, while he isn’t pinned, the captain turns into water, moves up to 30 feet through any crack without provoking opportunity attacks, and takes his own form again. This frees him from any grapple.',
            'Com uma ação bônus, enquanto não está pregado, o capitão vira água, se move até 9 m por qualquer fresta sem provocar ataques de oportunidade e volta à sua forma. Isso o solta de qualquer agarrão.',
          ),
        },
        {
          name: say('Pinned', 'Pregado'),
          text: say(
            'When Hester’s harpoon hits him, it pins him where he stands. While he is pinned, his speed is 0 and he can’t use Made of the Sea or Slip Away. He can use an action to pull it out with a DC 15 Strength (Athletics) check, made with disadvantage while somebody holds the line, which is 60 feet long and takes one hand.',
            'Quando o arpão de Ester o acerta, ele fica pregado onde está. Enquanto está pregado, o deslocamento dele é 0, e ele não pode usar Feito de Mar nem Escorrer. Ele pode usar uma ação para arrancar o arpão com um teste de Força (Atletismo) CD 15, feito com desvantagem enquanto alguém segurar a linha, que tem 18 m e ocupa uma mão.',
          ),
        },
        {
          name: say('Undertow', 'Repuxo'),
          text: say(
            'As a bonus action, even while he is pinned, the captain drags one creature within 30 feet that he can see. It must succeed on a DC 14 Strength saving throw or be pulled up to 15 feet toward him.',
            'Com uma ação bônus, mesmo pregado, o capitão arrasta uma criatura a até 9 m que consiga ver. Ela deve passar em uma salvaguarda de Força CD 14 ou é puxada até 4,5 m na direção dele.',
          ),
        },
      ],
      actions: [
        {
          name: say('Multiattack', 'Ataques Múltiplos'),
          text: say(
            'The captain makes three attacks: two with his cutlass and one with his drowning touch.',
            'O capitão faz três ataques: dois com o alfanje e um com o toque do afogado.',
          ),
        },
        {
          name: say('Cutlass', 'Alfanje'),
          text: say(
            'Melee Weapon Attack: +7 to hit, reach 5 ft., one target. Hit: 8 (1d8 + 4) slashing damage.',
            'Ataque corpo a corpo com arma: +7 para acertar, alcance 1,5 m, um alvo. Acerto: 8 (1d8 + 4) de dano cortante.',
          ),
        },
        {
          name: say('Drowning Touch', 'Toque do Afogado'),
          text: say(
            'Melee Weapon Attack: +7 to hit, reach 5 ft., one creature. Hit: 9 (2d8) cold damage, and the target must succeed on a DC 14 Constitution saving throw or its mouth fills with sea water: until the end of its next turn it can’t speak or take reactions.',
            'Ataque corpo a corpo com arma: +7 para acertar, alcance 1,5 m, uma criatura. Acerto: 9 (2d8) de dano de frio, e o alvo deve passar em uma salvaguarda de Constituição CD 14 ou fica com a boca cheia de água do mar: até o fim do próximo turno, não pode falar nem usar reações.',
          ),
        },
        {
          name: say('Black Tide (Recharge 5–6)', 'Maré Negra (Recarga 5–6)'),
          text: say(
            'A wave of black water rises in a 30-foot cone. Each creature in that area must make a DC 14 Strength saving throw. On a failed save it takes 27 (6d8) bludgeoning damage, is pushed 10 feet, and falls prone; on a successful one it only takes half as much damage.',
            'Uma onda de água negra se levanta em um cone de 9 m. Cada criatura nessa área deve fazer uma salvaguarda de Força CD 14. Se falhar, sofre 27 (6d8) de dano de concussão, é empurrada 3 m e cai no chão; se passar, só sofre metade do dano.',
          ),
        },
      ],
    },
  },
]);

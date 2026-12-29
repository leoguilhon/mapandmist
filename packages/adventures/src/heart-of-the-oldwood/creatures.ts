import { newStatBlock } from '@app/dnd5e';
import { inEachLanguage } from '../in-each-language.js';
import type { ReadyCreature } from '../ready-campaign.js';

export const CREATURES = inEachLanguage<readonly ReadyCreature[]>((say) => [
  {
    id: 'briar-root',
    name: say('Briar Root', 'Raiz Espinheira'),
    color: '#c5d88c',
    statBlock: {
      ...newStatBlock(),
      ...{ size: 'medium', type: 'plant' },
      alignment: say('unaligned', 'sem alinhamento'),
      ...{ armorClass: 12, armorNote: say('natural armor', 'armadura natural') },
      ...{ hitPoints: 22, hitDice: '4d8 + 4' },
      speed: say('10 ft., burrow 20 ft.', '3 m, escavação 6 m'),
      abilities: {
        ...{ strength: 14, dexterity: 8, constitution: 13 },
        ...{ intelligence: 1, wisdom: 8, charisma: 1 },
      },
      vulnerabilities: say('fire', 'fogo'),
      conditionImmunities: say(
        'blinded, deafened, frightened, prone',
        'amedrontada, caída, cega, surda',
      ),
      senses: say(
        'blindsight 30 ft. (blind beyond this radius), passive Perception 9',
        'percepção às cegas 9 m (cega além desse raio), Percepção passiva 9',
      ),
      languages: '—',
      challenge: '1/2',
      traits: [
        {
          name: say('False Appearance', 'Aparência Falsa'),
          text: say(
            'While it does not move, it cannot be told from any other root, and there are a great many roots.',
            'Enquanto não se mexe, não dá para distingui-la de qualquer outra raiz, e há muitas raízes.',
          ),
        },
        {
          name: say('No Will of Its Own', 'Sem Vontade Própria'),
          text: say(
            'When Mother Briar is defeated or the thorn leaves the heart, every briar root goes limp and stops fighting.',
            'Quando Mãe Espinheira é derrotada ou o espinho sai do coração, todas as raízes espinheiras amolecem e param de lutar.',
          ),
        },
      ],
      actions: [
        {
          name: say('Lash', 'Chicotada'),
          text: say(
            'Melee Weapon Attack: +4 to hit, reach 10 ft., one target. Hit: 5 (1d6 + 2) piercing damage, and a Medium or smaller target is grappled (escape DC 12). The root can hold only one target at a time and cannot attack another while it does.',
            'Ataque corpo a corpo com arma: +4 para acertar, alcance 3 m, um alvo. Acerto: 5 (1d6 + 2) de dano perfurante, e um alvo Médio ou menor fica agarrado (CD 12 para escapar). A raiz só segura um alvo por vez e, enquanto isso, não ataca outro.',
          ),
        },
      ],
    },
  },
  {
    id: 'mother-briar',
    name: say('Mother Briar', 'Mãe Espinheira'),
    color: '#c79bff',
    statBlock: {
      ...newStatBlock(),
      ...{ size: 'medium', type: 'fey', subtype: say('hag', 'bruxa') },
      alignment: say('neutral evil', 'neutra e má'),
      ...{ armorClass: 16, armorNote: say('bark and thorns', 'casca e espinhos') },
      ...{ hitPoints: 127, hitDice: '17d8 + 51' },
      speed: say('30 ft., climb 30 ft.', '9 m, escalada 9 m'),
      abilities: {
        ...{ strength: 18, dexterity: 13, constitution: 17 },
        ...{ intelligence: 15, wisdom: 16, charisma: 16 },
      },
      saves: { constitution: 6, wisdom: 6 },
      skills: { deception: 6, insight: 6, perception: 6, stealth: 4 },
      conditionImmunities: say('charmed', 'enfeitiçada'),
      senses: say(
        'darkvision 60 ft., passive Perception 16',
        'visão no escuro 18 m, Percepção passiva 16',
      ),
      languages: say('Common, Elvish, Sylvan', 'Comum, Élfico, Silvestre'),
      challenge: '7',
      traits: [
        {
          name: say('Fed by the Thorn', 'Alimentada pelo Espinho'),
          text: say(
            'While the black thorn is firm in the heart of the Grandfather, Mother Briar regains 10 hit points at the start of each of her turns if she has at least 1. She loses this trait with the first pull that loosens the thorn.',
            'Enquanto o espinho negro estiver firme no coração do Avô, Mãe Espinheira recupera 10 pontos de vida no começo de cada um dos seus turnos, se tiver pelo menos 1. Ela perde esta característica no primeiro puxão que afrouxar o espinho.',
          ),
        },
        {
          name: say('The Law of the Table', 'A Lei da Mesa'),
          text: say(
            'She cannot attack or harm with her magic a creature that has eaten at her table since the last sunrise, unless it has harmed her first. Roots, cold, and falls do not count as her.',
            'Ela não pode atacar nem ferir com magia uma criatura que comeu à mesa dela desde o último nascer do sol, a não ser que essa criatura a tenha ferido antes. Raízes, frio e quedas não contam como ela.',
          ),
        },
        {
          name: say('The Name She Came With', 'O Nome com que Chegou'),
          text: say(
            'A creature within 60 feet of her can use a bonus action to call her by her first name. She has to answer: until the end of her next turn, she has disadvantage on attack rolls and cannot use Call the Roots. Each creature can do this once per day.',
            'Uma criatura a até 18 m dela pode usar uma ação bônus para chamá-la pelo primeiro nome. Ela tem que responder: até o fim do próximo turno dela, tem desvantagem nas jogadas de ataque e não pode usar Chamar as Raízes. Cada criatura pode fazer isso uma vez por dia.',
          ),
        },
        {
          name: say('Bramble Step', 'Passo de Sarça'),
          text: say(
            'Brambles, roots, and undergrowth do not slow her. As a bonus action, she can step into brambles and out of others within 30 feet.',
            'Sarças, raízes e mato não a atrapalham. Com uma ação bônus, ela pode entrar em uma moita de espinhos e sair de outra a até 9 m.',
          ),
        },
      ],
      actions: [
        {
          name: say('Multiattack', 'Ataques Múltiplos'),
          text: say(
            'Mother Briar makes two attacks: two with her claws, or one with her claws and one with Snare.',
            'Mãe Espinheira faz dois ataques: dois com as garras, ou um com as garras e um com Laço de Sarça.',
          ),
        },
        {
          name: say('Claws', 'Garras'),
          text: say(
            'Melee Weapon Attack: +7 to hit, reach 5 ft., one target. Hit: 13 (2d8 + 4) slashing damage.',
            'Ataque corpo a corpo com arma: +7 para acertar, alcance 1,5 m, um alvo. Acerto: 13 (2d8 + 4) de dano cortante.',
          ),
        },
        {
          name: say('Snare', 'Laço de Sarça'),
          text: say(
            'Ranged Spell Attack: +6 to hit, range 60 ft., one target. Hit: 10 (2d6 + 3) piercing damage, and the target is pulled up to 15 feet toward her.',
            'Ataque à distância com magia: +6 para acertar, distância 18 m, um alvo. Acerto: 10 (2d6 + 3) de dano perfurante, e o alvo é puxado até 4,5 m na direção dela.',
          ),
        },
        {
          name: say('Call the Roots (Recharge 5–6)', 'Chamar as Raízes (Recarga 5–6)'),
          text: say(
            'Roots burst out of the ground in a 15-foot radius around a point she can see within 60 feet. Each creature she chooses in that area must make a DC 14 Dexterity saving throw. On a failed save it takes 18 (4d8) piercing damage and is restrained until the end of her next turn or until someone uses an action to cut it free. On a successful one it takes half as much damage and is not restrained.',
            'Raízes brotam do chão em um raio de 4,5 m em volta de um ponto que ela veja a até 18 m. Cada criatura que ela escolher nessa área deve fazer uma salvaguarda de Destreza CD 14. Se falhar, sofre 18 (4d8) de dano perfurante e fica impedida até o fim do próximo turno dela, ou até alguém usar uma ação para soltá-la. Se passar, sofre metade do dano e não fica impedida.',
          ),
        },
      ],
      reactions: [
        {
          name: say('That Will Cost You', 'Isso Vai Lhe Custar'),
          text: say(
            'When a creature within 30 feet of her hits her, she takes a year from it: it must succeed on a DC 14 Constitution saving throw or have disadvantage on its next attack roll. One more hair on its head turns white.',
            'Quando uma criatura a até 9 m a acerta, ela lhe toma um ano: a criatura deve passar em uma salvaguarda de Constituição CD 14 ou tem desvantagem na próxima jogada de ataque. Mais um fio do cabelo dela fica branco.',
          ),
        },
      ],
    },
  },
]);

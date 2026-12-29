import { newItem } from '@app/dnd5e';
import { inEachLanguage } from '../in-each-language.js';
import type { ReadyOwnItem } from '../ready-campaign.js';

/** Whoever takes one reads its text, so it tells only what can be seen. */
export const ITEMS = inEachLanguage<readonly ReadyOwnItem[]>((say) => [
  {
    id: 'bronze-nail',
    item: {
      ...newItem(),
      ...{ category: 'wondrous', rarity: 'uncommon' },
      name: say('Bronze Nail', 'Prego de Bronze'),
      text: say(
        'A cobbler’s nail, short and thick, a little greenish. Around midnight it ticks, one, two, three. Whoever has it in the heel of their shoe hears a machine where others hear music, and their feet do only what they are told.',
        'Um prego de sapateiro, curto e grosso, meio esverdeado. Perto da meia-noite ele bate, um, dois, três. Quem o tem no salto do sapato ouve uma máquina onde os outros ouvem música, e continua mandando nos próprios pés.',
      ),
    },
  },
  {
    id: 'page-piece',
    item: {
      ...newItem(),
      ...{ category: 'wondrous', rarity: 'rare' },
      name: say('Piece of the Last Page', 'Pedaço da Última Página'),
      text: say(
        'Thick yellow paper with a few bars of a waltz in brown ink, torn on two sides, by hand and in a hurry. Whoever hums them feels like looking for their coat. The page must have been torn in three.',
        'Papel grosso e amarelado, com alguns compassos de uma valsa em tinta marrom, rasgado de dois lados, à mão e com pressa. Quem cantarola sente vontade de procurar o casaco. A página deve ter sido rasgada em três.',
      ),
    },
  },
  {
    id: 'bronze-receipt',
    basedOn: 'paper',
    item: {
      ...newItem(),
      name: say('Receipt for Bronze', 'Recibo do Bronze'),
      text: say(
        '“For Secretary Blackwood: one new drum for the orchestra, four thousand pins, set by hand, after the old score he brought. The last page is missing. He says, play it without. The bronze is his own, old, and smells of river. Left over: bronze for three nails. Edgar has made them for you, Crispin. Wear them, and one day I will tell you why. — I. M.”',
        '“Para o Secretário Blackwood: um cilindro novo para a orquestra, quatro mil pinos, postos à mão, pela partitura velha que ele trouxe. Falta a última página. Ele diz para tocar sem ela. O bronze é dele, velho, e cheira a rio. Sobra: bronze para três pregos. Edgar fez os três para você, Crispin. Use, e um dia eu conto por quê. — I. M.”',
      ),
    },
  },
  {
    id: 'bridge-charter',
    basedOn: 'parchment',
    item: {
      ...newItem(),
      name: say('Charter of the Eighth Bridge', 'Carta da Oitava Ponte'),
      text: say(
        '“1. Nobody crosses without paying. 2. The toll is one copper, for rich and poor. 3. Whoever has paid may leave whenever they like. 4. When the music is over, everybody goes home, the host included.” Signed by a council that died long ago and, with a great flourish, by Lord Ravenshaw.',
        '“1. Ninguém atravessa sem pagar. 2. O pedágio é de um cobre, para ricos e pobres. 3. Quem pagou vai embora quando quiser. 4. Quando a música acaba, todos vão para casa, inclusive o anfitrião.” Assinam um conselho que morreu faz tempo e, com um floreio enorme, Lorde Ravenshaw.',
      ),
    },
  },
  {
    id: 'patchwork-cloak',
    basedOn: 'cloak-of-elvenkind',
    item: {
      ...newItem(),
      ...{ category: 'wondrous', rarity: 'common', weight: 1 },
      name: say('Patchwork Cloak', 'Capa de Retalhos'),
      text: say(
        'A hundred and one patches, no two alike, and all of them the color of a wall at night. Once per day, when you fail a Dexterity (Stealth) check while wearing it, you can roll again and use the new number.',
        'Cento e um retalhos, nenhum igual ao outro, e todos da cor de uma parede à noite. Uma vez por dia, quando você falha em um teste de Destreza (Furtividade) usando a capa, pode rolar de novo e usar o novo resultado.',
      ),
    },
  },
  {
    id: 'silver-polish',
    basedOn: 'oil',
    item: {
      ...newItem(),
      ...{ category: 'wondrous', rarity: 'common', weight: 0.5 },
      name: say('Silver Polish', 'Lustra-Prata'),
      text: say(
        'A flat tin for the good cutlery. As an action, rub it on a weapon: for 1 minute it counts as silvered and magical, and does another 1d6 damage to the undead. Enough for one use.',
        'Uma latinha para os talheres bons. Com uma ação, esfregue em uma arma: por 1 minuto ela conta como prateada e mágica e causa mais 1d6 de dano a mortos-vivos. Dá para um uso.',
      ),
    },
  },
  {
    id: 'blank-invitation',
    item: {
      ...newItem(),
      name: say('Blank Invitation', 'Convite em Branco'),
      text: say(
        'Thick cream-colored card with a violet seal. “You are expected.” There is an empty line where the name goes, and it is a little cold to the touch.',
        'Cartão grosso, cor de creme, com um lacre violeta. “Contamos com a sua presença.” Há uma linha vazia para o nome, um pouco fria ao toque.',
      ),
    },
  },
  {
    id: 'tuning-fork',
    item: {
      ...newItem(),
      ...{ category: 'wondrous', rarity: 'uncommon', weight: 0.5 },
      name: say('Isolde’s Tuning Fork', 'Diapasão de Isolde'),
      text: say(
        'Two steel prongs that never quite stop trembling, on a note that nobody can place. As an action, strike it: the undead within 30 feet that hear it can’t take actions on their next turn. It works once, and then it is only a fork.',
        'Dois dentes de aço que nunca param de tremer, em uma nota que ninguém sabe qual é. Com uma ação, bata nele: os mortos-vivos a até 9 m que o ouvirem não podem usar ações no próximo turno. Funciona uma vez, e depois é só um diapasão.',
      ),
    },
  },
  {
    id: 'noon-rose',
    item: {
      ...newItem(),
      ...{ category: 'wondrous', rarity: 'uncommon' },
      name: say('Noon Rose', 'Rosa do Meio-Dia'),
      text: say(
        'White, open, and warm, as if it had just been picked in the sun. As an action, throw it up to 30 feet: it bursts into daylight, and one undead creature there takes 3d6 radiant damage.',
        'Branca, aberta e morna, como se tivesse acabado de ser colhida ao sol. Com uma ação, jogue-a a até 9 m: ela se abre em luz do dia, e um morto-vivo ali sofre 3d6 de dano radiante.',
      ),
    },
  },
  {
    id: 'guest-book',
    basedOn: 'book',
    item: {
      ...newItem(),
      ...{ weight: 2 },
      name: say('The Guest Book', 'Livro de Convidados'),
      text: say(
        'A hundred years of parties. The last page has thirteen lines, and names on many of them, each in the handwriting of its owner, with the eyes closed. Under the thirteenth line somebody has written, very carefully: “And then nobody has to go home.”',
        'Cem anos de festas. A última página tem treze linhas, e muitas já com nomes, cada um na letra do dono, escrita de olhos fechados. Debaixo da décima terceira, alguém escreveu com muito capricho: “E então ninguém precisa ir para casa.”',
      ),
    },
  },
]);

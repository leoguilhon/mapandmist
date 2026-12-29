import { newItem } from '@app/dnd5e';
import { forged } from '../forged.js';
import { inEachLanguage } from '../in-each-language.js';
import type { ReadyOwnItem } from '../ready-campaign.js';

/** Whoever takes one reads its text, so it tells only what can be seen. */
export const ITEMS = inEachLanguage<readonly ReadyOwnItem[]>((say, language) => [
  {
    id: 'oldwood-red-wool',
    basedOn: 'silk-rope',
    item: {
      ...newItem(),
      ...{ weight: 1 },
      name: say('Ball of Red Wool', 'Novelo de Lã Vermelha'),
      text: say(
        'As big as a cabbage, and it was going to be a blanket. A path with a thread along it stays where it is.',
        'Do tamanho de um repolho, e ia virar um cobertor. Um caminho com um fio ao longo dele fica onde está.',
      ),
    },
  },
  {
    id: 'neds-lunch',
    basedOn: 'basket',
    item: {
      ...newItem(),
      ...{ weight: 2 },
      name: say('Young Ned’s Lunch', 'Almoço do Jovem Neco'),
      text: say(
        'Bread, cheese, and an onion in a checked cloth. The knot was tied forty-eight years ago, and the bread is still soft.',
        'Pão, queijo e uma cebola em um pano xadrez. O nó foi dado há quarenta e oito anos, e o pão ainda está macio.',
      ),
    },
  },
  {
    id: 'garricks-hammer',
    basedOn: 'sledgehammer',
    item: {
      ...newItem(),
      ...{ weight: 10 },
      name: say('Garrick’s Hammer', 'Martelo de Germano'),
      text: say(
        'A hammer for driving wedges. The iron face is scratched by something harder than iron, and there are black splinters in the scratches.',
        'Um martelo de bater cunhas. A face de ferro foi riscada por algo mais duro que ferro, e há farpas negras nos riscos.',
      ),
    },
  },
  {
    id: 'black-splinter',
    item: {
      ...newItem(),
      name: say('Black Splinter', 'Farpa Negra'),
      text: say(
        'As long as a finger, black, and always cold. It comes from no tree that anybody knows. Held in a closed hand, it beats, very slowly.',
        'Comprida como um dedo, negra e sempre fria. Não vem de nenhuma árvore que alguém conheça. Dentro da mão fechada, ela pulsa, muito devagar.',
      ),
    },
  },
  {
    id: 'sentrys-horn',
    basedOn: 'horn',
    item: {
      ...newItem(),
      ...{ category: 'wondrous', rarity: 'uncommon', weight: 2 },
      name: say('Horn of the Last Watch', 'Trompa da Última Vigia'),
      text: say(
        'Carved from a fallen antler. As an action you can sound it: for 1 minute, roots, brambles, and other plants within 60 feet of you let go of whoever they hold and cannot move. Once used, it can’t be used this way again until the next dawn.',
        'Entalhada em um chifre caído. Com uma ação, você pode tocá-la: por 1 minuto, raízes, espinheiros e outras plantas a até 18 m de você soltam quem estiverem segurando e não conseguem se mover. Depois de usada, só volta a funcionar no próximo amanhecer.',
      ),
    },
  },
  {
    id: 'moonleaf-sword',
    basedOn: 'longsword',
    item: forged(
      language,
      'weapon-1-2-or-3',
      'longsword',
      say('Moonleaf Sword', 'Espada Folha-de-Lua'),
    ),
  },
  {
    id: 'silvaines-ring',
    basedOn: 'signet-ring',
    item: {
      ...newItem(),
      ...{ cost: 15_000 },
      name: say('Lady Silvaine’s Ring', 'Anel da Dama Silvaine'),
      text: say(
        'Silver, with a leaf for a seal. Whoever wears it is a guest of the court, and no spirit of the marsh lays a hand on a guest.',
        'De prata, com uma folha como sinete. Quem o usa é hóspede da corte, e nenhum espírito do pântano encosta a mão em um hóspede.',
      ),
    },
  },
  {
    id: 'words-of-the-stone',
    basedOn: 'parchment',
    item: {
      ...newItem(),
      name: say('The Words of the Stone', 'As Palavras da Pedra'),
      text: say(
        '“Under these leaves you may live. Take only what a hand has given. Harm no guest who has eaten your bread. Answer to the name you came with, Little Nettle.”',
        '“Debaixo destas folhas você pode viver. Só leve o que uma mão tiver dado. Não fira o hóspede que comeu do seu pão. Responda ao nome com que chegou, Urtiguinha.”',
      ),
    },
  },
  {
    id: 'jar-of-years',
    item: {
      ...newItem(),
      ...{ weight: 0.5 },
      name: say('Jar of Years', 'Pote de Anos'),
      text: say(
        'It looks like honey and it glows. There is a paper label with a name and a number, in very neat handwriting. The lid is tied down with string.',
        'Parece mel e brilha. Há um rótulo de papel com um nome e um número, em letra muito caprichada. A tampa está amarrada com barbante.',
      ),
    },
  },
  {
    id: 'heart-acorn',
    item: {
      ...newItem(),
      ...{ category: 'wondrous', rarity: 'rare' },
      name: say('Acorn of the Grandfather', 'Bolota do Avô'),
      text: say(
        'Golden, heavy, and warm as an egg. Once per dawn you can hold it against a living tree and ask one question about what that tree has seen. The tree answers with the truth, and takes its time.',
        'Dourada, pesada e morna como um ovo. Uma vez por amanhecer, você pode encostá-la em uma árvore viva e fazer uma pergunta sobre o que ela viu. A árvore responde a verdade, e não tem pressa.',
      ),
    },
  },
]);

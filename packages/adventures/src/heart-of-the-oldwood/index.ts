import { inEachLanguage, pagesOf } from '../in-each-language.js';
import type { ReadyCampaign } from '../ready-campaign.js';
import { healing } from '../treasure.js';
import { CREATURES } from './creatures.js';
import { ITEMS } from './items.js';
import { PAGES as EN } from './pages.en.js';
import { PAGES as PT } from './pages.pt.js';
import { PARTY } from './party.js';
import { PLACES } from './places.js';

const PAGES = { en: EN, pt: PT };

export const HEART_OF_THE_OLDWOOD = inEachLanguage<ReadyCampaign>((say, language) => ({
  id: 'heart-of-the-oldwood',
  name: say('The Heart of the Oldwood', 'O Coração da Mata Velha'),
  description: say(
    'The woodcutters of Last Stump never went past the last stump, and the forest never came past it either. This year the paths have started to move. There are trees where there were none the evening before, and Young Ned, who went in one morning at twenty-two, came out the same afternoon at seventy. Tonight is the feast of the last log. The gate is open, there is a place at the table, and something is counting.',
    'Os lenhadores de Último Toco nunca passaram do último toco, e a floresta também nunca passou. Este ano os caminhos começaram a mudar de lugar. Há árvores onde não havia nenhuma na véspera, e o Jovem Neco, que entrou uma manhã com vinte e dois anos, saiu na mesma tarde com setenta. Hoje é a festa da última tora. O portão está aberto, há lugar à mesa, e alguma coisa está contando.',
  ),
  summary: say(
    'A journey into a forest that changes its mind, toward the house of a hag. A palisade to defend, an owlbear, elven bridges over a ravine of spiders, a drowned court that still dances, a supper nobody should eat, and a tree with a thorn in its heart. More cunning than brute force.',
    'Uma viagem para dentro de uma floresta que muda de ideia, até a casa de uma bruxa. Uma paliçada para defender, um urso-coruja, pontes élficas sobre uma ravina de aranhas, uma corte afogada que ainda dança, um jantar que ninguém devia comer e uma árvore com um espinho no coração. Mais astúcia que força bruta.',
  ),
  coverBiome: 'forest',
  coverSeed: 5120,
  levels: [1, 5],
  players: [3, 5],
  sessions: [7, 10],
  scenes: [
    {
      id: 'last-stump',
      name: say('Last Stump', 'Último Toco'),
      ...{ columns: 34, rows: 22, gridTone: 'light' },
      revealed: [[0, 0, 25.2, 22]],
      covered: [
        [14.8, 14.8, 7.4, 5.4],
        [3.8, 14.8, 6.4, 5.4],
      ],
      party: [
        [16, 8],
        [17, 8],
        [16, 13],
        [17, 13],
      ],
      tokens: [
        {
          creature: 'commoner',
          name: say('Odile Crumb', 'Odila Migalha'),
          look: 'odile-crumb',
          at: [14, 8],
        },
        {
          creature: 'commoner',
          name: say('Garrick Thole', 'Germano Toral'),
          look: 'garrick-thole',
          at: [18, 7],
        },
        { creature: 'commoner', name: say('Lark', 'Cotovia'), look: 'lark-thole', at: [20, 9] },
        { creature: 'commoner', name: say('Sawyer', 'Serrador'), at: [19, 13] },
        { creature: 'commoner', name: say('Woodcutter', 'Lenhadora'), at: [22, 10] },
        {
          creature: 'commoner',
          name: say('Young Ned', 'Jovem Neco'),
          look: 'young-ned',
          at: [6, 17],
        },
        // They come when the last log is sawn through.
        { creature: 'briar-root', at: [22, 7], hidden: true },
        { creature: 'briar-root', at: [23, 14], hidden: true },
        { creature: 'awakened-shrub', at: [26, 10], hidden: true },
        { creature: 'awakened-shrub', at: [26, 12], hidden: true },
        { creature: 'awakened-shrub', at: [27, 11], hidden: true },
        { creature: 'awakened-shrub', at: [27, 13], hidden: true },
        { creature: 'awakened-tree', at: [29, 10], hidden: true },
      ],
      treasure: [
        // What Odile gives those who go in.
        { ...healing(say), at: [10.75, 5], size: 0.5, hidden: true },
        { ...healing(say), at: [10.75, 5.7], size: 0.5, hidden: true },
        { ...healing(say), at: [10.75, 6.4], size: 0.5, hidden: true },
        { ...healing(say), at: [10.75, 7.1], size: 0.5, hidden: true },
        { item: 'oldwood-red-wool', at: [10.75, 7.8], size: 0.5, hidden: true },
        { item: 'neds-lunch', at: [5.55, 15.95], size: 0.5 },
        // Under a cloth, on the bench.
        { item: 'garricks-hammer', at: [20.65, 16.6], size: 0.5, hidden: true },
      ],
    },
    {
      id: 'elder-stones',
      name: say('The elder stones', 'As pedras antigas'),
      ...{ columns: 34, rows: 22, gridTone: 'light' },
      revealed: [[0, 12.6, 5.4, 5.8]],
      party: [
        [0, 15],
        [1, 15],
        [0, 16],
        [1, 16],
      ],
      tokens: [
        { creature: 'commoner', name: say('Barnaby', 'Barnabé'), at: [9, 16] },
        { creature: 'briar-root', at: [14, 11] },
        { creature: 'briar-root', at: [17, 12] },
        { creature: 'briar-root', at: [20, 6], hidden: true },
        { creature: 'owlbear', at: [28, 13] },
      ],
      treasure: [
        {
          item: 'battleaxe',
          name: say('Barnaby’s axe', 'Machado de Barnabé'),
          at: [7.1, 17.7],
        },
        // In the neck of the owlbear.
        { item: 'black-splinter', at: [27.35, 14.2], size: 0.5, hidden: true },
        {
          ...{ item: 'backpack', at: [30.5, 12.9], gold: 35 },
          inside: [healing(say), { item: 'boots-of-elvenkind' }],
        },
      ],
    },
    {
      id: 'web-ravine',
      name: say('The ravine of webs', 'A ravina das teias'),
      ...{ columns: 36, rows: 24, gridTone: 'light' },
      revealed: [
        [0, 5.4, 4.8, 7],
        [8.6, 8, 2.6],
      ],
      party: [
        [0, 8],
        [1, 8],
        [0, 10],
        [1, 10],
      ],
      tokens: [
        { creature: 'giant-spider', at: [11, 9], hidden: true },
        { creature: 'giant-spider', at: [18, 9], hidden: true },
        {
          creature: 'scout',
          name: say('Faelin, the sentry', 'Faelin, o vigia'),
          look: 'faelin-the-sentry',
          at: [21, 8],
        },
        { creature: 'ettercap', at: [18, 17] },
        { creature: 'giant-wolf-spider', at: [12, 17] },
        { creature: 'giant-wolf-spider', at: [8, 19] },
        { creature: 'commoner', name: say('Tess', 'Teca'), at: [12, 20], hidden: true },
        { creature: 'commoner', name: say('Peddler', 'Mascate'), at: [14, 20], hidden: true },
        { creature: 'phase-spider', at: [31, 16] },
        { creature: 'ettercap', at: [29, 18] },
      ],
      treasure: [
        {
          ...{ item: 'chest', at: [14.7, 3.9], gold: 60 },
          inside: [{ item: 'cloak-of-elvenkind' }, healing(say), { item: 'rope-of-climbing' }],
        },
        // He gives it to whoever relieves him.
        { item: 'sentrys-horn', at: [23.8, 6.1], size: 0.5, hidden: true },
        {
          ...{ item: 'sack', at: [17.9, 18.7], gold: 45 },
          inside: [healing(say), { item: 'antitoxin', quantity: 2 }],
        },
        { item: 'pouch', at: [33.4, 18.3], size: 0.5, gold: 110, hidden: true },
        { item: 'pearl-of-power', at: [32.6, 18.6], size: 0.5, hidden: true },
      ],
    },
    {
      id: 'drowned-court',
      name: say('The drowned court', 'A corte afogada'),
      ...{ columns: 34, rows: 24, gridTone: 'light' },
      revealed: [[0, 8.6, 4.6, 7]],
      party: [
        [0, 11],
        [1, 11],
        [0, 13],
        [1, 13],
      ],
      tokens: [
        {
          creature: 'will-o-wisp',
          name: say('A light', 'Uma luz'),
          disguise: 'hooded-lantern',
          at: [7, 9],
        },
        {
          creature: 'will-o-wisp',
          name: say('A light', 'Uma luz'),
          disguise: 'hooded-lantern',
          at: [8, 18],
        },
        { creature: 'zombie', at: [4, 17], hidden: true },
        { creature: 'zombie', at: [6, 10], hidden: true },
        { creature: 'specter', name: say('Courtier', 'Cortesão'), at: [14, 9] },
        { creature: 'specter', name: say('Courtier', 'Cortesã'), at: [16, 13] },
        { creature: 'skeleton', name: say('Musician', 'Músico'), at: [11, 8] },
        { creature: 'skeleton', name: say('Dancer', 'Dançarina'), at: [13, 11] },
        { creature: 'skeleton', name: say('Dancer', 'Dançarino'), at: [16, 10] },
        { creature: 'skeleton', name: say('Musician', 'Musicista'), at: [18, 11] },
        { creature: 'giant-toad', at: [13, 20], hidden: true },
        { creature: 'giant-toad', at: [16, 19], hidden: true },
        {
          creature: 'ghost',
          name: say('Lady Silvaine', 'Dama Silvaine'),
          look: 'lady-silvaine',
          at: [30, 11],
        },
      ],
      treasure: [
        {
          ...{ item: 'chest', at: [17.1, 21.1], gold: 220 },
          inside: [
            { item: 'moonleaf-sword' },
            { item: 'bracers-of-archery' },
            { item: 'staff-of-the-python' },
            healing(say),
            healing(say),
          ],
        },
        { item: 'silvaines-ring', at: [29.45, 11.25], size: 0.5, hidden: true },
        // What someone copies from the stone.
        { item: 'words-of-the-stone', at: [25.75, 2.95], size: 0.5, hidden: true },
      ],
    },
    {
      id: 'briar-house',
      name: say('The house of Mother Briar', 'A casa de Mãe Espinheira'),
      ...{ columns: 34, rows: 24, gridTone: 'light' },
      revealed: [[0, 9, 3, 6]],
      party: [
        [0, 11],
        [1, 11],
        [0, 12],
        [1, 12],
      ],
      tokens: [
        { creature: 'cat', name: say('Soot', 'Fuligem'), at: [4, 11] },
        { creature: 'shrieker', at: [6, 8] },
        { creature: 'violet-fungus', at: [13, 9] },
        { creature: 'violet-fungus', at: [13, 14] },
        { creature: 'swarm-of-insects', at: [17, 2], hidden: true },
        { creature: 'swarm-of-insects', at: [21, 2], hidden: true },
        { creature: 'swarm-of-ravens', at: [21, 17] },
        { creature: 'shambling-mound', at: [19, 19], hidden: true },
        { creature: 'mother-briar', at: [26, 11] },
        { creature: 'commoner', name: say('Lark', 'Cotovia'), look: 'lark-thole', at: [22, 14] },
      ],
      treasure: [
        {
          item: 'jar-of-years',
          note: say('Ned, 48', 'Neco, 48'),
          at: [29.35, 5.2],
          size: 0.5,
        },
        {
          ...{ item: 'jar-of-years', quantity: 9 },
          note: say('Nine other names', 'Outros nove nomes'),
          at: [30.6, 5.2],
          size: 0.5,
        },
        {
          ...{ item: 'chest', at: [28.2, 12.2], gold: 300 },
          inside: [
            { item: 'broom-of-flying' },
            {
              item: 'potion-of-healing',
              note: say('Greater healing: 4d4 + 4', 'Cura maior: 4d4 + 4'),
            },
            {
              item: 'potion-of-healing',
              note: say('Greater healing: 4d4 + 4', 'Cura maior: 4d4 + 4'),
            },
          ],
        },
      ],
    },
    {
      id: 'heart-tree',
      name: say('Inside the Grandfather', 'Dentro do Avô'),
      ...{ columns: 36, rows: 24, gridTone: 'light' },
      revealed: [[0, 10, 6, 4.4]],
      party: [
        [0, 11],
        [1, 11],
        [0, 12],
        [1, 12],
      ],
      tokens: [
        { creature: 'dryad', name: say('Amarel', 'Amarílis'), at: [12, 2] },
        { creature: 'ankheg', at: [10, 19] },
        { creature: 'ankheg', at: [12, 20], hidden: true },
        { creature: 'mother-briar', at: [29, 13] },
        { creature: 'briar-root', at: [24, 8] },
        { creature: 'briar-root', at: [24, 15] },
        { creature: 'briar-root', at: [27, 15], hidden: true },
        { creature: 'briar-root', at: [27, 8], hidden: true },
        {
          creature: 'commoner',
          name: say('Lark', 'Cotovia'),
          look: 'lark-thole',
          at: [22, 13],
          hidden: true,
        },
        {
          creature: 'commoner',
          name: say('Garrick Thole', 'Germano Toral'),
          look: 'garrick-thole',
          at: [18, 12],
          hidden: true,
        },
      ],
      treasure: [
        // Set in the amber beside her.
        { item: 'staff-of-the-woodlands', at: [13.1, 2.6], size: 0.5, hidden: true },
        { item: 'pouch', at: [10.4, 21.3], size: 0.5, gold: 260, hidden: true },
        // What the tree lets fall when it wakes up.
        { item: 'heart-acorn', at: [25.75, 11.75], size: 0.5, hidden: true },
      ],
    },
  ],
  creatures: CREATURES[language],
  items: ITEMS[language],
  characters: PARTY[language],
  pages: pagesOf(PAGES[language], PLACES),
}));

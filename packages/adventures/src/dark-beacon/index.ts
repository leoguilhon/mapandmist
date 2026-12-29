import { inEachLanguage, pagesOf } from '../in-each-language.js';
import { PARTY } from '../party.js';
import type { ReadyCampaign } from '../ready-campaign.js';
import { healing } from '../treasure.js';
import { CREATURES } from './creatures.js';
import { ITEMS } from './items.js';
import { PAGES as EN } from './pages.en.js';
import { PAGES as PT } from './pages.pt.js';
import { PLACES } from './places.js';

const PAGES = { en: EN, pt: PT };

/**
 * For one to three, also without a game master. What can be seen is right for one
 * character; whoever is hidden comes in for the second and the third.
 */
export const DARK_BEACON = inEachLanguage<ReadyCampaign>((say, language) => ({
  id: 'dark-beacon',
  name: say('The Dark Beacon', 'A Torre Apagada'),
  description: say(
    'For a hundred years the beacon on the pass has kept the mist off the road. Tonight it did not light up. The salt wagons are already on their way, and the keeper’s dog has just come into the inn, alone, looking for someone brave.',
    'Há cem anos o farol da serra mantém a névoa longe da estrada. Esta noite ele não acendeu. As carroças do sal já estão a caminho, e o cachorro da guardiã acabou de entrar na taverna, sozinho, à procura de alguém com coragem.',
  ),
  summary: say(
    'A short climb to a tower that went dark, with a loyal dog at your side. Made for a single character, with or without a game master: the pages themselves lead you, one choice at a time. It also works for a group of two or three.',
    'Uma subida curta até uma torre que se apagou, com um cachorro fiel ao lado. Feita para um personagem só, com ou sem mestre: as próprias páginas conduzem, uma escolha por vez. Também serve para um grupo de dois ou três.',
  ),
  coverBiome: 'forest',
  coverSeed: 412,
  levels: [1, 1],
  players: [1, 3],
  sessions: [1, 1],
  scenes: [
    {
      id: 'beacon',
      name: say('The tower on the pass', 'A torre da serra'),
      ...{ columns: 30, rows: 20, gridTone: 'light' },
      revealed: [[0, 0, 15.4, 20]],
      covered: [
        [8, 6.5, 4.25],
        [1.3, 12.3, 4.8, 4.2],
      ],
      party: [
        [8, 17],
        [9, 17],
        [8, 18],
        [9, 18],
      ],
      tokens: [
        { creature: 'mastiff', name: say('Thunder', 'Trovão'), at: [7, 17] },
        { creature: 'bandit', name: say('Pip', 'Pio'), at: [2, 13] },
        { creature: 'bandit', name: 'Bruno', at: [8, 5] },
        { creature: 'bandit', at: [6, 4], hidden: true },
        { creature: 'bandit', at: [9, 7], hidden: true },
        {
          creature: 'commoner',
          name: say('Benedicta', 'Benedita'),
          look: 'keeper-benedicta',
          at: [18, 17],
        },
        { creature: 'giant-rat', at: [20, 15] },
        { creature: 'giant-rat', at: [20, 17], hidden: true },
        { creature: 'giant-rat', at: [17, 15], hidden: true },
        { creature: 'skeleton', name: say('First Keeper', 'Primeiro Guardião'), at: [26, 14] },
        { creature: 'skeleton', name: say('Keeper', 'Guardião'), at: [24, 16], hidden: true },
        { creature: 'skeleton', name: say('Keeper', 'Guardião'), at: [28, 16], hidden: true },
        { creature: 'magpie', at: [24, 3] },
        { creature: 'bandit', at: [21, 2], hidden: true },
        { creature: 'bandit', at: [23, 7], hidden: true },
      ],
      treasure: [
        {
          ...{ item: 'backpack', at: [10.2, 17.1] },
          inside: [healing(say), healing(say), { item: 'watchers-charm' }],
        },
        { item: 'watch-book', at: [7.05, 6.45], size: 0.5 },
        { item: 'cell-key', at: [4.6, 5.95], size: 0.5 },
        {
          ...{ item: 'chest', at: [20.6, 12.2], gold: 15 },
          inside: [healing(say), { item: 'oil' }],
        },
        { item: 'first-flame', at: [26.25, 17.15], size: 0.5 },
      ],
    },
  ],
  creatures: CREATURES[language],
  items: ITEMS[language],
  characters: PARTY[language],
  pages: pagesOf(PAGES[language], PLACES),
}));

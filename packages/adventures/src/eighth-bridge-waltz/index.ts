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

/**
 * For one to three, also without a game master, one map for each night. What can be seen is
 * right for one character; whoever is hidden comes in for the second and the third, or when
 * a page calls them. Who plays alone reads the names of the maps from the start, so they do not
 * tell what is there.
 */
export const EIGHTH_BRIDGE_WALTZ = inEachLanguage<ReadyCampaign>((say, language) => {
  const footman = say('Footman', 'Lacaio');
  const guest = say('Guest', 'Convidado');
  return {
    id: 'eighth-bridge-waltz',
    name: say('The Waltz on the Eighth Bridge', 'A Valsa da Oitava Ponte'),
    description: say(
      'At midnight a waltz comes over the river, and the whole city of Sevenbridge dances in its sleep. Everyone but you. In the morning nobody remembers, and every shoe has a hole in it. And through the fog comes a black carriage without horses, with a list.',
      'À meia-noite uma valsa atravessa o rio, e a cidade inteira de Setepontes dança dormindo. Todos, menos você. De manhã ninguém se lembra, e todo sapato está furado. E pela névoa vem uma carruagem preta sem cavalos, com uma lista.',
    ),
    summary: say(
      'Five nights in a city that dances in its sleep, among bridges, thieves, a theater of machines, and a ball you should not be at. Made for a single character, with or without a game master: the pages lead you, and somebody you wake up goes along. It also works for a group of two or three.',
      'Cinco noites em uma cidade que dança dormindo, entre pontes, ladrões, um teatro de máquinas e um baile em que você não deveria estar. Feita para um personagem só, com ou sem mestre: as páginas conduzem, e alguém que você acordar vai junto. Também serve para um grupo de dois ou três.',
    ),
    coverBiome: 'coast',
    coverSeed: 888,
    levels: [1, 4],
    players: [1, 3],
    sessions: [4, 6],
    scenes: [
      {
        id: 'goose-square',
        name: say('Night 1: Goose Square', 'Noite 1: a Praça da Gansa'),
        ...{ columns: 32, rows: 22, gridTone: 'light' },
        revealed: [[5.5, 7.4, 7.7, 9.3]],
        party: [
          [8, 13],
          [9, 13],
          [10, 13],
          [11, 13],
        ],
        tokens: [
          {
            creature: 'commoner',
            name: say('Philippa', 'Filipa'),
            look: 'innkeeper-philippa',
            at: [6, 9],
          },
          {
            creature: 'commoner',
            name: say('Crispin', 'Crispim'),
            look: 'lamplighter-crispin',
            at: [10, 11],
          },
          { creature: 'commoner', name: say('Card player', 'Jogador de cartas'), at: [11, 8] },
          { creature: 'commoner', name: say('Cook', 'Cozinheiro'), at: [3, 8] },
          { creature: 'madame-goose', at: [4, 10] },
          { creature: 'giant-rat', name: say('Rat', 'Rato'), at: [2, 10] },
          {
            creature: 'giant-rat',
            name: say('Another rat', 'Outro rato'),
            at: [4, 8],
            hidden: true,
          },
          {
            creature: 'giant-rat',
            name: say('One more rat', 'Mais um rato'),
            at: [2, 8],
            hidden: true,
          },
          {
            creature: 'guard',
            name: say('Sergeant Pike', 'Sargento Lança'),
            look: 'sergeant-pike',
            at: [17, 10],
          },
          {
            creature: 'bandit',
            name: say('Juniper', 'Jurema'),
            look: 'pickpocket-juniper',
            at: [16, 7],
          },
          { creature: 'commoner', name: say('Flower seller', 'Vendedor de flores'), at: [17, 7] },
          {
            creature: 'acolyte',
            name: say('Sister Clemence', 'Irmã Clemência'),
            look: 'sister-clemence',
            at: [22, 5],
          },
          { creature: 'commoner', name: say('Baker', 'Padeiro'), at: [25, 8] },
          { creature: 'cat', at: [19, 13] },
          { creature: 'skeleton', name: footman, look: 'bone-footman', at: [21, 12], hidden: true },
          {
            creature: 'skeleton',
            name: say('Second footman', 'Segundo lacaio'),
            look: 'bone-footman',
            at: [20, 14],
            hidden: true,
          },
          {
            creature: 'skeleton',
            name: say('Third footman', 'Terceiro lacaio'),
            look: 'bone-footman',
            at: [21, 15],
            hidden: true,
          },
          { creature: 'empty-coachman', at: [25, 14], hidden: true },
        ],
        treasure: [
          {
            item: 'backpack',
            name: say('Crispin’s satchel', 'Bornal de Crispim'),
            at: [11, 11],
            inside: [healing(say), healing(say), { item: 'hooded-lantern' }],
          },
          {
            item: 'pouch',
            name: say('Tip jar', 'Pote de gorjetas'),
            at: [6, 10],
            size: 0.5,
            gold: 6,
            hidden: true,
          },
          { item: 'silver-polish', at: [3, 10], size: 0.5, hidden: true },
          { item: 'bronze-receipt', at: [16, 18], size: 0.5, hidden: true },
          { item: 'oil', quantity: 2, at: [16, 20.5], size: 0.5 },
          { ...healing(say), at: [21, 20], size: 0.5, hidden: true },
        ],
      },
      {
        id: 'seventh-bridge',
        name: say('Night 2: under the seventh bridge', 'Noite 2: debaixo da sétima ponte'),
        ...{ columns: 32, rows: 20, gridTone: 'light' },
        revealed: [[0, 1.4, 6, 6]],
        party: [
          [2, 4],
          [3, 4],
          [2, 5],
          [3, 5],
        ],
        tokens: [
          { creature: 'commoner', name: say('Lookout', 'Olheiro'), at: [5, 6] },
          {
            creature: 'commoner',
            name: say('Umbrella seller', 'Vendedora de guarda-chuvas'),
            at: [7, 6],
          },
          { creature: 'commoner', name: say('Key seller', 'Vendedor de chaves'), at: [13, 6] },
          { creature: 'commoner', name: say('Secret seller', 'Vendedor de segredos'), at: [3, 8] },
          { creature: 'noble', name: 'Mabel', look: 'rag-queen', at: [14, 9] },
          {
            creature: 'zombie',
            name: say('Drowned toll collector', 'Cobrador afogado'),
            at: [27, 6],
          },
          {
            creature: 'zombie',
            name: say('Second collector', 'Segundo cobrador'),
            at: [28, 7],
            hidden: true,
          },
          {
            creature: 'zombie',
            name: say('Third collector', 'Terceiro cobrador'),
            at: [25, 9],
            hidden: true,
          },
          { creature: 'empty-coachman', at: [20, 9], hidden: true },
          {
            creature: 'skeleton',
            name: footman,
            look: 'bone-footman',
            at: [20, 7],
            hidden: true,
          },
          {
            creature: 'skeleton',
            name: say('Second footman', 'Segundo lacaio'),
            look: 'bone-footman',
            at: [19, 11],
            hidden: true,
          },
        ],
        treasure: [
          {
            item: 'chest',
            name: say('Strongbox', 'Cofre'),
            at: [29, 5.5],
            locked: true,
            gold: 40,
            inside: [{ item: 'bridge-charter' }, { item: 'page-piece' }, healing(say)],
          },
          { item: 'silver-polish', at: [25.5, 11], size: 0.5, hidden: true },
          { item: 'patchwork-cloak', at: [16, 9], size: 0.5, hidden: true },
        ],
      },
      {
        id: 'theater',
        name: say('Night 3: the Painted Moon', 'Noite 3: a Lua Pintada'),
        ...{ columns: 34, rows: 22, gridTone: 'light' },
        revealed: [[0, 0, 5, 22]],
        party: [
          [2, 16],
          [3, 16],
          [2, 17],
          [3, 17],
        ],
        tokens: [
          {
            creature: 'commoner',
            name: say('Isolde', 'Isolda'),
            look: 'machinist-isolde',
            at: [16, 5],
          },
          {
            creature: 'animated-armor',
            name: say('The Conductor', 'O Maestro'),
            look: 'brass-conductor',
            at: [22, 10],
          },
          {
            creature: 'flying-sword',
            name: say('First bow', 'Primeiro arco'),
            at: [21, 7],
            hidden: true,
          },
          {
            creature: 'flying-sword',
            name: say('Second bow', 'Segundo arco'),
            at: [21, 14],
            hidden: true,
          },
          { creature: 'secretary-hush', at: [30, 10], hidden: true },
          {
            creature: 'skeleton',
            name: footman,
            look: 'bone-footman',
            at: [32, 10],
            hidden: true,
          },
          {
            creature: 'skeleton',
            name: say('Second footman', 'Segundo lacaio'),
            look: 'bone-footman',
            at: [32, 11],
            hidden: true,
          },
        ],
        treasure: [
          { ...healing(say), at: [6.7, 19.1], size: 0.5, hidden: true },
          { item: 'silver-polish', at: [7.2, 9.4], size: 0.5, hidden: true },
          { item: 'page-piece', at: [22.4, 11.2], size: 0.5, hidden: true },
          { item: 'tuning-fork', at: [18.4, 5.4], size: 0.5, hidden: true },
          { item: 'blank-invitation', at: [27.4, 11.8], size: 0.5, hidden: true },
        ],
      },
      {
        id: 'house-on-the-bridge',
        name: say('Night 4: on the river', 'Noite 4: no meio do rio'),
        ...{ columns: 36, rows: 24, gridTone: 'light' },
        revealed: [[0, 8.6, 7.6, 5.8]],
        party: [
          [0, 11],
          [1, 11],
          [0, 12],
          [1, 12],
        ],
        tokens: [
          { creature: 'empty-coachman', at: [5, 10] },
          {
            creature: 'skeleton',
            name: say('Doorman', 'Porteiro'),
            look: 'bone-footman',
            at: [12, 10],
          },
          {
            creature: 'skeleton',
            name: say('Cloakroom footman', 'Lacaio da chapelaria'),
            look: 'bone-footman',
            at: [10, 18],
          },
          { creature: 'lord-gloam', at: [18, 11] },
          {
            creature: 'commoner',
            name: say('Cordelia', 'Cordélia'),
            look: 'musician-cordelia',
            at: [21, 11],
          },
          {
            creature: 'commoner',
            name: say('Crispin', 'Crispim'),
            look: 'lamplighter-crispin',
            at: [16, 13],
            hidden: true,
          },
          { creature: 'commoner', name: 'Edgar', at: [17, 13] },
          { creature: 'commoner', name: guest, at: [15, 9] },
          { creature: 'commoner', name: say('Second guest', 'Segundo convidado'), at: [16, 9] },
          { creature: 'commoner', name: say('Third guest', 'Terceiro convidado'), at: [20, 13] },
          { creature: 'commoner', name: say('Fourth guest', 'Quarto convidado'), at: [20, 14] },
          { creature: 'shadow', name: say('Unhung portrait', 'Retrato sem moldura'), at: [15, 4] },
          {
            creature: 'shadow',
            name: say('Second portrait', 'Segundo retrato'),
            at: [17, 5],
            hidden: true,
          },
          {
            creature: 'shadow',
            name: say('Third portrait', 'Terceiro retrato'),
            at: [13, 5],
            hidden: true,
          },
          {
            creature: 'skeleton',
            name: say('Kitchen footman', 'Lacaio da cozinha'),
            look: 'bone-footman',
            at: [24, 19],
          },
          { creature: 'secretary-hush', at: [24, 4], hidden: true },
        ],
        treasure: [
          { ...healing(say), at: [23, 17], size: 0.5, hidden: true },
          { item: 'silver-polish', at: [25.5, 18.5], size: 0.5, hidden: true },
          { item: 'guest-book', at: [25, 4.5], size: 0.5 },
          {
            item: 'chest',
            at: [27.5, 3],
            locked: true,
            gold: 60,
            inside: [{ item: 'cloak-of-protection' }, { item: 'blank-invitation' }, healing(say)],
          },
          { item: 'page-piece', at: [20.2, 3.4], size: 0.5, hidden: true },
          { item: 'noon-rose', at: [33, 11.5], size: 0.5, hidden: true },
        ],
      },
      {
        id: 'house-in-pieces',
        name: say('Night 5: on the river again', 'Noite 5: de novo no rio'),
        ...{ columns: 34, rows: 22, gridTone: 'light' },
        revealed: [[0.8, 8.2, 8.6, 6.2]],
        party: [
          [5, 10],
          [6, 10],
          [5, 11],
          [6, 11],
        ],
        tokens: [
          { creature: 'skeleton', name: footman, look: 'bone-footman', at: [8, 19] },
          {
            creature: 'skeleton',
            name: say('Second footman', 'Segundo lacaio'),
            look: 'bone-footman',
            at: [9, 19],
          },
          {
            creature: 'skeleton',
            name: say('Third footman', 'Terceiro lacaio'),
            look: 'bone-footman',
            at: [7, 17],
            hidden: true,
          },
          {
            creature: 'skeleton',
            name: say('Fourth footman', 'Quarto lacaio'),
            look: 'bone-footman',
            at: [11, 17],
            hidden: true,
          },
          { creature: 'secretary-hush', at: [6, 18], hidden: true },
          { creature: 'zombie', name: say('Last collector', 'Último cobrador'), at: [19, 18] },
          { creature: 'lord-gloam', at: [24, 8] },
          {
            creature: 'commoner',
            name: say('Cordelia', 'Cordélia'),
            look: 'musician-cordelia',
            at: [28, 9],
          },
          { creature: 'commoner', name: guest, at: [19, 9] },
          { creature: 'commoner', name: say('Second guest', 'Segundo convidado'), at: [25, 5] },
          { creature: 'commoner', name: say('Third guest', 'Terceiro convidado'), at: [26, 12] },
          {
            creature: 'empty-coachman',
            name: say('A coat on a hook', 'Um casaco no gancho'),
            at: [19, 11],
            hidden: true,
          },
          {
            creature: 'empty-coachman',
            name: say('Another coat', 'Outro casaco'),
            at: [30, 12],
            hidden: true,
          },
        ],
        treasure: [
          {
            item: 'chest',
            at: [10.4, 19],
            gold: 75,
            inside: [healing(say), healing(say)],
          },
          { item: 'silver-polish', at: [14.4, 5], size: 0.5, hidden: true },
        ],
      },
    ],
    creatures: CREATURES[language],
    items: ITEMS[language],
    characters: PARTY[language],
    pages: pagesOf(PAGES[language], PLACES),
  };
});

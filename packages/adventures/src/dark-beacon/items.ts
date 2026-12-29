import { newItem } from '@app/dnd5e';
import { inEachLanguage } from '../in-each-language.js';
import type { ReadyOwnItem } from '../ready-campaign.js';

/** Whoever takes one reads its text, so it tells only what can be seen. */
export const ITEMS = inEachLanguage<readonly ReadyOwnItem[]>((say) => [
  {
    id: 'watchers-charm',
    basedOn: 'holy-amulet',
    item: {
      ...newItem(),
      ...{ category: 'wondrous', rarity: 'uncommon' },
      name: say('Watcher’s Charm', 'Amuleto da Vigia'),
      text: say(
        'A small tower cut out of brass, warm to the touch. While you wear it, the first time you would drop to 0 hit points you drop to 1 instead. Once it has done this, it can’t do it again until the next dawn.',
        'Uma torre pequena recortada em latão, morna ao toque. Enquanto você o usa, na primeira vez em que cairia para 0 pontos de vida, fica com 1. Depois disso, só volta a funcionar no próximo amanhecer.',
      ),
    },
  },
  {
    id: 'watch-book',
    basedOn: 'book',
    item: {
      ...newItem(),
      ...{ weight: 2 },
      name: say('Book of the Watch', 'Livro da Vigia'),
      text: say(
        'One line for each night, for a hundred years. The corner of one page is folded, twenty years back: “Thick mist. A girl followed the light to the door, eight or nine years old, alone. She says that her name is Magpie. She ate three bowls of soup. I gave her my red scarf. In the morning she was gone, and she had washed the bowl.”',
        'Uma linha para cada noite, por cem anos. Uma página tem o canto dobrado, vinte anos atrás: “Névoa grossa. Uma menina seguiu a luz até a porta, oito ou nove anos, sozinha. Diz que se chama Gralha. Tomou três pratos de sopa. Dei a ela o meu lenço vermelho. De manhã tinha ido embora, e o prato estava lavado.”',
      ),
    },
  },
  {
    id: 'cell-key',
    item: {
      ...newItem(),
      name: say('Key to the Cellar', 'Chave do Porão'),
      text: say(
        'Heavy, made of iron. It hangs from a piece of string with a dog’s tooth marks on it.',
        'Pesada, de ferro. Está presa a um barbante com marcas de dente de cachorro.',
      ),
    },
  },
  {
    id: 'first-flame',
    basedOn: 'hooded-lantern',
    item: {
      ...newItem(),
      ...{ category: 'wondrous', rarity: 'rare', weight: 1 },
      name: say('Lantern of the First Flame', 'Lanterna da Primeira Chama'),
      text: say(
        'It burns without oil, and neither wind nor water puts it out. It sheds bright light for 30 feet and dim light for another 30, and no mist enters that light.',
        'Arde sem óleo, e nem vento nem água a apagam. Emite luz plena por 9 m e penumbra por mais 9 m, e nenhuma névoa entra nessa luz.',
      ),
    },
  },
]);

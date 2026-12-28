import { newItem } from '@app/dnd5e';
import { inEachLanguage } from '../in-each-language.js';
import type { ReadyOwnItem } from '../ready-campaign.js';

/** Whoever takes one reads its text, so it tells only what can be seen. */
export const ITEMS = inEachLanguage<readonly ReadyOwnItem[]>((say) => [
  {
    id: 'tin-whistle',
    basedOn: 'signal-whistle',
    item: {
      ...newItem(),
      name: say('Crushed Tin Whistle', 'Apito de Lata Amassado'),
      text: say(
        'Black with age and flattened on one side. Someone scratched a D on it, with a child’s hand.',
        'Preto de tão velho e achatado de um lado. Alguém riscou nele um D, com letra de criança.',
      ),
    },
  },
  {
    id: 'davys-whistle',
    basedOn: 'signal-whistle',
    item: {
      ...newItem(),
      ...{ category: 'wondrous', rarity: 'uncommon' },
      name: say('Davy’s Whistle', 'Apito de Davi'),
      text: say(
        'As an action, you can blow it to wake everyone asleep within 60 feet of you. Once used, it can’t be used this way again until the next dawn.',
        'Com uma ação, você pode soprá-lo para acordar todos os que dormem a até 18 m de você. Depois de usado, só volta a funcionar no próximo amanhecer.',
      ),
    },
  },
  {
    id: 'account-book',
    basedOn: 'book',
    item: {
      ...newItem(),
      ...{ weight: 1 },
      name: say('The Miller’s Account Book', 'Caderno de Contas do Moleiro'),
      text: say(
        'Five generations of sacks, debts, and rain. On the first page, in old handwriting: “Rudd keeps the wheel. Pyre keeps the key. Laye keeps the name. The little one never touches the big one.”',
        'Cinco gerações de sacos, dívidas e chuva. Na primeira página, em letra antiga: “Arruda guarda a roda. Pires guarda a chave. Lages guarda o nome. A pequena não encosta na grande.”',
      ),
    },
  },
  {
    id: 'returned-letters',
    basedOn: 'paper',
    item: {
      ...newItem(),
      name: say('Returned Letters', 'Cartas Devolvidas'),
      text: say(
        'A bundle tied with string, all addressed to “the Laye family, wherever they may be”. They tell of a boy named Davy, found in the river three days later, and of the grave with no name where he lies, at the top of the graveyard.',
        'Um maço amarrado com barbante, todas para “família Lages, onde estiver”. Falam de um menino chamado Davi, encontrado no rio três dias depois, e da cova sem nome onde está, no alto do cemitério.',
      ),
    },
  },
  {
    id: 'cell-key',
    basedOn: 'lock',
    item: {
      ...newItem(),
      name: say('Key to the Cell', 'Chave da Cela'),
      text: say(
        'Heavy, made of iron, and newer than the door it belongs to.',
        'Pesada, de ferro, e mais nova que a porta que ela abre.',
      ),
    },
  },
  {
    id: 'drawing-of-the-door',
    basedOn: 'parchment',
    item: {
      ...newItem(),
      name: say('Drawing of the Door', 'Desenho da Porta'),
      text: say(
        'A round door seen from above, with three hands at its center and 24 marks around the edge. Eighteen of them are painted black.',
        'Uma porta redonda vista de cima, com três mãos no centro e 24 riscos em volta da borda. Dezoito estão pintados de preto.',
      ),
    },
  },
]);

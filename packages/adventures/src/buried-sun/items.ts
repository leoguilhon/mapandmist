import { newItem } from '@app/dnd5e';
import { forged } from '../forged.js';
import { inEachLanguage } from '../in-each-language.js';
import type { ReadyOwnItem } from '../ready-campaign.js';

/** Whoever takes one reads its text, so it tells only what can be seen. */
export const ITEMS = inEachLanguage<readonly ReadyOwnItem[]>((say, language) => [
  {
    id: 'clay-token',
    item: {
      ...newItem(),
      ...{ cost: 5 },
      name: say('Clay Water Token', 'Ficha de Água'),
      text: say(
        'A disc of baked clay with a cup stamped on it, and the mark of Sevenwells on the back. One token, one cup.',
        'Um disco de barro cozido com um copo carimbado de um lado e a marca de Sete Poços do outro. Uma ficha, um copo.',
      ),
    },
  },
  {
    id: 'sun-arc',
    item: {
      ...newItem(),
      ...{ cost: 50_000, weight: 4 },
      name: say('Arc of the Sun Disc', 'Arco do Disco do Sol'),
      text: say(
        'A curved piece of gold as long as an arm, with rays along its outer edge. It was pried off something round. In the shade it is cold; in the sun it hums, very low.',
        'Uma peça curva de ouro do tamanho de um braço, com raios na borda de fora. Foi arrancada de alguma coisa redonda. Na sombra é fria; no sol faz um zumbido bem baixo.',
      ),
    },
  },
  {
    id: 'sun-rim',
    item: {
      ...newItem(),
      ...{ cost: 150_000, weight: 12 },
      name: say('Rim of the Sun Disc', 'Borda do Disco do Sol'),
      text: say(
        'A whole ring of gold with rays all around it, and no seam where the three pieces met. It is always as warm as a wall at the end of the afternoon. The middle is empty.',
        'Um anel inteiro de ouro com raios em toda a volta, sem emenda onde os três pedaços se juntaram. Está sempre morno, como um muro no fim da tarde. O meio é vazio.',
      ),
    },
  },
  {
    id: 'channel-plan',
    basedOn: 'map-case',
    item: {
      ...newItem(),
      name: say('Plan of the Old Channels', 'Planta dos Canais Antigos'),
      text: say(
        'Copied by six wardens, each correcting the one before. Seven lines go down from the seven wells, turn west, and leave the page. On the edge somebody wrote: “Where to?”',
        'Copiada por seis zeladores, cada um corrigindo o anterior. Sete linhas descem dos sete poços, viram para oeste e saem da página. Na margem alguém escreveu: “Para onde?”',
      ),
    },
  },
  {
    id: 'cosmos-contract',
    basedOn: 'parchment',
    item: {
      ...newItem(),
      name: say('Contract without Questions', 'Contrato sem Perguntas'),
      text: say(
        '“To V. and company: 200 now, 800 on delivery of the golden disc. The buyer does not ask where it was. The sellers do not say.” Signed with a small barrel.',
        '“A V. e companhia: 200 agora, 800 na entrega do disco de ouro. O comprador não pergunta onde estava. Os vendedores não contam.” Assinado com um barrilzinho.',
      ),
    },
  },
  {
    id: 'vesks-notebook',
    basedOn: 'book',
    item: {
      ...newItem(),
      ...{ weight: 1 },
      name: say('Vance’s Notebook', 'Caderno de Vance'),
      text: say(
        'Prices, routes, debts. The last pages are written by a shaking hand: “It comes off in three. The middle is too heavy. It wasn’t on the wall like a jewel. It was over him like a lid.”',
        'Preços, rotas, dívidas. As últimas páginas são de uma mão que tremia: “Sai em três. O meio pesa demais. Não estava na parede como uma joia. Estava em cima dele como uma tampa.”',
      ),
    },
  },
  {
    id: 'midnight-tray',
    basedOn: 'steel-mirror',
    item: {
      ...newItem(),
      ...{ cost: 1500, weight: 6 },
      name: say('Bronze Tray', 'Bandeja de Bronze'),
      text: say(
        'Round, heavy, and polished until it shows every wrinkle. On the back there is a peg nobody needs to carry tea, and a small moon.',
        'Redonda, pesada e polida até mostrar cada ruga. Atrás há um pino que ninguém precisa para servir chá, e uma lua pequena.',
      ),
    },
  },
  {
    id: 'ilvanes-diary',
    basedOn: 'book',
    item: {
      ...newItem(),
      ...{ weight: 2 },
      name: say('Evelyn’s Diary', 'Diário de Evelyn'),
      text: say(
        '“He asked me for a night that would never come. I made him a noon that never ends, and hung it over his bed. May the sun forgive me for the use I gave it.”',
        '“Ele me pediu uma noite que nunca chegasse. Fiz para ele um meio-dia que nunca acaba, e o pendurei em cima da sua cama. Que o sol me perdoe pelo uso que dei a ele.”',
      ),
    },
  },
  {
    id: 'high-noon',
    basedOn: 'weapon-1-2-or-3',
    item: forged(language, 'weapon-1-2-or-3', 'greatsword', say('High Noon', 'Sol a Pino')),
  },
  {
    id: 'eighth-well-deed',
    basedOn: 'parchment',
    item: {
      ...newItem(),
      name: say('Deed to the Eighth Well', 'Escritura do Oitavo Poço'),
      text: say(
        'With the seal of Sevenwells, which now has the wrong name. Whoever is written here drinks for free, forever, and so does their camel.',
        'Com o selo de Sete Poços, que agora tem o nome errado. Quem estiver escrito aqui bebe de graça, para sempre, e o seu camelo também.',
      ),
    },
  },
]);

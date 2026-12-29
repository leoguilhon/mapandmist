import type { PageText } from '../in-each-language.js';
import { prose } from '../prose.js';
import type { PageId } from './pages.en.js';

const BEFORE = 'Antes de jogar';
const EVENING = 'O anoitecer';
const TOWER = 'A torre';
const DAWN = 'Antes do amanhecer';
const MASTER = 'Para quem mestra';

export const PAGES: Readonly<Record<PageId, PageText>> = {
  start: {
    chapter: BEFORE,
    title: 'Por onde começar',
    text: prose`
      Esta é uma história curta, para um a três personagens de 1º nível. Leva de uma a duas horas e se passa toda em um mapa só.

      ## Para jogar sozinho(a)
      Leia [[Como jogar sozinho(a)]] e depois [[Na taverna]]. Ninguém mais é preciso: estas páginas fazem o papel do mestre. Abra cada uma só quando a história mandar.

      ## Para mestrar para uma a três pessoas
      Leia antes [[O que está acontecendo]] e [[Lutas para um, dois ou três]]. Elas contam a história toda, então não servem para quem vai jogar sozinho(a).
    `,
  },
  alone: {
    chapter: BEFORE,
    title: 'Como jogar sozinho(a)',
    text: prose`
      ## Preparar
      - Escolha quem você é quando o mapa abrir: um dos quatro personagens ou um seu. Dá para trocar depois em **Fichas**. Com Dandara e Anselmo é mais fácil; com Nina e Ilan é preciso esperteza.
      - Os outros ficam na taverna e saem do mapa sozinhos.
      - Deixe **Ver como jogador(a)** ligado, nas ferramentas da mesa: “Jogar sozinho(a)” já o ligou. A névoa esconde o que você ainda não descobriu.
      - Os trechos borrados entregam surpresas. Clique em um só depois de fazer aquela escolha ou passar por aquilo.
      - O cachorro é seu. Ele se move e luta logo depois de você.

      ## Como funciona
      - Leve o seu token até um pino numerado e clique nele para ler o que há ali.
      - A página diz **Revele** quando você pode ver uma sala. Abra a **Névoa**, escolha “Revelar” e arraste sobre a sala toda.
      - Leia até aparecer uma escolha, decida, e só então continue.
      - Quando rolar os dados, aceite o resultado: a história também anda quando você falha.

      ## Na luta
      - Clique no token de um inimigo e no coração para abrir a ficha dele. Os ataques estão em “Ações”, no fim.
      - Os números destacados no texto rolam os dados: o primeiro é para acertar, o segundo é o dano.
      - Um ataque acerta se o total for igual ou maior que a CA do alvo. Tire o dano da vida dele na mesma ficha.

      ## Um herói só
      - Uma vez por luta, role de novo um d20 seu, à sua escolha, e use o melhor número.
      - Com 0 pontos de vida você não morre: leia [[Se você cair]].

      ## As marcas da névoa
      A noite não espera. Anote uma **marca** sempre que uma página mandar e também a cada descanso curto, que aqui leva dez minutos em vez de uma hora. As marcas contam no fim.

      ## Quando a página não responde
      Faça uma pergunta de sim ou não e role 1d6. De 1 a 2, não. De 3 a 4, sim, mas custa alguma coisa. De 5 a 6, sim.
    `,
  },
  inn: {
    chapter: EVENING,
    title: 'Na taverna',
    text: prose`
      > A taverna de Vau da Névoa está quente, cheira a sopa de cebola e ficou em silêncio. Todos olham pela mesma janela. No alto da serra, onde o farol ardeu todas as noites por cem anos, não há nada. Só a névoa, descendo.

      > Alguma coisa arranha a porta. Um cachorro grande entra, encharcado, com uma corda roída no pescoço. Passa pelo fogo, passa pela sopa, senta diante da única pessoa armada dali e espera.

      A taverneira, **Agnes**, conhece o cachorro: é o **Thunder**, e ele nunca sai de perto de **Eleanor**, a guardiã do farol.

      ## O que Agnes pede
      As carroças do sal cruzam a serra hoje, e a filha dela, Lily, conduz a primeira. Sem a luz, vão errar a estrada, e ao lado da estrada há um precipício. Alguém precisa acender o farol **antes da meia-noite**. Ela oferece **30 po**, que é tudo o que há no pote.

      ## O que Agnes sabe
      - Eleanor tem setenta anos e é dura como uma bota. Se a luz apagou, alguém apagou.
      - Três estranhos passaram ontem e compraram corda. A chefe, uma mulher de lenço vermelho, pagou e disse obrigada.
      - A torre é mais velha que a vila. Eleanor diz que os primeiros guardiões ainda estão lá embaixo, e que são boa companhia.

      ## Antes de subir
      Agnes prepara uma **mochila**. Ela está no mapa, ao lado do caminho: abra e pegue o que há dentro. O [[Amuleto da Vigia]] era da avó dela.

      Thunder já está na porta. Siga para [[1. O pátio]].
    `,
  },
  yard: {
    chapter: TOWER,
    title: '1. O pátio',
    text: prose`
      > O caminho termina diante de uma torre redonda, preta contra a névoa. Nenhuma luz no alto. A porta está fechada, e um fio de fumaça sai da chaminé. À esquerda há um pequeno estábulo, e de lá vem um som que ou é um serrote, ou é alguém roncando.

      Thunder rosna para a torre, não para o estábulo.

      ## Olhar em volta
      Sabedoria (Percepção) CD 10: ||três pares de botas entraram, e o menor deles saiu para olhar o precipício e voltou. Entre as pedras da parede há palavras antigas, gastas pelo vento: **“Eu guardo a noite.”**||

      ## Para onde ir
      - Ao estábulo, ver quem está roncando: [[2. O estábulo]].
      - Direto à porta da torre: [[3. O salão]].
    `,
  },
  stable: {
    chapter: TOWER,
    title: '2. O estábulo',
    text: prose`
      **Revele** o estábulo.

      > Um rapaz dorme no feno de boca aberta, abraçado a uma besta como se fosse uma boneca. Puseram ele aqui para vigiar.

      É **Peter**, [[Bandido|bandido]] há exatos nove dias.

      ## O que fazer
      - **Deixar ele em paz.** Destreza (Furtividade) CD 8 para sair como entrou.
      - **Tirar a besta e acordar o rapaz.** ||Ele levanta as mãos na hora e conta tudo o que sabe, logo abaixo.||
      - **Amarrar.** ||Corda não falta. Ele pede, com educação, um cobertor.||
      - **Atacar.** ||Ele acorda e luta, e se rende com 5 pontos de vida ou menos. O barulho custa uma **marca**.||

      ||Se o silêncio falhar, ele acorda assustado. Carisma (Persuasão ou Intimidação) CD 10 o acalma; se não der certo, ele luta.||

      ## O que Peter sabe
      - ||Há mais dois na torre: Bernard, embaixo, no salão, e a chefe, **Diana**, lá em cima, junto da lâmpada.||
      - ||Quem bate na porta e diz **“sal e sombra”** entra sem briga.||
      - ||Eles só queriam que as carroças parassem. Ninguém falou a ele do precipício. Quando ouve, fica branco.||
      - ||A velha está trancada no porão, e há outra coisa lá embaixo. Anda de noite, desde que a luz apagou.||

      Siga para [[3. O salão]].
    `,
  },
  hall: {
    chapter: TOWER,
    title: '3. O salão',
    text: prose`
      A porta não está trancada. Dá para entrar direto ou bater e dizer a senha, para quem souber. **Revele** o salão redondo.

      > Um fogo, uma mesa, um ensopado que outra pessoa fez. Um homem grande joga dados contra si mesmo, e está perdendo. Ele levanta os olhos.

      É **Bernard**, um [[Bandido|bandido]].

      ## Passar por Bernard
      - **Com a senha.** ||Ele acha que é gente nova no bando e volta aos dados. Dá para olhar tudo com calma.||
      - **Conversando.** Carisma (Enganação ou Persuasão) CD 13. ||Falar do precipício ou de Lily baixa a CD para 10. Convencido, ele pega o casaco e desce para a vila sem olhar para trás.||
      - **Lutando.** ||Ele luta com uma cimitarra e se rende com 3 pontos de vida ou menos.||

      ## O que há aqui
      - Na mesa, debaixo dos dados, o [[Livro da Vigia]]. **Leia o item**: a última página importa.
      - Na estante, a [[Chave do Porão]].
      - O fogo é bom para um descanso curto. Custa uma **marca**, como sempre.

      ## Para onde ir
      - Pelo alçapão, para baixo, onde alguém bate em alguma coisa: [[4. O porão]].
      - Pela escada em espiral, para cima, onde alguém anda de um lado para o outro: [[6. A sala da lâmpada]]. Mas farol precisa de fogo, e lá em cima está tudo escuro.
    `,
  },
  cellar: {
    chapter: TOWER,
    title: '4. O porão',
    text: prose`
      Leve o seu token ao porão, no lado direito do mapa, ao pé da escada. **Revele** a sala.

      > Cheira a maçã e pedra molhada. Atrás de uma fileira de grades, uma velha bate uma caneca de lata, sem pressa, como quem já está nisso há horas. Ela para. “Demorou, hein”, diz para o cachorro.

      De trás dos sacos sai um [[Rato gigante|rato gigante]], gordo e ofendido. Ele ataca quem chegar mais perto das maçãs. Uma maçã jogada bem longe também resolve: Destreza CD 10.

      ## Eleanor
      A chave do salão abre as grades. Sem ela, Destreza com ferramentas de ladrão CD 12 ou Força CD 15; falhar custa uma **marca**, e aí abre mesmo assim.

      - ||“Jogaram água na lâmpada, os tontos. Água! Agora ela só pega com a **Primeira Chama**, a que fica lá na cripta.”||
      - ||“Quem dorme lá são os primeiros guardiões. Eles se levantam quando a luz apaga, e não sabem quem é quem. Diga o que está escrito na parede da torre. **Eu guardo a noite.** E diga com vontade.”||
      - O joelho dela está inchado e não sobe escada. Ela fica, com a caneca, para o caso de o rato voltar.
      - ||Se alguém fala da mulher de lenço vermelho, ela franze a testa. “Eu já vi esse lenço. Procure no livro, vinte anos atrás.”||

      ## O que há aqui
      O baú tem o que os guardiões separaram para os dias ruins.

      A passagem à direita leva à [[5. A cripta]].
    `,
  },
  crypt: {
    chapter: TOWER,
    title: '5. A cripta',
    text: prose`
      **Revele** a cripta e a passagem.

      > Duas tumbas de pedra, o chão limpo, flores frescas. No fundo, uma lanterna antiga arde sozinha, com uma chama pequena e firme. No meio do caminho, alguém está de pé. Não sobrou nada além dos ossos, e eles seguram a espada como quem ocupa um posto.

      É um [[Esqueleto|esqueleto]], o primeiro guardião. Thunder se deita e abana o rabo.

      ## O que fazer
      - **Dizer as palavras.** ||Quem diz “Eu guardo a noite” em voz alta não precisa de teste. O guardião baixa a espada, abre caminho e fica ali olhando, quase com orgulho.||
      - **Dar a volta.** Destreza (Furtividade) CD 13 para chegar à lanterna e voltar. Se falhar, ele ataca.
      - **Lutar.** ||Ele luta até cair e não segue ninguém para fora da cripta. O barulho custa uma **marca**.||

      ## A Primeira Chama
      Pegue a [[Lanterna da Primeira Chama]] no pedestal. Ela não pesa quase nada. Por todo o caminho de volta, puxa para a frente, como um cachorro que conhece a estrada.

      Agora, ao topo: [[6. A sala da lâmpada]].
    `,
  },
  lamp: {
    chapter: TOWER,
    title: '6. A sala da lâmpada',
    text: prose`
      Leve o seu token ao topo da torre, no lado direito do mapa, junto da escada. **Revele** a sala redonda.

      > Aqui em cima o vento tem dentes. A grande lâmpada ocupa o meio da sala, molhada e morta. Encostada na mureta, uma mulher de lenço vermelho vigia a serra. Lá embaixo, bem pequena, uma fila de lanternas anda na direção errada.

      > “Não chegue mais perto”, ela diz, e puxa a espada. “Daqui a uma hora eles param, a gente pega o sal, e ninguém se machuca.”

      É [[Diana]]. ||Ela não sabe do precipício.||

      ## Conversar
      - **Com o [[Livro da Vigia]]**: ||mostre a ela a página de vinte anos atrás. Não precisa de teste. Ela lê duas vezes e guarda a espada.||
      - **Sem ele**: ||Carisma (Persuasão) CD 14, ou 11 para quem fala do precipício. Só uma tentativa. Se falhar, ela ataca.||

      ## Acender a lâmpada
      Quem tem a [[Lanterna da Primeira Chama]] acende a lâmpada com uma ação, estando ao lado dela. Dá para fazer isso no meio da luta. ||Com a lâmpada acesa, Diana vê as carroças, vê o precipício e solta a espada.||

      Sem a lanterna, a lâmpada não pega. Ela está na [[5. A cripta|cripta]], e descer para buscar agora custa uma **marca**.

      ## Lutar
      ||Ela luta bem, mas não até a morte: se rende com 7 pontos de vida ou menos.||

      Com a lâmpada acesa, leia [[Quando a luz voltar]].
    `,
  },
  fall: {
    chapter: DAWN,
    title: 'Se você cair',
    text: prose`
      > Primeiro, o escuro. Depois um focinho gelado, uma língua muito molhada e alguém resmungando.

      Quem decide é a névoa, e hoje ela está paciente. Some **duas marcas** e acorde com metade dos seus pontos de vida, arredondada para cima. Thunder está ao lado, mesmo que também tenha caído.

      ## Onde você acorda
      - **Quem derrubou foi um dos bandidos.** ||Você está no porão, e Eleanor faz um curativo com um pedaço do próprio casaco. As suas coisas estão em um canto: ninguém ali queria matar. Continue em [[4. O porão]]. Quem derrubou você está com os pontos de vida que tinham sobrado.||
      - **Foi o rato ou o guardião.** ||Você está ao pé da escada do porão. O rato sumiu. O guardião voltou ao lugar, como se nada tivesse acontecido.||

      Se for a terceira vez, a noite acabou: ||leia [[Quando a luz voltar]] como se tivesse seis marcas. Thunder subiu por conta própria, com a lanterna entre os dentes.||
    `,
  },
  light: {
    chapter: DAWN,
    title: 'Quando a luz voltar',
    text: prose`
      > A chama hesita, pega e sobe. A luz passa sobre a névoa como a mão sobre uma toalha, e a névoa se deita. Lá embaixo, uma por uma, as lanternas pequenas param, viram e encontram a estrada.

      ## Conte as marcas
      - **Até duas.** ||Todas as carroças chegam. Lily sobe a torre correndo, ainda com as rédeas na mão, e abraça primeiro o cachorro.||
      - **Três ou quatro.** ||A última carroça perdeu uma roda na beirada. Ninguém se feriu, mas metade do sal caiu no precipício. A vila vai ter um inverno difícil, e vai falar bem de você do mesmo jeito.||
      - **Cinco ou mais.** ||A primeira carroça já estava pendurada quando a luz veio. Lily pulou a tempo. Ela manca, ri alto demais e hoje não quer falar disso.||

      ## Diana
      Se ela está viva, o que acontece com ela é uma escolha sua.
      - **Deixar que fique.** ||Eleanor precisa de dois joelhos bons aqui em cima. Diana pergunta se a cama ainda é a mesma.||
      - **Entregar à vila.** ||Ela desce sem corda e sem uma palavra. Peter, se estiver por perto, leva o lenço dela.||
      - **Deixar ir.** ||De manhã há uma moeda pequena no parapeito, e antes ela não estava ali.||

      Agora leia [[A descida]].
    `,
  },
  rewards: {
    chapter: DAWN,
    title: 'A descida',
    text: prose`
      > É manhã em Vau da Névoa. A sopa é a mesma, a janela é a mesma, e ninguém está olhando por ela.

      ## O que você leva
      - As **30 po** do pote de Agnes. Com cinco marcas ou mais, ela ainda quer pagar. Aceite metade, se ajudar.
      - O [[Amuleto da Vigia]], que agora é seu.
      - A [[Lanterna da Primeira Chama]] volta para a cripta. O guardião estava esperando por ela.
      - Quem passou por isso chega ao 2º nível: abra a ficha e escolha **Subir para o nível 2**.
      - Para jogar com este personagem em outras histórias, escolha **Guardar nos meus personagens** na ficha.
      - Thunder fica com Eleanor. Mas acompanha você até a ponte e fica sentado ali até você sumir na curva.

      ## Outra noite
      A história muda com as escolhas. ||Você descobriu o que estava escrito no livro? Ouviu a senha? O primeiro guardião baixou a espada? Se alguma resposta é não, ainda há o que achar lá em cima.||

      ## E depois
      Em Pedra-d’Água, a dois dias rio abaixo, um moinho gira sem vento nenhum. E em Três Carvalhos precisam de gente para algo maior. São duas outras histórias prontas, para três jogadores ou mais: este personagem pode ir junto.
    `,
  },
  truth: {
    chapter: MASTER,
    title: 'O que está acontecendo',
    text: prose`
      Se você está jogando sozinho(a), pare aqui: esta página conta tudo.

      ||A névoa da serra é mais velha que a estrada e gosta de fazer as pessoas se perderem. Há cem anos, os primeiros guardiões acenderam uma chama que ela não consegue engolir e juraram cuidar dela. Ainda cuidam: quando o farol se apaga, eles se levantam das tumbas.||

      ||**Diana** lidera um bando de três. Ela quer parar as carroças do sal no escuro, levar a carga e pagar o que deve. Apagou a lâmpada com um balde de água e trancou a guardiã. Não faz ideia de que, sem a luz, a estrada acaba no precipício.||

      ||Ela já esteve aqui. **Há vinte anos**, uma menina perdida na névoa seguiu a luz até a porta. Eleanor lhe deu sopa, uma cama e um lenço vermelho, e anotou tudo no [[Livro da Vigia]]. Diana se lembra da sopa e da luz, mas achava que era outra torre.||

      ## Quem é quem
      - ||**Eleanor**, a guardiã, setenta anos. Fala com o cachorro como se quem mandasse fosse ele.||
      - ||**Diana**, trinta anos. Educada, cansada, rápida com a espada. Nunca quis ferir ninguém.||
      - ||**Bernard e Peter**, o bando dela. Um joga dados mal, o outro dorme em serviço.||
      - ||**Thunder**, um [[Mastim|mastim]]. É mais corajoso do que esperto, e é muito esperto.||

      ## Como conduzir
      As páginas a partir de [[Na taverna]] também servem para você: leia os trechos em voz alta e deixe os jogadores escolherem. As saídas em negrito são só as mais prováveis.
    `,
  },
  fights: {
    chapter: MASTER,
    title: 'Lutas para um, dois ou três',
    text: prose`
      Se você está jogando sozinho(a), pare aqui: o que está no mapa já é o certo para você.

      ## Quem está no mapa
      ||As criaturas à vista bastam para **um** personagem. Em cada sala há mais duas, ocultas: revele **uma** delas com dois personagens e **as duas** com três. O estábulo é igual para todos.||

      - ||O salão: um [[Bandido|bandido]], e até mais dois.||
      - ||O porão: um [[Rato gigante|rato]], e até mais dois.||
      - ||A cripta: um [[Esqueleto|esqueleto]], e até mais dois. As palavras da parede param todos eles.||
      - ||A sala da lâmpada: [[Diana]], e até dois [[Bandido|bandidos]]. Se ela guarda a espada, eles também guardam.||

      ## Com um jogador só
      Use as regras de “Um herói só”, em [[Como jogar sozinho(a)]], e deixe o jogador comandar Thunder. Com dois ou três, deixe essas regras de fora. Thunder vai junto do mesmo jeito, mas só luta para proteger quem caiu.

      ## Os personagens
      Há quatro prontos. Cada jogador escolhe o seu ao entrar na mesa. Tire do mapa os tokens dos que sobrarem.

      ## As marcas da névoa
      Conte as marcas na frente de todos, com a mesma regra do descanso curto: dez minutos, uma marca. Com 0 pontos de vida, valem as regras de sempre. Se todos caírem, use [[Se você cair]].
    `,
  },
};

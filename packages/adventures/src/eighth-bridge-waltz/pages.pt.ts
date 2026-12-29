import type { PageText } from '../in-each-language.js';
import { prose } from '../prose.js';
import type { PageId } from './pages.en.js';

const BEFORE = 'Antes de jogar';
const FIRST = 'A primeira noite';
const SECOND = 'A segunda noite';
const THIRD = 'A terceira noite';
const FOURTH = 'A quarta noite';
const LAST = 'A última noite';
const MORNING = 'A manhã';
const MASTER = 'Para quem mestra';

export const PAGES: Readonly<Record<PageId, PageText>> = {
  start: {
    chapter: BEFORE,
    title: 'Por onde começar',
    text: prose`
      Esta é uma história longa para um a três personagens, do 1º ao 4º nível. São cinco noites, cada uma com o seu mapa, e cada noite dá mais ou menos uma sessão: pare no fim de qualquer uma e volte outro dia.

      ## Para jogar sozinho(a)
      Leia [[Como jogar sozinho(a)]], [[A conta]] e depois [[1. O salão da Gansa]]. Não precisa de mais ninguém: estas páginas fazem o papel do mestre. Abra cada uma só quando a história mandar.

      ## Para mestrar para uma a três pessoas
      Leia antes [[O que está acontecendo]], [[Quem é quem]] e [[Lutas para um, dois ou três]]. Elas contam a história toda, então não servem para quem vai jogar sozinho(a).
    `,
  },
  alone: {
    chapter: BEFORE,
    title: 'Como jogar sozinho(a)',
    text: prose`
      ## Preparar
      - Escolha quem você é quando o mapa abrir: um dos quatro personagens ou um seu de 1º nível. Dá para trocar depois em **Fichas**. Com Magnus é mais fácil; com Beatrice e Lionel é preciso pensar; com Vivian é preciso pensar depressa.
      - Deixe **Ver como jogador(a)** ligado, nas ferramentas da mesa: “Jogar sozinho(a)” já o ligou. A névoa esconde o que você ainda não descobriu.
      - Os trechos borrados entregam surpresas. Clique em um só depois de fazer aquela escolha ou passar por aquilo.

      ## Como funciona
      - Leve o seu token até um pino numerado e clique nele para ler o que há ali.
      - A página diz **Revele** quando você pode ver um lugar. Abra a **Névoa**, escolha “Revelar” e arraste sobre ele todo. Quando é alguém ou alguma coisa que aparece, clique no token e deixe-o visível.
      - Leia até aparecer uma escolha, decida, e só então continue.
      - Cada noite tem o seu mapa. A página que abre a noite tem o botão **Ver no mapa**, que leva você até lá. Eles também estão em **Mapas**.
      - Quando rolar os dados, aceite o resultado: a história também anda quando você falha.

      ## Na luta
      - Clique no token de um inimigo e no coração para abrir a ficha dele. Os ataques estão em “Ações”, no fim.
      - Os números destacados no texto rolam os dados: o primeiro é para acertar, o segundo é o dano.
      - Um ataque acerta se o total for igual ou maior que a CA do alvo. Tire o dano da vida dele na mesma ficha.

      ## Um herói só
      - Uma vez por luta, role de novo um d20 seu, à sua escolha, e use o melhor número.
      - Da primeira noite em diante, alguém pode ir com você. Como isso funciona está em [[Três pregos]].
      - Com 0 pontos de vida você não morre: leia [[Se você cair]].

      ## Quando a página não responde
      Faça uma pergunta de sim ou não e role 1d6. De 1 a 2, não. De 3 a 4, sim, mas custa alguma coisa. De 5 a 6, sim.
    `,
  },
  count: {
    chapter: BEFORE,
    title: 'A conta',
    text: prose`
      Alguém nesta cidade está contando pessoas, e você vai contar também. Deixe um número anotado onde possa ver. Ele começa em **quatro** e nunca passa de treze.

      ## Quando sobe
      - Sempre que uma página disser **some um**. Você logo vai descobrir por quê.
      - Quando você faz um descanso curto à noite. Aqui ele leva dez minutos em vez de uma hora, precisa de uma porta que feche e só dá para fazer **um por noite**.
      - Dois de uma vez, quando você cai em uma luta.

      ## Quando desce
      Sempre que uma página disser **tire um**. Não são muitas, e todas valem o trabalho.

      ## Entre as noites
      Os dias são tranquilos. No começo de cada noite nova, conte como se tivesse feito um descanso longo: pontos de vida, magias, tudo.

      ## Se chegar a treze
      ||A história não para, e o número ainda pode descer. Mas, se estiver em treze quando a última noite começar, quem está contando tem 15 pontos de vida a mais na última luta.||
    `,
  },
  fall: {
    chapter: BEFORE,
    title: 'Se você cair',
    text: prose`
      > Alguém muito cuidadoso e muito magro carrega você. Uma portinhola se abre. Cheira a poeira e a violetas. Então alguma coisa no seu salto começa a bater, um, dois, três, você abre os olhos e rola para fora, direto na sarjeta.

      Ninguém aqui quer a sua morte. Você vale alguma coisa de olhos abertos, e muito mais dançando. **Some dois** em [[A conta]].

      ## Onde você acorda
      - ||**Nas quatro primeiras noites.** Já passa da uma da manhã, e a noite acabou. Você está na rua, perto de onde caiu, com todas as suas coisas e uma dor de cabeça. Descanse e, na noite seguinte, recomece na página em que caiu, ainda na mesma hora. Quem você já tinha vencido continua vencido; quem sobrou está inteiro de novo. Mas, se você caiu em [[5. Perto da ponte]] ou em [[10. Botas no cais]], quem estava sendo levado já se foi: não repita a página, siga a partir do fim dela.||
      - ||**Na última noite.** Alguém pesca você do rio com um croque, não diz nada e vai embora remando. Você está de novo em [[25. Meia-noite, no barco]], com metade dos pontos de vida, arredondada para cima. Quem derrubou você está com os pontos de vida que tinham sobrado, e mais 10.||

      Se cair pela segunda vez na última noite, ||a hora acaba sem você. Leia [[A manhã]] e depois [[Quem voltou]] como se a conta estivesse em treze.||
    `,
  },
  midnight: {
    chapter: FIRST,
    title: '1. O salão da Gansa',
    text: prose`
      > A Gansa Dorminhoca é a última estalagem antes do rio, e hoje está cheia. Névoa nas janelas, fogo aceso, um ensopado que está na panela desde terça. Todo mundo no salão reclama dos pés. Só o acendedor de lampiões, na sua mesa, não reclama: anda a noite inteira, diz ele, e os pés nunca estiveram melhores.

      O acendedor é **Crispin**, que se sentou com você porque não havia outra cadeira. Acabou de perder uma aposta para você e paga com o que tem: **três pregos de bronze**, arrancados da própria bota com um garfo. Vem a calhar. O salto da sua bota esquerda está solto desde a última ladeira, e um dos pregos já está segurando. “Foram um presente”, diz ele. “Desde que tenho isso, vejo coisas à meia-noite que um homem da minha idade não devia ver.”

      > Meia-noite. Em algum lugar além da névoa, uma orquestra começa a tocar uma valsa. Crispin larga a colher, se levanta, faz uma reverência para o cabideiro e fecha os olhos.

      > E todo mundo dança. Os jogadores de cartas, dois a dois, ainda com as cartas na mão. Atrás do balcão, a dona da casa serve cerveja no compasso, um, dois, três, por cima da borda, por cima do balcão, até a jarra se esvaziar. Estão todos dormindo. Você também ouve a valsa, mas por baixo dela há outra coisa, seca e miúda, como um tear: um, dois, três. Vem do seu salto, e os seus pés ficam onde estão.

      Os três pregos são de [[Prego de Bronze|bronze]], e quem tem um no salto não dança. Anote. Um é seu. O que fazer com os outros está em [[Três pregos]], e ainda não há pressa.

      ## O que dá para fazer aqui
      - **Tentar acordar alguém.** ||Grito, água, beliscão: nada. Se você fica no caminho, eles valsam em volta. A dona da casa, **Philippa**, sorri dormindo. O jogador de cartas tem quatro ases.||
      - **Olhar o bornal de Crispin.** ||Está ao lado da cadeira dele: abra e pegue o que há dentro. Ele emprestaria. Também estaria acordado, se não tivesse perdido aquela aposta.||
      - **Olhar pela janela.** Sabedoria (Percepção) CD 12: ||através da névoa, dois lampiões amarelos atravessam o rio. Param no fim da praça. Nem casco, nem voz.||
      - **Pegar o dinheiro atrás do balcão.** ||**Revele** o pote. São 6 po, e ninguém jamais vai saber. Só você.||

      ## Para onde ir
      - Alguma coisa cai na cozinha: [[2. A cozinha]].
      - Pela porta da frente, para dentro da névoa: [[3. A praça]].
    `,
  },
  kitchen: {
    chapter: FIRST,
    title: '2. A cozinha',
    text: prose`
      **Revele** a cozinha e o quartinho ao lado.

      > O cozinheiro passa valsando de olhos fechados, de rosto colado com um queijo. Pela mesa e pela prateleira, alguma coisa está tendo a melhor noite da vida: um rato do tamanho de um cachorro. Em um canto, em cima de um saco de farinha, uma gansa branca de pescoço esticado defende a posição sozinha.

      É um [[Rato gigante|rato gigante]], e ele não quer ir embora. A gansa é [[Augusta]], que dá nome à casa, e bicho não liga para valsa.

      ## O rato
      - **Lutar.** Ele luta a sério, mas foge para a toca com 2 pontos de vida ou menos.
      - **Negociar.** Sabedoria (Lidar com Animais) CD 12, com um queijo inteiro na mão: ||ele aceita o queijo e o leva embora com dignidade.||
      - **Sair.** ||O cozinheiro perde o queijo, e Augusta perde o respeito por você. Ela não vai junto.||

      ## Depois
      - Dê a Augusta um pedaço de pão. ||De agora em diante ela está com você. Move-se logo depois de você e não serve para lutar, mas uma vez por luta pode grasnar: está na ficha dela. Se alguém a derrubar, ela fica de mal até a noite seguinte.||
      - Olhe a prateleira e a mesa. Inteligência (Investigação) CD 11: ||**Revele** uma latinha. É [[Lustra-Prata]], para os talheres bons. Leia o item.||

      Siga para [[3. A praça]].
    `,
  },
  square: {
    chapter: FIRST,
    title: '3. A praça',
    text: prose`
      **Revele** a praça toda, até a beira do rio. Deixe coberta a casa estreita, ao sul.

      > A névoa subiu do rio e se sentou na praça. Os lampiões estão acesos, e debaixo deles a rua inteira dança. Um padeiro com um saco de farinha. Um vendedor de flores com uma moça que está com a mão no bolso dele. Todos têm os olhos fechados e os sapatos furados, e ninguém esbarra em ninguém. Um gato anda por entre os pés deles, olha para você e não se impressiona.

      No fim da praça, junto ao rio, há uma carruagem preta de cortinas roxas. Não há cavalos na frente dela. ||No banco do cocheiro há um casaco, um chapéu e um par de luvas segurando um chicote. Não há ninguém dentro.||

      ## Escutar
      Sabedoria (Percepção) CD 10: ||passos secos, como dominós em uma mesa, e fora do compasso. Alguém de casaco roxo vai de par em par com um papel na mão, lendo os rostos.||

      ## Para onde ir
      - Três dos que dançam aqui podem ser úteis acordados: [[Três pregos]].
      - Crispin mora aqui, na casa estreita com lampiões na janela: [[4. A casa estreita]].
      - Até a carruagem: [[5. Perto da ponte]].
    `,
  },
  nails: {
    chapter: FIRST,
    title: 'Três pregos',
    text: prose`
      São três [[Prego de Bronze|pregos de bronze]]. Cada personagem usa um no salto. Os que sobram podem acordar alguém: enfie o prego no salto da pessoa quando ela passar dançando e deixe que termine o giro em que está.

      ## Quem dança na praça
      - **Sargento Pike**, da guarda da cidade, ao lado da fonte, em posição de sentido. Um [[Guarda|guarda]] de escudo e voz grossa. ||Uma vez por luta, se ele está ao seu lado quando um ataque acerta você, o golpe fica com ele.||
      - **Judith**, nos braços do vendedor de flores, com a mão no bolso dele. Luta como uma [[Bandido|bandida]]. ||Enquanto ela está com você, você tem vantagem nos testes de Destreza (Furtividade), e ela abre qualquer fechadura comum sem rolar. Também abre algumas que você não pediu.||
      - **Irmã Clemence**, no altarzinho, com uma vela como par. Uma [[Acólito|acólita]] de sessenta anos, curiosa com tudo. ||Ela lança [[Curar Ferimentos]] três vezes por noite. Fala o tempo inteiro.||

      ## Para quem joga sozinho(a)
      - Só **uma** pessoa vai com você de cada vez. Ela se move e luta logo depois de você, e quem decide é você.
      - Com 0 pontos de vida, ela está fora por esta noite: devolve o prego a você e some na primeira esquina, sã e salva. Na noite seguinte está inteira de novo.
      - Dá para trocar de companhia no começo de cada noite. Quem fica vigia a Gansa, ou devolve o prego.
      - O terceiro prego não é enfeite. Não se esqueça dele.

      ## Para dois ou três
      ||Com dois personagens sobra um prego, e quem o recebe ajuda em tudo, menos nas lutas. Com três não sobra nenhum, e a praça continua dançando.||
    `,
  },
  narrowHouse: {
    chapter: FIRST,
    title: '4. A casa estreita',
    text: prose`
      A porta não está trancada: ninguém rouba um acendedor de lampiões. **Revele** a casa estreita.

      > Um cômodo, uma cama e mais lampiões do que alguém precisa, enfileirados no chão por tamanho. Na mesa há um prato com migalhas e uma vela que queima há mais tempo do que devia. Ao lado da porta estão quatro pares de sapatos em fila, com a sola furada de tanto dançar. O quinto par está como novo.

      ## Olhar em volta
      - Dois frascos de óleo de lampião ao lado dos barris. Leve, se estiver com vontade de fogo.
      - Na mesa, debaixo do prato. Inteligência (Investigação) CD 10: ||**Revele** o [[Recibo do Bronze]] e **leia o item**. Alguém chamado Blackwood encomendou um cilindro novo para uma orquestra, com bronze do fundo do rio. E quem assina I. M. sabia para que serviam os pregos.||
      - Debaixo da cama. Sabedoria (Percepção) CD 13: ||**Revele** um frasquinho, uma [[Poção de Cura]], embrulhada em uma carta do médico da cidade que diz “para emergências, não para segundas-feiras”.||
      - A cama está feita, a porta fecha, e aqui dá para fazer um descanso curto. Você sabe quanto custa.

      ## A janela
      ||Daqui se vê a frente da Gansa. Se você já está aqui há algum tempo, há um casaco roxo na porta. Ele não está dançando, não tem rosto e tem uma lista.||

      Siga para [[5. Perto da ponte]].
    `,
  },
  carriage: {
    chapter: FIRST,
    title: '5. Perto da ponte',
    text: prose`
      > Ele sai da névoa com alguém no ombro, cuidadoso como um garçom com a bandeja. Os pés de quem ele carrega continuam dançando no ar. Luvas brancas, casaco roxo, uma peruca com laço. Entre a peruca e a gola há só uma caveira. Ele para, consulta um papel, consulta você e vira o papel para ver se você está no verso.

      **Revele** o lacaio e o casaco vazio no banco do cocheiro. É um [[Esqueleto|esqueleto]] bem-vestido, e quem ele carrega é **Crispin**: traga o token dele para cá. A porta da carruagem está aberta. No banco, o casaco vazio espera e não olha para trás.

      ## O que fazer
      - **Lutar.** ||Primeiro ele põe Crispin no chão, onde ele continua a valsar, e tira o pó dele. Depois luta até o fim. O casaco vazio não se mete: no fim da terceira rodada, estala o chicote e vai embora, com Crispin dentro se o lacaio ainda estiver de pé.||
      - **Mudar a lista.** Destreza (Prestidigitação) CD 13 ou Carisma (Enganação) CD 13: ||ele lê o que você manda, dobra o papel, faz uma reverência e leva Crispin de volta para o cabideiro. Tenta. É o cabideiro errado. Se falhar, ele balança a caveira, educado: escolha outra coisa.||
      - **Entrar na carruagem no lugar dele.** ||A porta não fecha com alguém acordado dentro. O lacaio pega você pelo cotovelo e ajuda a descer, com toda a educação. Dá para tentar outra coisa, mas agora o casaco vazio se lembra de você, e mudar a lista ficou mais difícil: CD 15.||
      - **Deixar que vão.** ||A carruagem vira para o rio, bem ao lado da última ponte, onde não há ponte nenhuma. E não cai.||

      ## Depois
      - Se Crispin foi na carruagem, ou se você caiu aqui, ||**some um** e oculte o token dele. Na cadeira dele, na Gansa, só há uma colher.||
      - Se Crispin ficou, ||continua dançando até a hora acabar, e vai acordar com a marca de um gancho de casaco na bochecha.||
      - No bolso do casaco roxo, se você conseguiu olhar: ||a lista. Os nomes desta noite, em tinta violeta, na letra mais caprichada que você já viu. No fim: “Precisa-se de 13. Presentes: 4.”||

      Leia [[Uma da manhã]].
    `,
  },
  oneOclock: {
    chapter: FIRST,
    title: 'Uma da manhã',
    text: prose`
      > A orquestra vai ficando mais lenta, e mais lenta, e para no meio de um compasso. Todos voltam para onde estavam antes, sem pressa, de olhos fechados. Depois abrem os olhos. O padeiro procura o saco. O vendedor de flores pergunta se alguém quer uma flor. No rio há sete pontes e um pouco de névoa.

      Ninguém sabe que passou uma hora. Só reparam que os pés doem.

      ## O que você sabe agora
      - À meia-noite toca uma orquestra, e por uma hora a cidade dança dormindo. Quem tem um dos pregos, não.
      - Alguém manda uma carruagem buscar pessoas, por uma lista. Ela atravessa o rio onde não há por onde atravessar.
      - Se você leu o recibo: ||a orquestra é uma máquina. Neste verão ela ganhou um cilindro novo, feito com bronze do rio, e os pregos são do mesmo bronze.||

      ## Antes de dormir
      - A carruagem tinha outras ruas para visitar esta noite. **Some um.**
      - Quem passou por isso chega ao 2º nível: abra a ficha e escolha **Subir para o nível 2**.
      - Aqui é um bom lugar para parar por hoje.

      Quando quiser continuar, siga para [[Café da manhã na Gansa]].
    `,
  },
  breakfast: {
    chapter: SECOND,
    title: 'Café da manhã na Gansa',
    text: prose`
      > Manhã. Philippa enxuga um lago de cerveja e não sabe explicar de onde veio. O cozinheiro perdeu um queijo e achou uma bolha no pé. Lá fora, a cidade inteira manca. A fila do sapateiro dobra a esquina, e as pessoas dizem umas às outras que já não se fazem sapatos como antigamente.

      ## O que a cidade acha
      - Duas pessoas foram embora desde o verão, sem se despedir. De cada uma chegou a mesma carta: “Viagem repentina. Não se preocupem.”
      - ||Se Crispin foi levado, a carta dele já chegou: foi visitar a irmã. Crispin não tem irmã.||
      - ||Se Crispin está aqui, ele escuta você sem rir. Os pregos foram presente do sapateiro do teatro, que também saiu de viagem logo depois. Crispin achava que era ele quem estava ficando louco.||

      ## Perguntar por aí
      Você tem um dia. Escolha **uma** destas e role.
      - **As cartas.** Inteligência (Investigação) CD 12: ||todas na mesma tinta violeta, em um papel que a cidade compra para as próprias repartições.||
      - **O rio.** Carisma (Persuasão) CD 12, entre os barqueiros: ||antigamente eram oito pontes. Os avós deles não gostavam de falar nisso. No desenho da cidade que há na prefeitura, alguém raspou uma.||
      - **Quem não manca.** Sabedoria (Intuição) CD 12: ||são poucos, e dormem todos no mesmo lugar: debaixo da sétima ponte, onde o rio faz tanto barulho que não se ouve música nenhuma. Eles têm uma rainha, dá para conversar com ela, e o olheiro dela só quer ouvir uma novidade.||

      ||Se o teste falhar, você não descobre nada, metade do dia se foi, e mais alguém também: **some um**.||

      ## Para onde ir esta noite
      Seja qual for a pergunta, até o fim da tarde você ouve mais uma coisa: quem dorme debaixo da sétima ponte é o único que não está mancando. Vá para lá antes da meia-noite. Decida quem vai com você, como diz em [[Três pregos]], e abra [[6. A escada do cais]].
    `,
  },
  stair: {
    chapter: SECOND,
    title: '6. A escada do cais',
    text: prose`
      Clique em **Ver no mapa**, embaixo do título, para ir ao mapa novo. O seu token está ao pé da escada.

      > Meia-noite. Aqui embaixo, você só sabe porque as sombras em cima da ponte começam a girar, duas a duas. O rio ruge entre os pilares como uma multidão. E debaixo da ponte, à luz de cem lanternas roubadas, há uma feira bem acordada.

      No fim da escada, um rapaz de uns quinze anos, com três chapéus na cabeça, estica o braço. É o olheiro.

      > “De graça ninguém entra. Me conta uma coisa que eu não sei.”

      ## Entrar
      - **Contar da valsa.** ||Disso ele sabe. Revira os olhos. Mas gosta do prego e deixa você entrar pela sinceridade.||
      - **Contar algo sobre você** que ninguém aqui sabe. Diga em voz alta, ou escreva. ||Funciona, seja o que for. Ele balança a cabeça por um bom tempo e diz que já desconfiava.||
      - **Dar 1 po a ele.** ||Ele pega e continua querendo saber alguma coisa. Depois devolve a moeda: só queria ver se você daria.||
      - **Passar sem ele ver.** Destreza (Furtividade) CD 12: ||você entra atrás de um homem com um guarda-roupa nas costas. Se falhar, ele ri e deixa você entrar pela graça.||

      **Revele** o cais, daqui até a beira da sombra da ponte, do outro lado. Deixe coberta a ruína de paredes grossas. Siga para [[7. As barracas]].
    `,
  },
  stalls: {
    chapter: SECOND,
    title: '7. As barracas',
    text: prose`
      > Por uma hora, toda noite, a cidade não tem dono, e esta gente tem regras para isso. Estão escritas a giz na parede: NADA DE CRIANÇA. NADA DE DOENTE. NADA QUE CHORE. DEVOLVA O GATO.

      ## Os guarda-chuvas
      Uma mulher vende guarda-chuvas, chapéus e sapatos sem par. Acha tudo de manhã no cais, bem debaixo do lugar onde não há ponte.
      - Inteligência (Investigação) CD 11: ||um dos guarda-chuvas tem um nome no cabo, “E. Marlowe”, e não é velho. Se você leu o recibo na casa de Crispin, as letras I. M. podem ser da mesma família. Ela dá o guarda-chuva a você: ninguém quer um que tenha nome.||

      ## As chaves
      Um homem vende chaves sem fechadura. “Todas abrem alguma coisa”, diz ele. “Só não sei o quê.”
      - Uma chave pequena com fita roxa, 3 po. ||Compre e anote. Em algum lugar mais adiante há um baú que quer essa chave.||

      ## Os segredos
      Um velho com uma balança vende segredos por peso. Só aceita segredos. Cada um que você contar compra um dele, até dois. Escolha sem olhar:
      - O primeiro. ||“O secretário da cidade, Blackwood, comprou mais tinta violeta neste verão do que nos dez anos anteriores. Escreve cartas por gente que não está lá para escrever.”||
      - O segundo. ||“O que atravessa o rio de noite não consegue atravessar o rio sozinho. Por isso manda a carruagem. Roda não conta.”||
      - O terceiro. ||“No teatro fechado, uma mulher dá corda em alguma coisa toda noite, e chora. O marido fez uma viagem repentina.”||

      ## Quem manda aqui
      No meio de tudo, em cima de uma montanha de trapos, há uma cadeira, e na cadeira há uma mulher: [[8. A cadeira de trapos]].
    `,
  },
  queen: {
    chapter: SECOND,
    title: '8. A cadeira de trapos',
    text: prose`
      > Ela é tão larga quanto a cadeira e veste tudo o que tem, uma coisa por cima da outra, com uma argola de cortina como coroa. Está cerzindo uma meia. Termina a carreira antes de olhar para você.

      > “De olhos abertos”, diz Mabel, a Rainha dos Trapos. “Nesta cidade isso é falta de educação. Quem ensinou?”

      ## O que ela quer saber
      Mostre um prego a ela, ou conte da carruagem. ||Ela para de cerzir. Dois dos seus subiram à rua no mês passado e não voltaram. Por eles não veio carta nenhuma. Ninguém escreve carta para gente como a dela.||

      ## O que ela oferece
      ||A avó de Mabel estava lá quando a oitava ponte caiu e só contou a história para ela, porque ninguém mais acreditava. Sempre dizia que a prova estava no cofre do cobrador, e que o cofre estava no pé da ponte, ali adiante, atrás daquela parede. Ninguém quis entrar. De noite, alguém lá dentro **conta**.||

      ||“Me traga o cofre. Eu abro com você, digo quem procurar e empresto um barco no dia em que precisar. E eu não empresto barco.”||

      ## Outro jeito
      - Carisma (Persuasão) CD 15: ||ela gosta de você, e em [[Sopa para todos]] você recebe tudo como se tivesse trazido o cofre. Mas sem o cofre você não lê o que há dentro dele, e seria uma pena.||
      - Se deixar a ruína em paz, leia [[10. Botas no cais]] na saída.

      A ruína fica na outra ponta do cais: [[9. O pilar velho]].
    `,
  },
  oldPier: {
    chapter: SECOND,
    title: '9. O pilar velho',
    text: prose`
      **Revele** a ruína de paredes grossas.

      > É o pé de uma ponte que não vai a lugar nenhum. Dentro, água preta, pedras caídas e uma placa pintada: UM COBRE. Ao lado dela está um homem que se afogou há muito tempo, no que sobrou de um uniforme. Os lábios se mexem. “Quatro mil e onze”, diz ele. “Quatro mil e doze.” Não há nada na mão dele.

      É um [[Zumbi|zumbi]], e ainda está trabalhando.

      ## O cobrador
      - **Pagar.** ||Ponha um cobre na mão dele. Ele olha a moeda por muito tempo. Diz “quatro mil e treze” com uma voz bem diferente, dá passagem e segura a placa para você não bater a cabeça. Cada pessoa tem que pagar o seu.||
      - **Passar sem pagar.** Destreza (Furtividade) CD 13: ||você chega ao cofre e sai de novo pelas costas dele. Se falhar, ele põe a mão no seu ombro, e não é por amizade.||
      - **Lutar.** ||Ele luta devagar e sem raiva, e não passa do buraco na parede.||

      ## A água
      Alguma coisa brilha na beira da poça, entre os ossos. ||**Revele** uma lata de [[Lustra-Prata]]. Para pegar, Destreza (Prestidigitação) CD 12, ou 1d4 de dano de frio e ela é sua do mesmo jeito.||

      ## O cofre
      - É uma caixa de ferro. Abra aqui mesmo: ferramentas de ladrão CD 12, Força CD 14 com algo que sirva de alavanca, ou Judith e um grampo.
      - Ou leve até Mabel, que tem chave para tudo. É pesado, mas não é longe.
      - ||Dentro há 40 po em moedas que ninguém vê há cem anos, uma [[Poção de Cura]], a [[Carta da Oitava Ponte]] e, em um envelope escrito “achados e perdidos”, um [[Pedaço da Última Página]]. **Leia os dois itens.** Cada linha da carta ainda vale, e uma delas pode salvar a sua vida.||

      Na volta, leia [[10. Botas no cais]].
    `,
  },
  whip: {
    chapter: SECOND,
    title: '10. Botas no cais',
    text: prose`
      > A feira ficou quieta. As lanternas vão se apagando, uma por uma, da escada até aqui. O rapaz dos três chapéus subiu à rua para ver se o caminho estava livre, ouviu três compassos e começou a valsar no último degrau. Agora alguém o leva debaixo do braço, e os pés dele não param.

      **Revele** [[O Cocheiro]] no cais, entre você e a feira. ||É o casaco vazio. A carruagem não passa pela escada, então ele veio a pé, em botas sem ninguém dentro, e o rio está bem ao lado.||

      ## O que fazer
      - **Lutar.** ||Ele põe o rapaz no chão e usa o chicote. Cada acerto puxa você para mais perto. Com 0 pontos de vida, é um monte de roupa, até a próxima meia-noite.||
      - **Pegar o chapéu.** ||Está na ficha, em “Cadê o Meu Chapéu”. Ele tateia com as duas luvas, e isso é difícil com um chicote na mão.||
      - **Usar o rio.** Junto da beirada, Força (Atletismo) CD 13 para empurrar: ||o casaco se enche de água como uma vela e desce a correnteza, acenando. Você venceu.||
      - **Dar outra pessoa a ele.** ||Ele aceita um tapete enrolado com o terceiro chapéu do olheiro em cima, se você passar em um teste de Carisma (Enganação) CD 14. É só um casaco.||

      ||Se você for embora, ou se ele derrubar você, o rapaz vai na carruagem: **some um**, além do resto.||

      Depois leia [[Sopa para todos]].
    `,
  },
  soup: {
    chapter: SECOND,
    title: 'Sopa para todos',
    text: prose`
      > Uma da manhã. Em cima, a cidade se senta e esfrega os pés. Embaixo, alguém acende as lanternas de novo e distribui sopa em xícaras que vieram cada uma de uma casa. O rapaz, se estiver ali, agora usa dois chapéus, e o terceiro é seu, se não foi embora em um tapete.

      ## O que Mabel conta
      - ||Havia uma oitava ponte, e no meio dela uma casa. Lá morava um nobre que dava os melhores bailes da cidade. As pessoas entravam para uma noite e saíam velhas, sem saber dizer o que tinha sido tão bom. Ele não bebia sangue, dizia a avó dela. Bebia **noites**.||
      - ||O último baile durou três dias, porque ninguém conseguia parar de dançar. No terceiro, ao meio-dia, com o sol do lado deles, a cidade inteira foi lá com martelos e derrubou a ponte com ele em cima.||
      - ||“Tinha uma valsa”, diz ela. “Minha avó cantarolou para mim uma vez. Parou no meio e não quis continuar. Disse que não tem fim, e que o problema dela é esse. E neste verão o teatro está de música nova.”||

      ## O que ela dá
      - A [[Capa de Retalhos]], se você trouxe o cofre. **Revele** a capa ao lado da cadeira.
      - O barco, quando precisar, se você trouxe o cofre. Ela anota isso na manga.
      - Um nome, com cofre ou sem cofre: ||**Isolde Marlowe**, que constrói as máquinas da Lua Pintada, o velho teatro. Ela fez a coisa que toca, e o marido fez os pregos.||

      ## Antes de dormir
      - A carruagem, ou quem a conduz, tinha outras ruas. **Some um.**
      - Quem passou por isso chega ao 3º nível: abra a ficha e escolha **Subir para o nível 3**. É o nível em que muitas classes escolhem um caminho.
      - Aqui é um bom lugar para parar por hoje.

      Quando quiser continuar, siga para [[Um escritório muito arrumado]].
    `,
  },
  office: {
    chapter: THIRD,
    title: 'Um escritório muito arrumado',
    text: prose`
      De dia o teatro está fechado, e ninguém atende a porta. Mas há outra pessoa que vale a visita, e ela atende o público das duas às quatro. Se preferir não ir, pule para [[11. A porta dos artistas]].

      > O escritório do secretário da cidade tem cem gavetas, e cada uma tem uma etiqueta. O senhor Blackwood é um homem magro, de cinza, com mãos muito limpas e a ponta de um dedo violeta. Oferece uma cadeira, chá e um formulário.

      > “Dor nos pés? Metade da cidade tem. Eu diria que é o calçamento.” Endireita uma pena que já estava reta. “Mas conte, conte. Eu coleciono detalhes.”

      ## O que você faz
      - **Contar tudo.** ||Ele anota cada palavra e agradece duas vezes. **Some um**, e esta noite ele não virá sozinho: em [[16. Passos na plateia]], revele também um lacaio.||
      - **Não contar nada e olhar para ele.** Sabedoria (Intuição) CD 13: ||nada do que você diz o surpreende. É um homem à espera de um dia que já está marcado no calendário. E aquela tinta é a tinta da lista.||
      - **Olhar o calendário enquanto ele faz o chá.** Destreza (Prestidigitação) CD 13: ||há numerozinhos em cada dia: 4, 5, 7. Daqui a cinco dias há um 13, com um círculo em volta e, ao lado, em letra miúda: “aposentadoria”.||
      - **Aceitar as 25 po** que ele oferece para você “descansar em um lugar de ares melhores”. ||Ele olha pela janela para ver se você vai embora. Se não for, nem fica bravo. Faz uma anotação.||

      Esta noite, no teatro: [[11. A porta dos artistas]].
    `,
  },
  stageDoor: {
    chapter: THIRD,
    title: '11. A porta dos artistas',
    text: prose`
      Clique em **Ver no mapa**, embaixo do título, para ir ao mapa novo.

      > Dez para a meia-noite, em um beco que cheira a cola. A Lua Pintada é o teatro mais antigo de Setepontes, e desde junho está fechada “para reformas”. Ninguém viu reforma nenhuma. Atrás da parede, alguém dá corda em alguma coisa, dente por dente.

      Na parede há dois cartazes, e um deles ainda dá para ler. Anote, ou guarde de cabeça.

      > HOJE! O PRÍNCIPE QUE DORMIU O TEMPO TODO. Comédia em quatro atos. Primeiro ato: Perdido na floresta. Segundo ato: A lua tem pena. Terceiro ato: Tempestade no mar. Quarto ato: Bom dia. COM A ÚNICA ORQUESTRA DO MUNDO QUE NÃO BEBE!

      ## Entrar
      - **Bater e dizer o que está no recibo.** ||“Bronze para três pregos.” A corda para. Um ferrolho corre, e quando você olha para dentro não há ninguém. Ela já voltou correndo para onde estava.||
      - **Abrir a fechadura.** Ferramentas de ladrão CD 13, ou Judith: ||acaba dando certo. Se falhar, também dá, mas agora já é meia-noite e alguém lá dentro sabe que você vem.||
      - **Entrar pela janela.** Força (Atletismo) ou Destreza (Acrobacia) CD 13: ||você entra, por cima de um mar pintado, e o guarda-roupa é logo ao lado. Se falhar, 1d6 de dano de concussão: a primeira janela era pintada na parede. A segunda era de verdade.||

      Então chega a meia-noite, e a orquestra começa, tão perto que o chão acompanha. Siga para [[12. O guarda-roupa]].
    `,
  },
  wardrobe: {
    chapter: THIRD,
    title: '12. O guarda-roupa',
    text: prose`
      **Revele** a sala atrás da porta dos artistas.

      > Reis, mendigos e as duas metades de um cavalo, tudo em cabides. Em uma das araras há casacos roxos, com luvas brancas nos bolsos, e uma placa: LACAIOS, 12. Você conta quatro. Os outros oito cabides estão vazios.

      ## O canto do sapateiro
      Na mesa há um sapato que alguém deixou pela metade, um par de óculos e uma caixinha com limalha de bronze. ||É aqui que trabalha Edgar Marlowe, que faz os sapatos de todos os príncipes da casa. Com o bronze que sobrou ele fez três pregos, experimentou um e viu o teatro inteiro dançar. Deu os três a um amigo que trabalha à noite. Por isso não tinha nenhum quando vieram buscá-lo.||

      ## Olhar em volta
      - Na mesa. Sabedoria (Percepção) CD 11: ||**Revele** um frasquinho, uma [[Poção de Cura]], ao lado da cola. Os dois frascos são iguais. Cheire antes de beber.||
      - Vista uma fantasia. ||Escolha quem você quer ser esta noite. Você tem vantagem no primeiro teste que fizer neste teatro para enganar ou se esconder.||
      - A porta fecha bem, e aqui dá para fazer um descanso curto. Você sabe quanto custa.

      A porta do norte leva adiante: [[13. Quatro cordas]].
    `,
  },
  ropes: {
    chapter: THIRD,
    title: '13. Quatro cordas',
    text: prose`
      **Revele** a sala cheia de cenários.

      > Meio navio. Uma cabeça de dragão à espera do corpo. Rodas, roldanas e uma mesa com parafusinhos, separados por tamanho. Atrás de uma porta de ferro a orquestra toca, tão alto que os parafusos pulam na mesa: um, dois, três.

      A porta de ferro não tem fechadura nem maçaneta. Ao lado dela, quatro cordas saem da parede, cada uma com um puxador pintado: um **sol**, uma **onda**, uma **árvore** e uma **lua**. Em cima, a giz: **“Abre do jeito que a peça abre. — I. M.”**

      ## A porta
      Pense, escolha uma ordem, e só então continue a ler.
      - A certa: ||árvore, lua, onda, sol, como no cartaz. A floresta, a lua, a tempestade, a manhã. A porta sobe, e em cima dela nasce um sol de papelão, sorrindo.||
      - Qualquer outra: ||o teatro faz o que você mandou. Trovão, neve de papel e, no fim, um saco de areia: salvaguarda de Destreza CD 12, ou 1d6 de dano de concussão. Tente de novo, ou vá lá fora olhar o cartaz.||
      - À força. Força CD 14: ||ela sobe com o barulho de um piano caindo. Quem vier mais tarde esta noite virá de sobreaviso: em [[16. Passos na plateia]], some 2 a todas as CDs.||

      ## Olhar em volta
      Na mesa. Inteligência (Investigação) CD 12: ||**Revele** uma lata de [[Lustra-Prata]] e, debaixo dela, a planta de um cilindro com quatro mil pinos. Depois da última linha alguém escreveu, com outra letra, em tinta violeta: “Sem final. Recomeçar.”||

      Atrás da porta: [[14. O palco]].
    `,
  },
  stage: {
    chapter: THIRD,
    title: '14. O palco',
    text: prose`
      **Revele** o palco e o fosso da orquestra. Deixe cobertas as fileiras de poltronas.

      > Luz, de cem lampiõezinhos. De um lado uma floresta, do outro o salão de um castelo, e tudo girando devagar. Debaixo de uma lua de madeira, uma mulher roda uma manivela. Tem cera nos ouvidos, está chorando e não erra um compasso. No fosso está a orquestra: músicos de latão, que tocam sem levantar os olhos e sem respirar.

      > “Se eu parar, ele fica com o Edgar”, diz ela, alto demais, quando vê você. “Se eu quebrar isto, ele fica com o Edgar para sempre. Então largue isso, por favor.”

      É **Isolde Marlowe**, que constrói tudo o que se mexe neste teatro. Há um martelo ao lado dela. Ela não vai usar.

      ## Conversar com ela
      Mostre um prego, o guarda-chuva com o nome do marido, ou simplesmente assuma a manivela por um tempo. Não precisa de teste: ||há três meses ninguém pergunta nada a ela.||
      - ||Blackwood trouxe a partitura velha e o bronze. Ela fez o cilindro que a orquestra segue. No primeiro ensaio, todos na casa se levantaram e dançaram dormindo, menos ela, que estava com cera nos ouvidos por causa das marteladas. Quis quebrar tudo. Aí chegou uma carta de Edgar, sobre uma viagem repentina, com o nome de Edgar escrito errado.||
      - ||Enquanto a orquestra toca, a oitava ponte está lá de novo, e na casa que há nela alguém toca a mesma valsa. Edgar está lá dentro, dançando. Se a orquestra quebrar, a ponte nunca mais volta, com todos os que estão nela. Então primeiro as pessoas precisam sair.||
      - ||E a valsa não acaba. A corda se esgota, e na noite seguinte tudo recomeça. Faltava a última página da partitura.||

      ## O que ela pode fazer
      ||“Valsa sem fim não é valsa, é roda”, diz ela, e então para, porque nunca tinha dito isso em voz alta. “Me ache a **última página** e eu ponho os pinos, um por um, à mão. Aí acaba. Acaba mesmo. E, quando a música acaba, as pessoas vão para casa.” Se você tem o papel do cofre do cobrador, mostre a ela. Ela lê com um dedo só e precisa se sentar.||

      ||Só que há alguém no caminho, na frente do palco, que não deixa ninguém chegar perto do cilindro: [[15. O Maestro]].||
    `,
  },
  conductor: {
    chapter: THIRD,
    title: '15. O Maestro',
    text: prose`
      > Ele está de costas para você, em um pequeno estrado vermelho, com um fraque de laca preta. Quando você se aproxima, bate duas vezes com a batuta e se vira. Onde devia haver um rosto há uma placa polida, com um bigode pintado.

      É uma [[Armadura animada|armadura animada]], e desde o verão recebe ordens de outra pessoa. Ele não sai do palco: ninguém nunca contou a ele que existe outra coisa.

      ## O palco obedece a ele
      No começo de cada rodada, role 1d4 e deixe acontecer.
      - **1, a floresta.** ||O chão gira. Quem está na parte redonda vai parar do outro lado dela, atrás de uma árvore, com +2 na CA até a rodada seguinte.||
      - **2, a tempestade.** ||Ondas pintadas rolam pelo palco. Salvaguarda de Destreza CD 12, ou você vai ao chão (condição: caído).||
      - **3, os alçapões.** ||Todos se abrem. Se você está ao lado de um: salvaguarda de Destreza CD 12, ou 1d6 de dano de concussão e metade do seu próximo movimento para sair do buraco.||
      - **4, a lua.** ||Ela desce pela corda, bem atrás dele. Quem usar uma ação para empurrá-la, Força (Atletismo) CD 12, acerta o Maestro com ela: 2d6 de dano de concussão, e ele vai ao chão (condição: caído).||

      ## O que fazer
      - **Lutar.** ||Ele luta até se desmontar. É uma pena, e Isolde vai precisar de um dia inteiro para montar tudo de novo.||
      - **Tirar a batuta.** Bem ao lado dele, uma ação e Destreza (Prestidigitação) CD 14: ||sem ela, os ataques dele têm desvantagem, e o palco não obedece mais.||
      - **Aplaudir.** De qualquer lugar, uma ação e Carisma (Atuação) CD 13: ||é mais forte que ele. Ele se curva e perde o próximo turno. No segundo sucesso continua curvado, muito comovido, e dá para ver a chave entre os ombros. Gire ao contrário, e ele dorme.||

      ## Debaixo do estrado
      ||Com ele fora do caminho dá para ver: um dos pés é curto demais, e alguém muito arrumado pôs um papel dobrado embaixo. **Revele** o papel: é um [[Pedaço da Última Página]]. Estava solto na partitura velha, não era de lugar nenhum, e o estrado balançava.||

      Anote se o Maestro está **em pedaços**, só **dormindo** ou ainda **de pé**. Depois leia [[16. Passos na plateia]].
    `,
  },
  steps: {
    chapter: THIRD,
    title: '16. Passos na plateia',
    text: prose`
      > No fundo da sala uma porta se abre. Alguém desce pelo corredor, limpa uma poltrona com o lenço e se senta para escutar. Tem uma pasta de couro nos joelhos e um pouco de cera violeta em cada ouvido.

      **Revele** as fileiras de poltronas e, no meio delas, o [[Secretário Blackwood]]. ||Ele vem toda semana, ver se a orquestra está bem lubrificada e trazer para Isolde uma carta de Edgar. É ele mesmo quem escreve.||

      ## O que fazer
      - **Se esconder e escutar.** Destreza (Furtividade) CD 12: ||ele deixa a carta, fala sozinho, bem mais alto do que imagina (“nove, dez, e depois a Gansa, a Gansa anda cheia”), e vai embora. Esquece a pasta. Se falhar, ele vê você: converse ou lute.||
      - **Conversar.** Carisma (Enganação) CD 14, como alguém da lista de convidados que errou o caminho: ||ele lê nos seus lábios e acredita, porque escreveu tantos convites que já não conhece todos. Dá um em branco a você e pede pontualidade. Se falhar, suspira e puxa uma espada fina.||
      - **Lutar.** ||Ele é bom nisso, e não gosta. Com 9 pontos de vida ou menos, propõe um acordo: conta o que você quiser e deixa a cidade ainda esta noite. Se você aceitar, ele cumpre metade da palavra: conta tudo, mas não vai embora. Ele **escapou**.||

      ## Depois
      - O que ele deixa, da pasta ou da mão. ||**Revele** um [[Convite em Branco]] no chão. Havia mais, mas já estão no correio. Leia o item: **só cabe um nome**. Ele vale para você e para quem for com você.||
      - Se ele contou alguma coisa: ||o dono da casa se chama Lorde Ravenshaw. Quando houver treze dançando no salão dele, os pés marcam o compasso sozinhos, e a música nunca mais precisa parar. Em uma noite sem fim, ninguém envelhece. Blackwood tem sessenta e um anos. E um joelho ruim. Bastou isso.||
      - Anote se Blackwood escapou ou está **fora da história**: ||amarrado em um dos próprios armários, em um navio, ou pior.||

      Depois leia [[Uma pequena mudança de planos]].
    `,
  },
  plans: {
    chapter: THIRD,
    title: 'Uma pequena mudança de planos',
    text: prose`
      > Uma da manhã. Os músicos baixam os instrumentos, todos juntos, e lá fora uma cidade inteira suspira e volta para casa mancando. Isolde tira a cera dos ouvidos e põe a chaleira no fogo, porque é isso que se faz.

      ## O que é preciso fazer
      - ||**Amanhã, a festa.** Você entra pela porta da frente, com o convite. Acha Edgar e os outros, vê quem consegue andar e procura o que ainda falta da última página. “Ela foi arrancada”, diz Isolde. “Quem arranca uma página dessas não joga fora.”||
      - ||**Na noite seguinte, o fim.** Isolde põe os pinos, e a gente de Mabel carrega a orquestra para uma barcaça. Ele precisa ouvir. Quando você chegar até ele, o final já vai estar a caminho.||

      ## O que Isolde dá
      - O [[Diapasão de Isolde|diapasão]] dela: **revele** ao lado da manivela. ||Está afinado na única nota a que a valsa nunca chega.||
      - Um conselho: ||“Em uma casa dessas, olhe primeiro os espelhos e veja quem está faltando.”||
      - A chave da porta dos artistas. O teatro é seu, se precisar de um lugar para descansar.

      ## Se o Maestro ainda está de pé
      ||Ele não deixa Isolde chegar perto do cilindro, e não há final enquanto ninguém resolver isso. Dá para voltar a [[15. O Maestro]] agora, ou amanhã, antes da festa.||

      ## Antes de dormir
      - A carruagem saiu esta noite também. **Some um.**
      - Aqui é um bom lugar para parar por hoje. O seu nível continua o mesmo: amanhã não é noite de espadas.

      Quando quiser continuar, siga para [[O que vestir]].
    `,
  },
  clothes: {
    chapter: FOURTH,
    title: 'O que vestir',
    text: prose`
      > Philippa tem uma arca de coisas que os hóspedes esqueceram. Mabel tem três, de gente que não sabia que estava esquecendo. Ao pôr do sol, todo mundo na Gansa tem uma opinião sobre a sua gola.

      ## O convite
      Uma linha, um nome. Escreva agora: faz diferença.
      - **O seu.** ||É educado, e é honesto. Ele vai saber: em [[A última dança]], o teste para dançar bem tem desvantagem.||
      - **Um inventado.** ||A melhor ideia. O primeiro olhar desta noite não conta: estão procurando alguém que não existe.||
      - **O de ninguém.** ||Deixe em branco e guarde: um cartão desses pode servir para outra coisa. Há outro jeito de atravessar, para quem leu a [[Carta da Oitava Ponte]].||

      ## Quem vai com você
      Quem tiver um prego, em traje de gala. O Sargento Pike parece um armário com laço. Judith fica melhor que você. Irmã Clemence vai de Irmã Clemence, e ninguém vai notar.

      ## A regra da casa: os olhares
      Esta noite você está entre gente que não pode reparar em você. Guarde um segundo número, os **olhares**. Ele começa em zero. Quando uma página mandar, some um. Quando chegar a **três**, pare o que estiver fazendo: ||alguém toca no seu ombro. Leia [[A última dança]].||

      ## Cinco para a meia-noite
      Vá até o fim do cais, onde o rio é mais largo. Abra [[17. A que faltava]].
    `,
  },
  bridge: {
    chapter: FOURTH,
    title: '17. A que faltava',
    text: prose`
      Clique em **Ver no mapa**, embaixo do título, para ir ao mapa novo.

      > Meia-noite. Atrás de você, bem pequena, a orquestra começa. A névoa se deita na água e se levanta de novo, e há pedra dentro dela: um pilar, um arco, uma mureta com lampiões que se acendem sozinhos, um por um, para longe de você. No meio do rio, com todas as janelas claras, há uma casa. Lá dentro, alguém toca a mesma valsa.

      Diante da casa está a carruagem preta, e diante da carruagem o casaco vazio, com uma luva estendida. ||Se você o empurrou no rio, ainda há um pouco de alga nele, e a luva chega um pouco mais perto do seu rosto.||

      ## Atravessar
      - **Dar o convite.** ||Ele lê o nome com um dedo, faz uma reverência e deixa você passar.||
      - **Pagar o pedágio.** ||Um cobre por pessoa, como diz a [[Carta da Oitava Ponte|carta]]. O casaco treme de cima a baixo. Faz cem anos que espera alguém fazer isso. A reverência é muito mais funda que a do convite, e esta noite ele não levanta a mão contra você.||
      - **Ir por fora da mureta.** Força (Atletismo) ou Destreza (Acrobacia) CD 14: ||você chega à janela da cozinha. Vá para [[22. A ceia]]. Se falhar, chega do mesmo jeito, com a roupa encharcada, 1d6 de dano de frio e **um olhar**.||

      A porta grande se abre antes de você tocar nela: [[18. O vestíbulo]].
    `,
  },
  hall: {
    chapter: FOURTH,
    title: '18. O vestíbulo',
    text: prose`
      **Revele** o vestíbulo e a chapelaria, ao sul dele.

      > Quadrados pretos e brancos, tapete vermelho, velas que não pingam. Um lacaio se curva com um estalinho. Ao lado dele há uma placa, em tinta violeta: ESPADAS DANÇAM MAL. Atrás do balcão da chapelaria, outro lacaio estende uma ficha numerada e aponta para o que você leva no cinto.

      ## As suas armas
      - **Deixar.** ||Você recebe a ficha 13 e dá ao lacaio alguma coisa para fazer. Dá para buscar quando quiser, mas leva um minuto.||
      - **Ficar com elas.** Destreza (Prestidigitação) ou Carisma (Enganação) CD 12: ||é uma bengala, naturalmente. Se falhar, você fica com elas mesmo assim, mas **um olhar**.||

      ## Os casacos
      Na parede da chapelaria estão pendurados os casacos de todos os que estão aqui. ||Conte os novos, e você tem o número que vem anotando. Os outros saíram de moda há cem anos, e nos bolsos deles só há pó.|| Um deles é de um acendedor de lampiões, se Crispin foi levado. ||Nele há um sanduíche, ainda fresco. Deste lado da porta o tempo não passa.||

      ## Para onde ir
      - Em frente, até a música: [[19. O salão de baile]].
      - Pela porta do norte, atrás da qual está tudo muito quieto: [[21. A galeria]].
      - Os outros cômodos ficam do outro lado do salão de baile.
    `,
  },
  ballroom: {
    chapter: FOURTH,
    title: '19. O salão de baile',
    text: prose`
      **Revele** o salão de baile.

      > Eles dançam muito bem, e todos têm os olhos fechados. O ajudante do padeiro, de avental; um juiz, de camisolão; uma mulher de um sapato só. Nos espelhos altos dá para ver cada um deles girando. No meio, um homem de preto gira sozinho, sem ninguém nos braços, com a cabeça inclinada. Nos espelhos, naquele lugar, não há nada.

      É [[Lorde Ravenshaw]]. ||Ele acena com a cabeça, como se faz com um convidado que ainda não se conhece, e continua a dançar. Nunca interrompe uma valsa.||

      ## Acordar alguém
      Esta noite dá para tirar daqui **três** pessoas, no máximo. Mais do que isso, alguém nota.
      - **Com um prego.** ||Se você tem um sobrando, enfie no salto de alguém. A pessoa acorda, você põe o dedo nos lábios, e ela sai como quem precisa de ar. **Tire um.** O prego volta para você no fim da noite.||
      - **Com um convite.** ||Se você tem um [[Convite em Branco]] ainda em branco, escreva nele: “Contamos com a sua presença. Em casa.” Ponha na mão de alguém. Sem teste. **Tire um.**||
      - **Com aquilo de que gostam.** Dance com alguém e converse, Carisma (Atuação ou Persuasão) CD 13. ||Se der certo, a pessoa sai sem abrir os olhos e acorda no cais: **tire um**. Se não der, **um olhar**.||

      ## Quem é quem ali
      - **Crispin**, se foi levado, dança com uma escada invisível. ||**Revele** Crispin e diga a ele que um lampião se apagou. Sem teste: ele já foi resolver. **Tire um.**||
      - **Edgar**, um homem grande de barba curta, dança de cabeça baixa, como se olhasse os sapatos dos outros através das pálpebras. ||Diga que uma sola descolou. Sem teste. **Tire um.** Antes de ir, ele conta que alguém nesta casa coleciona sapatos: quem gasta um par ganha outro novo, e o velho ganha uma etiqueta.||
      - Os outros você não conhece, menos o rapaz dos chapéus, se ele foi levado. Com eles é preciso um prego, um cartão ou uma dança.

      ## Para onde ir
      - Até a musicista: [[20. A música]].
      - Ao sul, para o cheiro de assado: [[22. A ceia]].
      - Pelo salão pequeno, a leste, onde há vidro e uma luz branca: [[24. O jardim de vidro]].
      - Ao norte do salão pequeno há uma porta cujas dobradiças alguém lubrifica com muito cuidado. É [[23. O gabinete]].
    `,
  },
  musician: {
    chapter: FOURTH,
    title: '20. A música',
    text: prose`
      > Ela toca com as costas muito retas e não olha para as teclas. Vestido cinza, cabelo cinza, mãos cinzentas, e através das mãos se veem as teclas. Quando chega ao fim da página, para por menos de um suspiro e recomeça do início. Faz isso há cem anos.

      É **Cordelia**, e a valsa é dela. ||É um fantasma, não uma prisioneira como os outros: morreu aqui, no dia dos martelos, no meio do último baile.||

      > “Não me faça parar”, diz ela, quase sem mexer os lábios. “Se eu paro, ele conta os convidados. Ele queria uma valsa que ninguém quisesse deixar, e eu escrevi. Mas dei a ela um final, porque uma hora as pessoas têm que ir para casa. Ele arrancou a página na minha frente.”

      ## O final
      Para cada [[Pedaço da Última Página]] que você mostrar a ela, tire 3 da CD. ||Ela toca bem baixinho os poucos compassos que há nele, e em algum lugar atrás de você um juiz de camisolão começa a procurar o chapéu.||
      - **Terminar a valsa para ela.** Carisma (Atuação) CD 15, ou 12 para quem toca algum instrumento: ||cantarole os últimos compassos como acha que deviam ser. Ela escuta. “Não era assim”, diz. “É melhor.”||
      - **Perguntar em que ela pensava.** Sabedoria (Intuição) CD 15: ||na mãe, que chamava da janela quando ficava tarde. Enquanto conta, as mãos dela acham sozinhas os últimos compassos.||

      ||Se falhar em uma, tente a outra. Se falhar nas duas, ela balança a cabeça e continua, e você recebe **um olhar**.||

      ## O que ela promete
      ||Se uma das duas deu certo: “Amanhã eu toco até o fim. Diga ele o que disser.” Anote: a **promessa de Cordelia**.||

      ## E mais uma coisa
      ||Ele rasgou a página em três. Um pedaço voou pela janela e caiu no rio. Um ficou na partitura. O terceiro ele guardou. “Ele não consegue jogar nada fora”, diz ela. “Está na galeria. Atrás de mim.” Ela diz isso sentada no salão de baile, de costas para uma parede.||
    `,
  },
  gallery: {
    chapter: FOURTH,
    title: '21. A galeria',
    text: prose`
      **Revele** a sala comprida, ao norte do vestíbulo.

      > Retratos em molduras douradas, de uma ponta à outra. Os primeiros têm rosto. Depois vêm rostos como algo visto por uma janela molhada. Depois só as roupas, pintadas com todo o cuidado, e acima da gola nada. Na outra ponta há um bem menor que os outros, debaixo de um pano preto.

      Entre você e ele, uma moldura está vazia. ||O retrato se cansou de ficar pendurado e está de pé no tapete, chato e escuro, sem parede atrás. É uma [[Sombra|sombra]].||

      ## Passar
      - **Com luz.** ||Chegue perto com uma lanterna acesa ou uma magia de luz, e ela volta para a moldura, como fazem as sombras. Sem teste. Fica lá enquanto a luz ficar.||
      - **Pela parede, como um retrato.** Destreza (Furtividade) CD 13: ||você para quando ela olha e anda quando não olha. Se falhar, ela vem.||
      - **Lutar.** ||Ela luta em silêncio, e você também deveria. A luta em si não custa nada, mas, se durar mais de quatro rodadas, **um olhar**. Se a sua Força chegar a 0, você também não morre: leia [[Se você cair]].||

      ## Debaixo do pano
      ||Uma mulher ao cravo, rindo tanto que o pintor não conseguiu acertar a boca. É Cordelia, na noite em que tocou a valsa pela primeira vez, com o final. Foi ele quem mandou pintar. Foi ele quem cobriu, também.||

      ||Atrás da moldura, dobrado bem pequeno, há um [[Pedaço da Última Página]]. **Revele** o papel. As dobras estão quase rompidas, como se alguém o abrisse toda noite e fechasse de novo.||

      ||Leve com você, mesmo que não pretenda cantar. Quem tem um pedaço na mão não precisa se sentar quando ele pede por favor: está na ficha, em “O Final, Não”.||

      Ao lado do retrato pequeno há uma porta com uma plaquinha de latão: PARTICULAR. Ela dá em [[23. O gabinete]].
    `,
  },
  supper: {
    chapter: FOURTH,
    title: '22. A ceia',
    text: prose`
      **Revele** a sala de jantar e a cozinha ao lado.

      > Uma mesa posta para treze, com a prata boa. Tudo fumega, tudo tem um cheiro maravilhoso, e não há uma migalha na toalha. Ninguém nunca comeu aqui. Na cozinha, um lacaio mexe uma panela vazia com muita convicção.

      ## A mesa
      - **Comer alguma coisa.** ||Tem gosto da melhor ceia da sua vida, exatamente aquela. Você fica ali um momento, de olhos fechados. Salvaguarda de Sabedoria CD 12: se falhar, foi um momento longo, e **um olhar**.||
      - **Levar uma colher.** ||É de prata, e está fria. Seis delas valem 12 po, e, se Judith está com você, as outras sete já estão com ela.||
      - **Ler os cartõezinhos.** ||Treze lugares, cada um com um nome. Os das cadeiras vazias já estão escritos também. Um deles é o seu, escrito certo, não importa o que você pôs no convite.||

      ## A cozinha
      O lacaio, um [[Esqueleto|esqueleto]], não gosta de visitas.
      - **Ajudar.** ||Pegue uma colher e mexa. Depois de um minuto, ele mostra, com orgulho, a mesa com o lustra-prata.||
      - **Lutar.** ||Tem que ser rápido: se ele ainda estiver de pé no fim da segunda rodada, **um olhar**.||
      - **Deixá-lo em paz.** ||Ele também deixa você em paz.||

      Se você conseguir olhar em volta: ||**revele** uma lata de [[Lustra-Prata]] na mesa e uma [[Poção de Cura]] perto da porta, no bolso de um avental que foi de alguém vivo.||

      A cozinha tem uma portinha para o salão pequeno. Volte para [[19. O salão de baile]], ou siga dali.
    `,
  },
  study: {
    chapter: FOURTH,
    title: '23. O gabinete',
    text: prose`
      Ferramentas de ladrão CD 13, ou Judith, ou entre como se a sala fosse sua: Carisma (Enganação) CD 13. ||Se falhar, a porta se abre mesmo assim, e range: **um olhar**.|| **Revele** o gabinete, e o salão pequeno, se veio por lá.

      > Uma escrivaninha, um lampião e estantes cheias de álbuns: cardápios, cadernetas de baile, flores secas, cem anos disso, cada um com uma data e uma lista de convidados. Há uma coluna para a hora em que chegaram. Há uma coluna para a hora em que saíram, e nela ninguém nunca escreveu nada.

      ||Se Blackwood escapou de você no teatro, ele está aqui: **revele** o secretário atrás da escrivaninha. Não está armado para uma luta, só para uma discussão. Deixa você olhar o livro em troca de uma promessa: que você diga que ele ajudou. Se você recusar, ele chama alguém, e são **dois olhares**.||

      ## O livro na escrivaninha
      É o [[Livro de Convidados]]. **Leia o item.** ||Com treze nomes, a música nunca mais precisa parar. Lorde Ravenshaw não quer a sua morte, nem a cidade. Quer que a festa não termine.||
      - **Riscar um nome.** ||Dá para fazer uma vez: a tinta ainda está fresca. Escolha qualquer um da última página. No salão de baile, alguém para no meio de um giro e vai procurar o casaco. **Tire um**, e **um olhar**.||

      ## O baú
      Está trancado. A chave pequena de fita roxa abre, se você a comprou. Se não, ferramentas de ladrão CD 15, ou Judith.
      - ||Dentro há 60 po, uma [[Poção de Cura]], mais um [[Convite em Branco]] e um [[Manto da Proteção]], que é o manto que uma convidada esqueceu no ano em que a sua avó nasceu.||

      O convite está em branco. ||Há alguém no salão de baile que esteja sendo esperado em outro lugar?||
    `,
  },
  garden: {
    chapter: FOURTH,
    title: '24. O jardim de vidro',
    text: prose`
      **Revele** o jardim de vidro, e o salão pequeno, se ainda não passou por lá.

      > Uma casa de vidro na ponta da ponte, onde ela foi quebrada. Rosas brancas em vasos, todas abertas. Lá fora é o meio da noite. E mesmo assim aqui dentro está morno, como um muro de pedra ao entardecer, e a água da fontezinha brilha por baixo.

      ## A fonte
      Olhe dentro da água. ||No fundo não há fundo. Há um céu azul, com um sol bem no meio, e poeira, e, muito pequena, uma porção de gente com martelos. É **o meio-dia em que a ponte caiu**, e ele ainda está aqui. A casa guardou essa hora também. Só não sabe o que fazer com ela.||

      ## As rosas
      Elas bebem dessa água. Por isso estão abertas. ||Ele nunca entra aqui.||
      - **Colher uma.** Destreza (Prestidigitação) CD 11, por causa dos espinhos: ||**revele** a [[Rosa do Meio-Dia]] junto à fonte e pegue. Leia o item. Se falhar, 1d4 de dano perfurante, e ela é sua do mesmo jeito.||
      - **Colher outra.** ||A roseira inteira solta as pétalas de uma vez, com um suspiro. Só havia uma. No salão de baile, alguém levanta a cabeça: **um olhar**.||

      ## Do outro lado do vidro
      A ponta quebrada da ponte e, muito abaixo, o rio. ||Daqui se vê a casa por fora. Há rachaduras na pedra, da água até o telhado, e delas sai a luz do meio-dia. Não vai aguentar por muito mais tempo.||

      Quando já tiver visto o bastante, ou quando for tarde, leia [[A última dança]].
    `,
  },
  lastDance: {
    chapter: FOURTH,
    title: 'A última dança',
    text: prose`
      > “Permite?” Lorde Ravenshaw está diante de você, com a mão estendida, como se sempre tivesse estado ali. De perto, não é nem jovem nem velho. Cheira a violetas e a rio. “Olhos abertos, enfim. Não imagina como é maçante ser anfitrião de quem dorme.”

      Dance com ele. É só uma valsa, e é falta de educação recusar. Se quiser dançar bem, Destreza (Acrobacia) ou Carisma (Atuação) CD 13: ||ele ri, alto, surpreso consigo mesmo, e em troca responde a mais uma pergunta.||

      ## Uma pergunta
      Ele responde com a verdade. Escolha uma, ou invente a sua.
      - **O que acontece com eles?** ||“Eles me dão uma noite. Uma noite inteira, com tudo o que havia nela. Iam esquecer de qualquer jeito.”||
      - **O que acontece no treze?** ||“Com treze, os pés marcam o compasso sozinhos. Ninguém precisa tocar, ninguém precisa dar corda em nada. Sem mais manhãs. Já viu uma manhã fazer bem a alguém?”||
      - **Por quê?** ||Ele erra um passo. “Porque sempre vão embora”, diz. “A gente acende todas as velas, e uma hora alguém procura o casaco.”||

      ## A pena
      Ele leva você até a escrivaninha e oferece a pena. A próxima linha do livro está vazia.
      - **Assinar.** ||**Some um**. Por um momento, você nunca descansou tanto na vida. Então o prego esquenta tanto que você dá um pulo, e está no cais, com uma pena na mão.||
      - **Recusar, com educação.** ||“Fica para outra vez.” Ele se curva. Quem veio com convite, ou pagou o pedágio, sai como entrou: são as regras. Quem entrou escalando sai pela janela, com 1d6 de dano de frio.||
      - **Atacar.** ||Esta noite, não. No próprio salão, durante a própria hora, nada deixa marca nele. Ele tira a arma da sua mão, limpa e devolve. Você sofre 2d6 de dano de frio e alguém leva você até a porta.||
      - **Cantarolar o final**, se você tem um [[Pedaço da Última Página]]. ||A música continua, mas ele não. Por três compassos ele não é anfitrião de ninguém, é só alguém em um salão grande e vazio, com todas as velas ainda acesas. “Saia”, diz ele. Não é uma ameaça. É um pedido.||

      ## Antes de dormir
      - Uma da manhã, e de repente debaixo dos seus pés só há o cais. O que você deixou na chapelaria está ao seu lado, bem limpo. A carruagem já tinha saído antes de você chegar. **Some um.**
      - Quem passou por isso chega ao 4º nível: abra a ficha e escolha **Subir para o nível 4**.
      - Aqui é um bom lugar para parar por hoje.

      Quando quiser continuar, siga para [[A última tarde]].
    `,
  },
  afternoon: {
    chapter: LAST,
    title: 'A última tarde',
    text: prose`
      > Chuva, e depois nenhuma chuva. Em volta de uma mesa da Gansa Dorminhoca estão uma mulher com graxa no nariz, uma rainha, uma estalajadeira que não acredita em uma palavra e uma gansa. Alguém desenhou a oitava ponte na toalha, com molho.

      Se Edgar voltou, ||ele também está aqui, debaixo da mesa, consertando os sapatos de todo mundo sem ninguém ter pedido.||

      ## O plano
      ||A gente de Mabel tirou a orquestra do teatro e pôs em uma barcaça. No caminho só sumiu uma trompa, e já foi devolvida. Isolde pôs o final no cilindro: o que você achou da página e, no resto, o que os dedos dela mandaram. À meia-noite a barcaça começa a descer na direção da casa, com a pressa que as barcaças têm.|| Você vai na frente, no barco que Mabel prometeu. A sua parte é chegar até ele e fazer com que ele fique até o fim. Se você nunca levou o cofre para ela, ela empresta o barco do mesmo jeito, e reclama.

      ||Se o Maestro ainda vigia o cilindro, a orquestra fica no teatro e toca o que sempre toca. Aí você só tem o que levar.||

      ## O que você tem
      Confira esta lista e anote o que for verdade. Você vai precisar disso em [[29. A última valsa]].
      - Você tem um [[Pedaço da Última Página]], ou dois, ou os três.
      - Você tem a [[Rosa do Meio-Dia]].
      - Você tem o [[Diapasão de Isolde|diapasão]] de Isolde.
      - O Maestro está dormindo ou em pedaços, e a **orquestra** está a caminho.
      - Você tem a **promessa de Cordelia**.
      - Você tem a ficha 13 da chapelaria, ou pelo menos um cobre.

      ||Nada disso é preciso para vencer. Cada coisa ajuda. Se não tiver nenhuma, durma bem e coma muito.||

      ## Quem vai com você
      Escolha pela última vez. ||Quem fica vai estar no cais à meia-noite com cobertores e com cera nos ouvidos, todos, até os que você nunca acordou. Philippa fez sopa, por via das dúvidas.||

      ## Se a conta está em treze
      ||O sol se põe no meio da tarde. Ninguém parece achar estranho. Algumas pessoas já estão marcando o compasso com o pé.||

      À meia-noite, no barco: [[25. Meia-noite, no barco]].
    `,
  },
  firstPiece: {
    chapter: LAST,
    title: '25. Meia-noite, no barco',
    text: prose`
      Clique em **Ver no mapa**, embaixo do título, para ir ao mapa novo.

      > Meia-noite, no meio do rio. A casa sai da névoa, como ontem, com todas as janelas claras. Então se ouve um estalo, como gelo no fim do inverno. E ela continua vindo, mas aos pedaços: um terraço, uma sala cheia de casacos, um jardim, um salão de baile sem teto, girando devagar na correnteza. Entre eles sobe luz. É meia-noite, e é a luz do meio-dia.

      ||Ele não quis mais esperar, não depois de ontem. Está tentando segurar a hora com os convidados que tem. Ela pesa demais, e a casa se lembrou de como acabou.||

      O seu barco encosta no que sobrou do terraço. No pedaço maior, eles ainda dançam.

      ## As tábuas
      De um pedaço ao outro, alguém pôs tábuas. Lacaio que se preza não deixa ninguém molhar os pés. Se você cair na água, ||1d6 de dano de frio, e sai no pedaço de onde veio.||

      ## Olhar em volta
      - Sabedoria (Percepção) CD 12: ||ao sul, dois casacos roxos carregam outros casacos para onde está seco. Ao norte ninguém se mexe, e mesmo assim alguma coisa bate no chão, cem vezes ao mesmo tempo, sempre no compasso.||
      - No barco, debaixo da lona, ainda dá para fazer o descanso curto desta noite, pelo preço de sempre.

      ## Por onde ir
      - Ao sul, até os casacos: [[26. Trezentos casacos]]. De lá as tábuas seguem até o jardim, onde a luz é mais forte.
      - Ao norte, até as batidas: [[27. Os sapatos]].
      - Os dois caminhos dão no salão de baile, e há tempo para os dois.

      É aqui também que você acorda, se cair mais adiante.
    `,
  },
  coats: {
    chapter: LAST,
    title: '26. Trezentos casacos',
    text: prose`
      **Revele** o pedaço com os casacos.

      > O teto se foi, uma parede se foi, e o rio entra por cima do tapete. Atrás do balcão estão dois lacaios, com água pelos tornozelos, muito eretos, à espera do próximo convidado.

      São dois [[Esqueleto|esqueletos]], e esta noite receberam ordem de não ser educados.

      ## O que fazer
      - **Mostrar a ficha 13**, se ontem você deixou as armas aqui. ||Eles olham a ficha, olham um para o outro e começam a procurar. São trezentos casacos, e o que corresponde àquele número está pendurado no seu cinto. Amanhã ainda vão estar procurando.||
      - **Lutar.** ||Eles lutam de costas um para o outro, atrás do balcão. Derrube a arara de casacos (uma ação, sem teste) e por uma rodada eles não atacam: catam tudo do chão. É mais forte que eles.||
      - **Passar como se fosse um deles.** Carisma (Enganação) ou Destreza (Furtividade) CD 13: ||um casaco molhado no braço, um aceno de cabeça, e você segue em frente. Se falhar, lute.||

      ||Se Blackwood escapou e você não prometeu nada a ele no gabinete, **revele** o secretário também, no fim da primeira rodada. Ele vem pelas tábuas com os sapatos na mão, vê como estão as coisas e se senta no baú até acabar. Depois pergunta quem ganhou.||

      ## O baú
      Fica atrás do balcão, aberto para quem conseguir levantar a tampa: 75 po, duas [[Poção de Cura|poções de cura]] e os cobres de cem anos. ||Destes, pegue **um**. Você vai ver por quê.||

      Pelas tábuas, a leste: [[28. O espelho]].
    `,
  },
  shoes: {
    chapter: LAST,
    title: '27. Os sapatos',
    text: prose`
      **Revele** o pedaço ao norte.

      > Ontem isto era a galeria. Quase todos os retratos estão no rio, e no lugar deles está o que ele coleciona de verdade: sapatos. Fileiras e fileiras deles, com a sola furada, cada par com uma etiqueta e um nome. Os novos ficam na frente. Estão marcando o compasso da valsa sem ninguém dentro.

      São as noites de quem está dançando ali adiante. ||Amarre um no outro os cadarços de um par, e ele para. O dono tropeça, abre os olhos no meio de um giro e quer ir para casa.||

      ## Amarrar os cadarços
      Cada par leva um instante, e dá coices.
      - Os **dois** primeiros são fáceis. ||Para cada um, **tire um** da conta, e [[Lorde Ravenshaw]] começa com 3 pontos de vida a menos.||
      - Depois disso, quantos você tiver coragem de amarrar. Para cada um, role 1d6. ||De 3 a 6 dá certo, como nos dois primeiros. Com 1 ou 2 o cadarço arrebenta: pare aí. O dono perdeu aquela noite para sempre, e o par sai correndo pelas tábuas para contar o que você fez. **Revele** mais um lacaio entre os casacos, se você ainda não passou por lá.||

      ## O seu
      Na fileira da frente há um lugar vazio e uma etiqueta com o seu nome, escrito certo. ||Rasgue a etiqueta. Dos sapatos você ainda precisa.||

      ## Debaixo do banco
      ||**Revele** uma lata de [[Lustra-Prata]]. Alguém tem que cuidar das fivelas.||

      Pelas tábuas, a leste: [[29. A última valsa]].
    `,
  },
  mirror: {
    chapter: LAST,
    title: '28. O espelho',
    text: prose`
      **Revele** o pedaço com a fonte.

      > O jardim perdeu os vidros, e as rosas estão ao ar livre. Onde ficava a fontezinha, o meio-dia sobe direto do chão, como uma árvore feita de luz. Ao lado está encostado um espelho alto do salão de baile, em um suporte que gira, e ele está virado para o lado errado.

      Junto do espelho está alguém com os farrapos de um uniforme, pingando. ||É o último cobrador, um [[Zumbi|zumbi]]. Esta era a ponta dele da ponte.|| Quando vê você, ele estende a mão, mais por hábito que por esperança.

      ## O cobrador
      - **Pagar um cobre a ele.** ||Ele fecha os dedos em volta da moeda. Olha para a luz, olha para você e põe o ombro no espelho antes mesmo de você pedir. Sem teste.||
      - **Girar o espelho por conta própria.** Força (Atletismo) CD 13, com vantagem se alguém ajudar: ||ele gira. Se falhar, gira também, mas antes o cobrador agarra você por trás. Lute com ele, ou pague.||

      ## O que o espelho faz
      ||Ele joga o meio-dia em que a ponte caiu por cima da água, para dentro do salão de baile. De agora em diante há **luz do meio-dia** por lá. Dá para ouvir alguém pedir que fechem as cortinas. Não há mais cortinas.||

      Pelas tábuas, ao norte: [[29. A última valsa]].
    `,
  },
  lastWaltz: {
    chapter: LAST,
    title: '29. A última valsa',
    text: prose`
      **Revele** o pedaço maior, a leste.

      > O assoalho tem quatro buracos, e o lustre despencou e continua aceso. E eles dançam. Passam de olhos fechados ao lado dos buracos, ao lado das velas, e ninguém nunca erra um passo. No meio está Lorde Ravenshaw, de braços abertos, como se assim pudesse segurar as paredes. Quase não há mais paredes.

      > “Você demorou”, diz ele. “Não. O que estou dizendo? Chegou cedo. Ainda não acabou.”

      ## Antes do primeiro golpe
      - **Mostrar a última página**, se você tem pelo menos um pedaço dela. ||Não lute ainda. Leia [[A última página]].||
      - **Não dizer nada.** ||Ele ajeita a sua gola, pede desculpa pela corrente de ar e desembainha a bengala. Preferia dançar.||

      ## A luta
      A ficha dele diz como ele luta. Jogando sozinho(a), use os 45 pontos de vida e um ataque em cada turno dele, e ele recupera 2 pontos de vida por vez, não 5. Tire 3 para cada par de sapatos que você amarrou e some 15 se a conta estava em treze quando esta noite começou. Ele sente o fim chegando e resiste com mais força: some 5 para cada uma destas coisas que você tem, a luz do meio-dia, a rosa, o diapasão, a promessa e a orquestra. Quem dança não atrapalha ninguém.
      - **O assoalho**: no fim de cada rodada, role 1d4: 1 noroeste, 2 nordeste, 3 sudoeste, 4 sudeste. ||Aquele buraco cresce. Quem está ao lado faz uma salvaguarda de Destreza CD 12, ou sofre 1d6 de dano de frio e gasta metade do próximo movimento para sair da água.||
      - **O rio**: se ele está ao lado de um buraco, uma ação e Força (Atletismo) CD 14 o empurram para dentro. ||Ele sofre 3d6 de dano radiante e sobe do mesmo lado.||
      - **A luz do meio-dia**, se o espelho foi virado: ele sofre 1d6 de dano radiante no começo de cada turno dele e não recupera pontos de vida. Uma ação em um dos espelhos da parede, com Destreza CD 13: ||a luz volta para cima dele, e daí em diante são 2d6.||
      - **A [[Rosa do Meio-Dia]] e o [[Diapasão de Isolde|diapasão]]**: ||cada um faz o que diz o item, uma vez.||
      - **A promessa de Cordelia**: ||no fim da segunda rodada, ela chega ao fim da página e não volta ao começo. Ele vira a cabeça para escutar. Perde o próximo turno.||
      - **A orquestra**, se está a caminho: ||no fim da terceira rodada, ou da quarta se o Maestro ficou em pedaços, a barcaça sai da névoa, e uma orquestra de latão toca o final. Tudo treme. Não lhe resta outro ataque além da mão fria, e ele não recupera pontos de vida.||

      ## Quando ele chegar a 0 pontos de vida
      ||Ele continua de pé, porque ninguém se senta enquanto os outros dançam. Então a música chega ao último compasso. Ele se curva, tão fundo quanto na primeira noite, e o meio-dia passa através dele.|| Leia [[A manhã]].
    `,
  },
  lastPage: {
    chapter: LAST,
    title: 'A última página',
    text: prose`
      Esta página é só para quem tem pelo menos um [[Pedaço da Última Página]].

      ||Você mostra o que tem a Cordelia, por cima do cravo. Ela olha por exatamente três tempos.||

      > ||“Não”, diz Lorde Ravenshaw. E depois, porque teve boa educação: “Por favor.” Você estende a mão para ele. “Permite?”, você diz.||

      ||A quarta linha da carta: quando a música acaba, todos vão para casa, inclusive o anfitrião. Ele mesmo assinou. Em cem anos, ninguém pediu a ele a última dança.||

      ## Dançar com ele
      Três passos, três testes. A CD é 14 com um pedaço da página, 11 com dois e 8 com três. Tire mais 2 se ontem você fez com que ele risse, e 2 se está com a [[Carta da Oitava Ponte]].
      - **O giro.** Destreza (Acrobacia) ou Carisma (Atuação): ||ao lado dos quatro buracos, cada vez mais rápido, até ele ter que olhar para os pés, e não para a porta.||
      - **O passeio.** Sabedoria (Intuição): ||de braço dado, por entre os que dançam. Conte a ele quem é cada um e quem está esperando em casa. Se você não sabe, adivinhe. Ele nunca perguntou.||
      - **A reverência.** Carisma (Persuasão): ||diga que a festa foi linda. Diga como se diz à porta, já de casaco.||

      ## Como acaba
      - **Dois sucessos, ou três.** ||Cordelia toca o último compasso. É muito simples. Ele fica parado, a música acabou, e nada de ruim acontece. “Ah”, diz ele. “É só isso?” Não há luta. **Tire dois**, e leia [[A manhã]].||
      - **Menos.** ||Ele solta a sua mão. “Do começo, por favor”, diz, e puxa a espada sem pressa. Lute, em [[29. A última valsa]]. Ele tem 10 pontos de vida a menos, porque não está com vontade, e, com metade deles, pergunta como era mesmo aquela reverência. Você pode mostrar: vale por dois sucessos.||
    `,
  },
  morning: {
    chapter: MORNING,
    title: 'A manhã',
    text: prose`
      > Silêncio. Neste verão inteiro nunca houve tanto silêncio a esta hora. No assoalho quebrado, as pessoas abrem os olhos, olham umas para as outras, olham para o próprio camisolão e soltam as mãos. Alguém diz: “Com licença.” Sobre os telhados, a névoa vai ficando cinza, e depois amarela.

      ## Voltar para casa
      Os pedaços da casa vão encostando no cais, um depois do outro, como barcos que conhecem o caminho. ||Duram até o último convidado descer. Se você tem a promessa de Cordelia, ela fecha a tampa do teclado, olha as próprias mãos, e então só há a tampa.||

      ||Se o Maestro ainda vigiava o cilindro: no último compasso, baixou a batuta por conta própria. Está na Lua Pintada há quarenta anos, e sabia que faltava alguma coisa.||

      ## O anfitrião
      - **Se você o venceu:** ||o que fica é um fraque preto, muito bem escovado. No bolso há uma lista, na letra dele: velas, flores, gelo. E embaixo, riscado muitas vezes: “Perguntar se alguém gostaria de ficar para o café.”||
      - **Se você dançou com ele até o fim:** ||ele desce em terra de braço dado com você e dá boa-noite a todos, um por um. Na primeira pedra do cais, para. “É sempre assim?”, pergunta, e está falando do céu. “Todo dia”, você diz. Ele procura o chapéu, põe na cabeça, e então só há o chapéu.||
      - **Se a hora acabou sem você:** ||a corda se esgotou, como toda noite, e desta vez ninguém girou de novo: Isolde jogou a manivela no rio. Isso salvou todos vocês. Ele ainda está lá embaixo, no que sobrou da casa, e ninguém pediu a ele a última dança.||

      ## O cilindro
      Edgar arranca os pinos, quatro mil, um por um, com paciência de sapateiro. ||Até o inverno, há um prego de bronze em cada salto de Setepontes. Por via das dúvidas.||

      Agora leia [[Quem voltou]].
    `,
  },
  whoCameBack: {
    chapter: MORNING,
    title: 'Quem voltou',
    text: prose`
      Olhe o seu número pela última vez. Se você tem a **promessa de Cordelia**, ||tire mais dois (não vale se a hora acabou sem você).||

      ## A conta
      - **Até cinco.** ||Todos. Estão no cais de cobertor, de vestido de baile, de camisolão, com os pés em petição de miséria. O juiz pergunta se falou alguma bobagem. Nenhum deles perdeu mais do que uma noite, e alguém já começou a tocar a valsa, com a última página.||
      - **De seis a nove.** ||Voltaram, e cada um deixou alguma coisa lá. O ajudante do padeiro tem uma mecha grisalha aos dezenove anos. A mulher do sapato só não lembra mais o nome da própria rua. Eles riem disso, e seguram a manga uns dos outros.||
      - **De dez a doze.** ||Voltaram velhos. Nem todos. Mas nesta manhã, em Setepontes, há filhas da idade das mães, e ninguém sabe se chora ou se passa um café. Passam um café.||
      - **Treze.** ||A música acabou, mas nem todos ouviram. Três cadeiras da Gansa continuam vazias. E às vezes, por volta da meia-noite, com névoa grossa, quem fica bem quieto no cais repara que um dos pés está marcando o compasso.||

      ## Os outros
      - **Crispin** voltou a acender os lampiões. ||Todos, e desde aquela noite mais um: no fim do cais, onde não há ponte, “para o caso de alguém querer voltar para casa”.||
      - **Blackwood**, ||se escapou, manda o pedido de demissão, em três vias e sem nenhum erro. Se está em um armário, alguém devia abrir.||
      - **O Cocheiro**: ||Mabel tem um casaco novo. Diz que esquenta muito, e que às vezes abre a porta para ela.||

      Por fim, leia [[O que você leva]].
    `,
  },
  rewards: {
    chapter: MORNING,
    title: 'O que você leva',
    text: prose`
      > Café da manhã na Gansa Dorminhoca. Por todo o salão, as pessoas põem os pés no chão, com muito cuidado, e esperam. Não dói nada. Philippa põe mais um prato na mesa e não diz para quem.

      ## O que é seu
      - O que você achou pelo caminho. Os [[Prego de Bronze|pregos]] não batem mais o compasso, mas o seu salto nunca esteve tão firme.
      - A cidade encontra **100 po** para você em uma das gavetas do secretário. Tinha etiqueta: “Imprevistos”.
      - Augusta, se você deu comida a ela, ||que decidiu que você é dela. Até a saída da cidade. Ela tem uma estalagem para cuidar.||
      - Quem passou por isso chega ao 5º nível: abra a ficha e escolha **Subir para o nível 5**.
      - Para jogar com este personagem em outras histórias, escolha **Guardar nos meus personagens** na ficha.

      ## Outra noite
      A história muda com as escolhas. ||Você pagou o pedágio? Aplaudiu? Viu o que há dentro da fonte? Achou os três pedaços da página? E ele foi para casa por vontade própria, ou você teve que levar até a porta? Se alguma resposta é não, ainda há alguma coisa na névoa.||

      ## E depois
      Em uma serra, a alguns dias daqui, há um farol com uma guardiã e um cachorro muito bom. É uma história mais curta, também para um a três, e começa no 1º nível. As mais longas pedem pelo menos três jogadores, e este personagem já tem o que contar por lá.
    `,
  },
  truth: {
    chapter: MASTER,
    title: 'O que está acontecendo',
    text: prose`
      Se você está jogando sozinho(a), pare aqui: esta página conta tudo.

      ||Há cem anos, Setepontes tinha **oito** pontes, e no meio da oitava ficava a casa de **Lorde Ravenshaw**, que dava os melhores bailes da cidade. Era um vampiro, e um vampiro bem particular: o que ele bebe não é sangue, são **noites**. As pessoas saíam da casa dele mais velhas, sem saber dizer o que tinha sido tão bom.||

      ||O que ele não suportava era a hora em que o primeiro convidado procura o casaco. Então encomendou à musicista **Cordelia** uma valsa que ninguém quisesse deixar. Ela escreveu, e deu a ela um final. Ele arrancou a página, em três pedaços, e ela teve que recomeçar, e recomeçar, por três dias. No terceiro, ao meio-dia, a cidade derrubou a ponte com a casa em cima. Desde então, a água corrente o prende no fundo, na hora que ele não tinha terminado.||

      ||Neste verão o secretário, **Blackwood**, que lê papéis velhos e tem medo de envelhecer, achou a partitura. Entregou à orquestra mecânica do teatro, junto com bronze da ponte velha. Desde então ela toca à meia-noite, até a corda se esgotar. Nessa hora, quem ouve dança dormindo, a casa responde com a mesma valsa, e a ponte está lá.||

      ||Ele manda buscar convidados: quase nenhum nas primeiras semanas, e agora um ou mais por noite. Com **treze** no salão, os passos marcam o compasso sozinhos: ele não precisa mais da orquestra, e a hora não acaba. É esse o número que os jogadores anotam.||

      ||**Isolde** construiu o cilindro sem saber o que ele faria. **Edgar**, o marido, sapateiro do teatro, fez três pregos com o bronze que sobrou: quem tem um no salto ouve a máquina, e não a valsa. Deu os três a Crispin, que trabalha à noite. Quando Isolde quis parar, levaram Edgar.||

      ## Como pode acabar
      - ||**Com uma luta.** Tudo o que juntaram pelo caminho ajuda nela.||
      - ||**Com a última página.** Um pedaço está no cofre do cobrador, um debaixo do estrado do Maestro, um na galeria. Quem tem pelo menos um pode pedir a última dança, e com os três é difícil falhar. Quando a música acaba, todos vão para casa, inclusive o anfitrião.||
    `,
  },
  who: {
    chapter: MASTER,
    title: 'Quem é quem',
    text: prose`
      Se você está jogando sozinho(a), pare aqui: você vai conhecer todos eles.

      ## Acordados
      - ||**Crispin Ward**, o acendedor de lampiões, sessenta anos. Pede desculpa a cada lampião que apaga e dança melhor dormindo do que acordado.||
      - ||**Mabel**, a Rainha dos Trapos, setenta. Rouba de todos e não deixa ninguém passar fome. A avó dela segurava um dos martelos.||
      - ||**Isolde Marlowe**, que constrói as máquinas do teatro, quarenta e cinco. Faz uma tempestade com três tábuas, e há três meses não dorme.||
      - ||**Edgar**, o marido dela, o sapateiro. Esquece os rostos e nunca esquece um pé.||
      - ||[[Augusta]], uma gansa. Ela tem razão.||

      ## Os três da praça
      - ||**Sargento Pike** segue as regras e fica feliz quando há alguma. Sussurra mais alto do que os outros gritam.||
      - ||**Judith** só rouba de quem não iria notar, e se ofende quando notam.||
      - ||**Irmã Clemence** esperou quarenta anos para acontecer alguma coisa no plantão da noite.||

      ## A casa
      - ||[[Lorde Ravenshaw]]. O anfitrião mais atencioso do mundo, com medo de uma sala vazia. Nunca levanta a voz e nunca mente. Só não escuta quando alguém dá boa-noite.||
      - ||[[Secretário Blackwood]]. Não é cruel, só minucioso. Já tem pronto um formulário para o fim do mundo.||
      - ||**Cordelia**, a musicista. Um fantasma de postura perfeita. Teve cem anos para pensar em quatro compassos.||
      - ||[[O Cocheiro]] e os lacaios. Carregam gente como quem carrega sopa.||
    `,
  },
  running: {
    chapter: MASTER,
    title: 'Como conduzir',
    text: prose`
      Se você está jogando sozinho(a), pare aqui: as páginas de cada noite são tudo de que você precisa.

      As páginas a partir de [[1. O salão da Gansa]] também servem para você: leia os trechos em voz alta e deixe os jogadores escolherem. As saídas em negrito são só as mais prováveis.

      ## O ritmo
      - Uma noite, uma sessão. No começo de cada uma, abra o mapa dela em **Mapas** e mostre aos jogadores.
      - Deixe [[A conta]] onde todos possam ver. ||Não explique o que ela conta até perguntarem, ou até lerem a lista do lacaio.||
      - Já os olhares da quarta noite funcionam melhor às claras, desde o começo.
      - Arranje uma valsa. Toque à meia-noite e pare no meio de um compasso.

      ## Se eles empacarem
      - ||Isolde sabe o que é preciso fazer, e Mabel sabe a quem perguntar. Uma das duas pode aparecer na Gansa na hora do café.||
      - ||O convite sempre pode ser trocado pela carta, e a carta pela janela da cozinha.||
      - ||Um pedaço da página que ficou para trás pode passar boiando: a gente de Mabel pesca de tudo no rio.||

      ## Se eles forem espertos demais
      - ||**Quebram logo a orquestra.** Isolde impede, com o martelo se for preciso: Edgar está do outro lado.||
      - ||**Vão à casa já na primeira noite.** Sem convite e sem cobre, o casaco vazio fecha o caminho. Se tiverem um cobre, deixe que entrem e mude o resto de lugar: é um erro maravilhoso.||
      - ||**Tapam os ouvidos com cera.** Funciona, como para Isolde. Mas quem não ouve nada também não ouve passos: quem vem por trás sempre pega o grupo de surpresa.||

      ## O tom
      ||A casa é triste e bonita antes de dar medo, e a cidade que dança é engraçada antes de ser as duas coisas. Ninguém na casa tem pressa. Deixe que os jogadores sejam os únicos a correr.||
    `,
  },
  fights: {
    chapter: MASTER,
    title: 'Lutas para um, dois ou três',
    text: prose`
      Se você está jogando sozinho(a), pare aqui: o que está no mapa já é o certo para você.

      ## Quem está no mapa
      ||As criaturas à vista bastam para **um** personagem e quem for com ele. Para mais, há outras, ocultas: revele **uma** com dois personagens e **as duas** com três.||

      - ||A cozinha: um [[Rato gigante|rato gigante]], e até mais dois.||
      - ||Perto da ponte: um lacaio, um [[Esqueleto|esqueleto]], e até mais dois.||
      - ||O pilar velho: um [[Zumbi|zumbi]], e até mais dois. Cada um quer um cobre.||
      - ||O cais: [[O Cocheiro]], e até dois lacaios.||
      - ||O palco: o Maestro, uma [[Armadura animada|armadura animada]], e até duas [[Espada voadora|espadas voadoras]], que são arcos de violino.||
      - ||A plateia: [[Secretário Blackwood]], e até dois lacaios.||
      - ||A galeria: uma [[Sombra|sombra]], e até mais duas. A luz detém todas elas.||
      - ||A chapelaria à deriva: dois lacaios, e até mais dois.||
      - ||A última valsa: [[Lorde Ravenshaw]], e até dois casacos vazios, cada um igual ao [[O Cocheiro|Cocheiro]]. A ficha dele diz quantos ataques e pontos de vida ele tem.||

      ## Com um jogador só
      Use as regras de “Um herói só”, em [[Como jogar sozinho(a)]], e deixe o jogador comandar quem estiver com o prego. Com dois ou três, deixe essas regras de fora.

      ## Os pregos
      ||Cada personagem precisa de um. Os que sobram são os que acordam convidados em [[19. O salão de baile]] sem teste, então com três personagens aquela noite é mais difícil: aceite boas ideias.||

      ## Os personagens
      Há quatro prontos. Cada jogador escolhe o seu ao entrar na mesa. Tire dos mapas os tokens dos que sobrarem. Com 0 pontos de vida, valem as regras de sempre; se todos caírem, use [[Se você cair]].
    `,
  },
};

import type { PageText } from '../in-each-language.js';
import { prose } from '../prose.js';
import type { PageId } from './pages.en.js';

const BEFORE = 'Antes de jogar';
const KETTLE = '1. A Chaleira de Cobre';
const LAKE = '2. A estrada de gelo';
const BARROW = '3. O túmulo da fundadora';
const BRIDGE = '4. O pedágio do troll';
const GLACIER = '5. Debaixo da geleira';
const HALL = '6. O jarl do inverno';

export const PAGES: Readonly<Record<PageId, PageText>> = {
  story: {
    chapter: BEFORE,
    title: 'A história em uma página',
    text: prose`
      Há trezentos anos, um gigante do gelo achou uma trompa que traz a neve, e gostou tanto dela que nunca mais parou de soprar. Uma ferreira chamada **Hilda** respondeu com um tambor. Bateu nele ao pé da geleira até o gelo quebrar debaixo do gigante, e depois fundou o **Vale da Fumaça** no chão que tinha descongelado.

      Desde então, a vila bate o **Tambor do Degelo** toda primavera. Quase ninguém lembra por quê. É uma festa, tem bolo.

      No outono passado, o neto do gigante, **Hargrave**, desenterrou do gelo a **Trompa do Inverno**. Ele a sopra todo fim de tarde. Quer o vale bem congelado, para o seu povo descer por ele a pé, como nas canções antigas. E, na noite antes da festa da primavera, alguém arrombou a casa do tambor e roubou a única coisa capaz de impedi-lo.

      Esse alguém foi pago por **Victor Ashworth**, que vende lenha. Ele não sabe nada de gigantes. Só reparou que inverno comprido faz bem aos negócios.

      ## O caminho dos heróis
      - Eles se conhecem em uma festa de verão na neve e descobrem que o tambor foi roubado.
      - Tomam o **aro** de volta dos bandidos do lago congelado.
      - Trazem a **baqueta** do túmulo de Hilda.
      - Conseguem um **couro** novo com um troll, a quem ele não faz falta.
      - Atravessam os porões da geleira e enfrentam Hargrave no salão dele, com o tambor.
    `,
  },
  running: {
    chapter: BEFORE,
    title: 'Como conduzir a campanha',
    text: prose`
      Foi feita para **quatro personagens, do 1º ao 5º nível**, e leva de sete a dez sessões. São seis mapas, um para cada capítulo.

      ## Preparação
      - Em **Personagens** há quatro prontos para jogar, todos feitos para esta história. Cada pessoa escolhe um ao entrar, ou traz o seu.
      - Em **Mapas** estão os seis mapas, com os monstros e os tesouros no lugar. A névoa cobre o que ainda não foi explorado: revele cada parte quando o grupo chegar. O que está com alguém ou guardado está oculto: revele quando acharem.
      - Os pinos com número abrem estas páginas. Só você os vê.

      ## Subir de nível
      Não conte pontos de experiência. Todos sobem de nível:
      - quando chegam às cabanas do lago (2º);
      - quando o aro do tambor volta para a vila (3º);
      - quando saem do túmulo com a baqueta (4º);
      - quando o tambor novo soa pela primeira vez (5º).

      ## Mais ou menos gente
      - Com três, tire um monstro comum de cada luta e dê 100 pontos de vida a Hargrave.
      - Com cinco, acrescente um, e dê a Hargrave 150 pontos de vida e um terceiro mephit do gelo.

      ## Lutas que não precisam acontecer
      Metade do que vive nesta neve prefere estar no quente a ter razão. O urso, o troll, as cabras, os porteiros, o cozinheiro e o mamute podem ser vencidos sem espada. Diga logo aos jogadores que comida, fogo e boa educação valem tanto quanto aço por aqui, e deixe funcionar a primeira tentativa que fizer sentido.
    `,
  },
  cold: {
    chapter: BEFORE,
    title: 'O frio e o tambor',
    text: prose`
      ## O frio
      Mantenha simples, e mantenha na cabeça deles.
      - A cada dia de viagem, todos fazem uma salvaguarda de Constituição CD 10. Quem estiver bem agasalhado, ou tiver um truque contra o frio, tem vantagem. Edith empresta peles a quem sai.
      - Quem falha chega tremendo e tem desvantagem na primeira jogada de ataque ou teste da cena seguinte.
      - Quem cai na água sofre 5 (2d4) de dano de frio no fim de cada turno, até estar ao lado de um fogo ou com roupa seca.
      - Ninguém faz um descanso longo sem fogo. Sempre há um lugar para acender um, se alguém procurar.

      ## As três partes do tambor
      - O **aro**, de freixo e ferro: está com os bandidos. Veja [[6. A barcaça no gelo]].
      - A **baqueta**, que Hilda levou para o túmulo: veja [[10. A fundadora]].
      - O **couro**. O antigo era de troll, que se conserta sozinho. Foi assim que durou trezentos anos, até alguém usar fogo: veja [[14. Em casa com Bertram]].

      ## O ritmo
      **Três batidas, um respiro, uma batida.** Bata na mesa na primeira vez em que Sybil o ensinar, e peça que os jogadores respondam. Ele abre a porta de Hilda, racha o gelo, e é com ele que se vence a última luta. Até lá, todos devem saber de cor.
    `,
  },
  people: {
    chapter: BEFORE,
    title: 'Quem é quem',
    text: prose`
      ## No Vale da Fumaça
      - **Edith**, dona da Chaleira de Cobre. Comprida, seca, sessenta anos, dois dentes da frente a menos. Fala pouco e já contou cada tora da vila.
      - **Vovó Sybil**, oitenta e oito anos, guardiã do tambor. Quase surda: ouve com os pés. Já bateu o degelo setenta e uma vezes e está furiosa com este ano.
      - **Victor Ashworth**, vendedor de lenha. Casaco de pele, mãos quentes, uma palavra gentil para cada um. Vende fiado com gosto e anota tudo.
      - **Neil**, o moço do estábulo, dezessete anos, certo de que vão pôr a culpa de tudo nele. Costuma ter razão.
      - **Evan**, o melhor caçador do vale. Subiu na primavera para ver de onde vem a neve, com dois lenhadores. Nenhum deles voltou.

      ## No caminho
      - **Martha Kane**, chefe dos bandidos de trenó. Foi barqueira, e entende mais de gelo que de gente. Cumpre a palavra, quando alguém consegue arrancar uma dela.
      - **Hilda**, morta há duzentos e cinquenta anos e ainda no comando.
      - **Bertram**, um troll com uma ponte, dor nas costas e ninguém para conversar.

      ## Na geleira
      - **Gareth e Owen**, o ettin do portão. Gareth, a cabeça da esquerda, diz sim para tudo. Owen, não.
      - **Boyd**, o ogro que cozinha, e **Frostwing**, o jovem dragão branco que ele deixa na despensa para a carne não estragar.
      - **Hargrave**, o jarl. Paciente, educado e enorme. Não odeia a vila. Fala dela como quem fala de um caminho que precisa ser limpo.
    `,
  },
  feast: {
    chapter: KETTLE,
    title: '1. Uma festa de verão',
    text: prose`
      > Há flores de papel em cada viga e neve em cada peitoril. No meio do salão, uma chaleira de cobre do tamanho de um bezerro pende sobre o fogo, e a vila inteira está em volta dela, de casaco, cantando uma música sobre a colheita do feno. Uma mulher comprida e grisalha entrega quatro tigelas a vocês. “É verão”, diz ela. “Tentem fazer cara de calor.”

      Os personagens ficaram presos aqui: o passo se fechou atrás deles há três dias. Deixe cada pessoa contar aonde o seu estava indo e o que ele já queimou para se aquecer.

      ## O que pode acontecer
      - Todo mundo tem de usar uma [[Coroa de Flores de Papel|coroa de flores de papel]]. A que Neil oferece é feita de um poema de amor, e ele a quer de volta. Revele.
      - Há um concurso de quem aguenta mais tempo lá fora só de camisa. É um teste de Constituição, três vezes, CD 10, 12 e 14. O recorde é de uma cabra.
      - Victor Ashworth paga uma rodada para todos, pergunta o nome de cada forasteiro e não esquece nenhum. É o único do salão que está sem casaco aqui dentro.
      - Na hora do último verso, o do tambor, ninguém canta. Uma velha no canto, [[Plebeu|Sybil]], marca o ritmo com o pé, sozinha: três vezes, um respiro, mais uma. Depois ela também para.

      Quando alguém perguntar do tambor, ou quando a conversa esfriar, os cavalos começam a gritar. Neil entra correndo, com uma bota só: “**Lobos! No estábulo! A porta não fecha!**”

      Siga para [[2. Os lobos no estábulo]].
    `,
  },
  talk: {
    chapter: KETTLE,
    title: 'Conversa ao pé da chaleira',
    text: prose`
      Quem perguntar por aí, ou ceder um lugar perto do fogo, ouve uma destas.

      - “Todo fim de tarde, bem quando escurece, tem um som lá em cima. Comprido e grave. Minha mulher diz que é o vento. O vento não para no meio para tomar fôlego.”
      - “Evan subiu para dar uma olhada, na primavera. Bom, no que devia ter sido a primavera. Levou dois lenhadores e a minha corda boa.”
      - “Dizem que a neve também não presta para os bandidos. Mudaram-se para o lago. De trenó! E sempre com tanta lenha em cima.”
      - “Uma carga de lenha custava duas peças de prata no ano passado. Agora são duas de ouro. Victor é um santo, deixa a gente pagar depois.”
      - “Tem um troll na ponte velha. Meu avô pagou a ele com uma piada uma vez. E nem era boa.”
      - “Pergunte do tambor a Sybil. Bem alto. E fique onde ela veja a sua boca.”

      É tudo verdade, menos que Victor é um santo.
    `,
  },
  stable: {
    chapter: KETTLE,
    title: '2. Os lobos no estábulo',
    text: prose`
      > A porta do estábulo está pendurada em uma dobradiça só, e a neve entra junto com vocês. Uma mula, com o traseiro no canto, dá coices em tudo. Entre vocês e o cavalo há três vultos cinzentos, tão magros que dá para contar as costelas, e nenhum deles desvia os olhos.

      Três [[Lobo|lobos]]. Estão morrendo de fome: os veados sumiram do vale.

      ## A luta
      - Eles querem o cavalo, não gente. Só se voltam contra quem ferir um deles ou ficar no caminho.
      - Lutam juntos: lembre-se da vantagem deles quando houver um companheiro ao lado do alvo.
      - O lampião da parede sul pode ser jogado na palha. Afasta os lobos, e o dono do estábulo vai falar disso por anos.
      - Quando dois tiverem caído, o terceiro foge.

      ## Sem luta
      Um presunto da cozinha, ou 5 dias de rações, jogado na neve leva os três embora. Sabedoria (Lidar com Animais) CD 12 consegue o mesmo com menos comida e mais coragem. Dorte, ou quem entender de bichos, sabe que lobos nunca chegam tão perto, e que alguma coisa grande os empurrou montanha abaixo.

      ## A porta
      Não quebrou esta noite. Alguém tirou os pinos das dobradiças semanas atrás e os pôs de volta de qualquer jeito. Inteligência (Investigação) CD 10: um trenó passou por aqui com pressa, e o rastro, congelado debaixo da neve nova, leva à **casa redonda** atrás do estábulo. Neil fica pálido. “É onde está o tambor. **Estava.** Por favor, não digam que fui eu.”

      Siga para [[3. A casa vazia do tambor]].
    `,
  },
  drumhouse: {
    chapter: KETTLE,
    title: '3. A casa vazia do tambor',
    text: prose`
      > É uma sala redonda de madeira, com um estandarte de cada lado e um suporte no meio, para alguma coisa do tamanho de uma roda de carroça. Não há nada nele. A parede do fundo foi arrombada por fora, e pelo buraco entram neve, luar e uma risadinha maldosa.

      Um [[Mephit do gelo|mephit do gelo]] fez ninho debaixo do telhado. Sopra geada na primeira pessoa que entra, xinga todo mundo e foge pelo buraco com metade dos pontos de vida. Está sozinho, e não é valente.

      ## O que a vila escondeu
      Neil conta, ou qualquer um a quem perguntem. O tambor sumiu na noite antes da festa da primavera. Os mais velhos resolveram dizer que estava no conserto, para ninguém desanimar. Isso foi há três meses.

      ## O que dá para achar
      - No suporte há um [[Pedaço de Couro de Tambor|pedaço do couro do tambor]], cortado com tesoura e queimado. Quem fez isso queria o tambor destruído, não vendido.
      - Sabedoria (Sobrevivência) CD 10: dois trenós, pesados na saída, descendo para o **lago congelado**.
      - Inteligência (Investigação) CD 13: entre as lascas há um pedacinho de casca de bétula com uma **tora** carimbada. É a marca da lenha de Victor. Nesta vila ela está em tudo, então ainda não prova nada.
      - Se pegarem o mephit, ele troca o que sabe pela vida: “O grandão sopra, a gente dança! Todo fim de tarde! Ele disse que o tambor **já era**, e riu tanto que o teto caiu na gente.”

      Leve o grupo de volta para o fogo. Alguém ali espera há três meses que lhe perguntem. Siga para [[O que Sybil sabe]].
    `,
  },
  council: {
    chapter: KETTLE,
    title: 'O que Sybil sabe',
    text: prose`
      > A velha vira e revira o pedaço de couro. Não chora. Tira um sapato, põe o pé descalço bem firme no chão e espera. Muito longe, tão grave que as tigelas tremem antes que alguém escute, alguma coisa soa: uma nota comprida, um respiro, outra nota. “Aí está”, diz Sybil, alto demais. “É para **isso** que nós temos um tambor, seus burros.”

      ## O que ela conta
      - Não é uma festa. Nunca foi. A trompa de um gigante do gelo fez um inverno que não acabava, e Hilda Hammond o quebrou com aquele tambor.
      - O tambor tem três partes: um aro, um couro, uma baqueta. A baqueta que usam na festa é só um pau. **Hilda levou a verdadeira com ela.**
      - O couro veio de “um vizinho”. Ela nunca soube o que isso quer dizer.
      - Alguém voltou a soprar a trompa. Enquanto fizer isso todo fim de tarde, a neve fica.

      Ela ensina o ritmo. Faz todos à mesa baterem até sair certo.

      ## O que a vila oferece
      - **Edith** põe quatro garrafinhas no balcão, uma [[Poção de Cura]] para cada um, e empresta peles e dois pares de raquetes de neve. As garrafas estão ocultas no balcão do mapa.
      - A vila tem 80 po em um pote e dá tudo a quem trouxer o verão de volta.
      - **Victor** balança a cabeça, triste. Diz que o lago é morte certa, que o tambor com certeza está no fundo dele, e que paga com gosto 10 po a cada um para ficarem cortando lenha em lugar seguro. Sabedoria (Intuição) CD 13: está falando sério. Quer mesmo que eles fiquem.

      De manhã, Neil tem um trenó pronto, e a mula para puxar. Siga para [[Uma corrida no gelo]].
    `,
  },
  race: {
    chapter: LAKE,
    title: 'Uma corrida no gelo',
    text: prose`
      > O lago é tão largo que a outra margem é só um risco cinzento. O vento o varreu inteiro, e debaixo dos seus pés o gelo é preto e desce, desce, desce. A mula pisa nele como se fosse o tapete bom de alguém. Então levanta as orelhas. Atrás de vocês, dois trenós a vela saem da neve, depressa.

      Não há mapa: conte, e deixe cada um fazer alguma coisa. Quatro [[Bandido|bandidos]] em dois trenós a vela querem a mula, o trenó e o que houver em cima.

      ## A corrida
      Dura três rodadas. Em cada uma, quem conduz faz um teste de Sabedoria (Lidar com Animais) ou de Destreza, CD 12, e os outros ajudam como conseguirem imaginar. Com dois sucessos em três, o grupo escapa.
      - Uma corda entre dois paus, óleo derramado, uma magia, uma flecha na vela: uma boa ideia conta como um sucesso e dispensa quem conduz.
      - Cada falha põe um trenó ao lado, e dois bandidos pulam para cá.
      - Quem cai desliza 9 metros, com muita dignidade, e tem de ser buscado.

      ## O som
      Na última rodada, o gelo **canta**: uma rachadura comprida corre por baixo de todos. Os bandidos se jogam de barriga na mesma hora. Quem os imitar aprende a primeira regra do lago: espalhe o peso e rasteje.

      ## Depois
      Qualquer prisioneiro conta a mesma coisa: trabalham para Martha Kane, que passa o inverno em uma barcaça que congelou no meio da travessia. Buscam lenha “para um cavalheiro” e vendem metade de volta. O tambor? “Pergunte a Martha. Ela guarda aquele aro do lado da cama. Diz que é a única coisa deste lago que nunca pega geada.”

      **Todos sobem para o 2º nível.** Mostre o mapa do lago e siga para [[4. As cabanas de pesca]].
    `,
  },
  huts: {
    chapter: LAKE,
    title: '4. As cabanas de pesca',
    text: prose`
      > Três cabaninhas se erguem no gelo, com uma chaminé torta entre elas. Eram de pescadores. Agora há lenha empilhada em cada parede, um trenó carregado e quatro pessoas em volta de um fogo, discutindo se um lúcio é capaz de guardar rancor. Mais adiante, escura contra a neve, uma barcaça inteira se inclina no gelo.

      Três [[Bandido|bandidos]] e um [[Capanga|capanga]] chamado Garth. Um dos bandidos dorme na cabana ao norte.

      ## Como passar
      - **Em silêncio**: o vento cobre os passos, mas não há nada atrás do que se esconder. Destreza (Furtividade) CD 13, ou CD 10 para quem rastejar na neve cinzenta com algo branco por cima.
      - **Como convidados**: eles esperam há uma semana o trenó da aguardente. Carisma (Enganação) CD 12, e ainda ajudam a descarregar.
      - **Lutando**: Garth bate, os outros atiram de trás das cabanas. Se a luta passar de três rodadas, a barcaça recolhe a prancha, e não dá mais para surpreender Martha.

      ## O gelo
      - As três **manchas escuras** do mapa são gelo fino. Quem pisa em uma escuta. Quem fica ali um turno inteiro, ou corre, faz uma salvaguarda de Destreza CD 12 ou cai na água. Para sair: Força (Atletismo) CD 12, ou um amigo com uma corda.
      - Um golpe forte no gelo, ou qualquer magia de fogo, abre um buraco de 1,5 m de largura.
      - Os buracos de pesca são grandes o bastante para um halfling. Alguém sempre pergunta.

      ## Nas cabanas
      Peixe seco para dez pessoas, peles, um jogo de dados de osso de lúcio e 22 po debaixo de uma tábua solta. O caderno do cozinheiro diz quem vem buscar a lenha: “o homem do C., de nove em nove dias”.
    `,
  },
  den: {
    chapter: LAKE,
    title: '5. A ursa e o rapaz',
    text: prose`
      > O vento empurrou o gelo contra a margem sul em grandes placas azuis, como se alguém tivesse deixado cair um espelho. No meio delas há uma toca, e na toca alguma coisa respira. Na frente, um trenó virado. Uma voz sussurra de uma fenda estreita demais para uma pessoa: “Não gritem. **Por favor**, não gritem.”

      Uma [[Urso-polar|ursa-polar]] dorme na toca. Não tem filhotes nem planos. Só é muito grande e está com muita fome.

      A voz é de **Lucas**, um [[Bandido|bandido]] de dezenove anos, no terceiro dia dentro da fenda. Queria largar o bando e levar um trenó junto.

      ## Como tirá-lo dali
      - Em silêncio: Destreza (Furtividade) CD 12 para quem chegar perto. Ele está entalado e precisa de um puxão: Força CD 12, ou um pouco da gordura da última refeição da ursa.
      - Com comida: 10 quilos de peixe a ocupam por um bom tempo. As cabanas estão cheias.
      - Se ela acordar, primeiro fica de pé, o que leva uma rodada inteira e merece ser descrito. Não se afasta mais de 18 m da toca.
      - Ela quebra gelo fino onde pisar. Um grupo esperto pode deixar o lago ganhar esta luta.

      ## O que Lucas sabe
      - Martha dorme mal desde a trompa. Gostaria de parar, e não sabe como é que se para.
      - A popa da barcaça tem uma tábua podre, do lado norte, logo abaixo da pilha de lenha. Dá para se espremer por ali: sai dentro da cabine.
      - Ele estava lá quando foram pagos. “Um homem de mãos quentes. Apertou a de todo mundo. Quem faz isso?”

      No saco que caiu do trenó há uma [[Poção de Cura]], rações para quatro dias e um único patim.
    `,
  },
  barge: {
    chapter: LAKE,
    title: '6. A barcaça no gelo',
    text: prose`
      > Ela se chamava Boa Intenção; ainda dá para ler na popa. O gelo a ergueu um palmo e a segura ali, torta, como um dente. No convés, onde ficava o trigo, há lenha empilhada. Na janela acesa da cabine, alguém sentado remenda uma luva que só tem dois dedos.

      **Martha** é uma [[Capitão dos bandidos|capitã dos bandidos]]. Dois [[Bandido|bandidos]] estão no convés, com a única besta da tripulação.

      ## A luta
      - Martha luta na porta estreita da cabine, onde só um a alcança por vez. Quando perde metade dos pontos de vida, dá um passo para trás, abaixa a espada e diz um preço.
      - O convés está coberto de gelo: quem corre nele faz uma salvaguarda de Destreza CD 10 ou escorrega até a amurada.
      - Só o gelo segura a barcaça. Quatro golpes fortes na proa, ou um fogo grande, e ela desaba com um gemido. Todos a bordo caem, e os bandidos correm para a margem.

      ## Sem luta
      Ela conversa com quem entrar pela frente, de mãos abertas. Viu o tempo piorar a cada pagamento, e não é boba.
      - Carisma (Persuasão) CD 14, ou CD 10 para quem trouxer Lucas vivo ou contar a ela da trompa, e ela entrega o aro de graça.
      - Senão, quer 60 po, ou a mula. Não diz por que a mula.

      ## O que há aqui
      - O [[Aro do Tambor do Degelo]], no canto, ao lado da cama. Ela nunca o afundou: “Ele zumbe quando a trompa toca. Não vou jogar uma coisa **viva** em um lago.”
      - Na mesa, uma [[Carta com uma Tora no Selo|carta com uma tora no selo]]. Ela guardou para um dia de aperto.
      - No baú do convés: 80 po, duas poções de cura e as [[Botas das Terras Gélidas]] que eram do último capitão.

      Com o aro no trenó, siga para [[O preço da lenha]].
    `,
  },
  price: {
    chapter: LAKE,
    title: 'O preço da lenha',
    text: prose`
      > O Vale da Fumaça está quieto quando vocês voltam. Na frente da Chaleira de Cobre as pessoas esperam em fila, com moedas na mão, e no fim da fila Victor Ashworth escreve no livro dele. Ele vê o aro no trenó. Pousa a pena com muito cuidado, como se faz com alguma coisa que pode explodir.

      ## Desmascarar
      Não há luta aqui, a não ser que alguém insista: ele não tem guardas, só fregueses. Tem resposta para tudo. Deixe o grupo desmontar as respostas.
      - “É falsa.” A carta foi escrita com a mesma tinta verde do livro dele.
      - “Qualquer um pode usar o meu selo.” Martha, Lucas ou qualquer prisioneiro conhece as mãos dele.
      - “Eu mantive vocês aquecidos!” Edith, que contou cada tora, diz um número bem baixinho. É o que a vila pagou desde que o tambor sumiu.

      Quando tiverem duas boas razões, ou passarem em um teste de Carisma CD 13, a fila inteira se vira e olha para ele.

      ## O que será dele
      A vila pergunta aos personagens, já que foram eles que descobriram. O que disserem será feito.
      - Ele pode abrir o depósito, queimar o livro e levar lenha a cada porta até o verão. É desta que Sybil gosta.
      - Pode ser mandado embora pelo lago, a pé. Não vai longe, e todos sabem disso.
      - Pode ir junto. Não serve para nada, mas tem dois trenós e está com vergonha de verdade.

      Ele nunca soube do gigante. Quando escuta a trompa naquele fim de tarde e entende o que ela é, senta-se na neve.

      ## O que vem depois
      Sybil põe as duas mãos no aro e cantarola. Faltam duas partes. A baqueta está na **colina branca**, a um dia para o norte, com a mulher que a fez. **Todos sobem para o 3º nível.** Siga para [[O caminho da colina branca]].
    `,
  },
  whitehill: {
    chapter: BARROW,
    title: 'O caminho da colina branca',
    text: prose`
      > Não há mais rastro nenhum, só o de vocês. A mata ficou em silêncio como fica uma sala de onde alguém acabou de sair. De vez em quando um galho solta a sua neve, e todos vocês se viram.

      Um dia de viagem, sem mapa. Use uma ou duas destas.

      - **Os veados.** Quarenta deles estão de pé entre as árvores, brancos de geada, e não se mexem. Estão vivos. Quem chegar perto pode andar no meio deles e tocá-los. Se alguém bater o ritmo de Hilda, mesmo baixinho, eles sacodem a geada todos ao mesmo tempo e correm. É a primeira vez que os jogadores veem o que ele faz.
      - **O abrigo.** Evan, o caçador, dormiu aqui na primavera. Fez uma marca para cada dia em um poste, e debaixo da última há um desenho: uma pegada, com um homem deitado dentro dela para dar o tamanho.
      - **O branco.** A nevasca chega sem aviso. Sabedoria (Sobrevivência) CD 13 para achar abrigo a tempo. Quem guia mal traz todo mundo tremendo, como está em [[O frio e o tambor]].
      - **A trompa.** Eles a ouvem ao anoitecer, bem mais perto agora. A neve, que caía reta, se vira e **sobe** pelo tempo de um fôlego.

      ## A colina
      É redonda, certinha demais, e não tem neve no topo, como se alguém tivesse pousado nela uma mão quente. A porta fica do lado oeste. Está aberta. Na geada da soleira há muitas pegadas que entram, e nenhuma que sai.

      Mostre o mapa e siga para [[7. Os convidados congelados]].
    `,
  },
  guests: {
    chapter: BARROW,
    title: '7. Os convidados congelados',
    text: prose`
      > O salão é todo azul. Há um grande tambor entalhado no chão, com anéis como os de uma árvore. Ao longo das paredes erguem-se sete blocos de gelo, mais altos que um homem, e em cada um há uma sombra com os braços meio levantados. A última sombra tem o dobro do tamanho das outras. À frente de vocês, a leste, há uma porta de pedra sem maçaneta.

      Seis [[Zumbi|zumbis]] e um [[Ogro zumbi|ogro zumbi]]. Hargrave os mandou no outono para quebrar a baqueta. O túmulo os congelou onde estavam.

      ## A porta que escuta
      Acima dela está escrito: **“Bata como eu bati.”** Ela se abre com o ritmo: três batidas, um respiro, uma batida, bem alto, no tambor do chão. Essa é a parte fácil.
      - O tambor do chão tem de ser batido por **quatro mãos diferentes**, ou quatro vezes pela mesma pessoa, passando de anel em anel. Cada batida gasta uma ação.
      - **Cada batida racha um bloco de gelo**, o mais próximo. O zumbi que está nele se solta no fim da rodada.
      - O bloco do ogro só quebra com a última batida.
      - Um ritmo errado também racha um bloco, e a porta continua fechada.

      ## Com esperteza
      - Dá para cuidar dos zumbis antes, um de cada vez: um bloco quebra com 10 de dano, e quem está dentro perde o primeiro turno. Seis lutas curtas cansam, mas são justas.
      - Fogo derrete um bloco em silêncio. Água jogada em um bloco o fecha de novo por dez minutos.
      - Os corpos vão atrás de quem está batendo no tambor. Os outros podem segurá-los, e a cena é essa: um toca, os demais ganham tempo.
      - As portas ao norte e ao sul são comuns. A resposta para quase tudo está atrás da primeira.

      ## Saídas
      - Norte: [[8. A oficina de Hilda]].
      - Sul: [[9. A sala das tigelas]].
      - Leste, quando abrir: [[10. A fundadora]].
    `,
  },
  smithy: {
    chapter: BARROW,
    title: '8. A oficina de Hilda',
    text: prose`
      > Ela foi enterrada com a oficina inteira. A bigorna está ali, e o fole, e uma estante com livros que ninguém abre há muito tempo. Na forja arde um fogo. Não há lenha nele, e faz duzentos e cinquenta anos que ninguém o alimenta. Parece estar de bom humor.

      Nada aqui é hostil. É um lugar para se aquecer, pensar e fazer um descanso curto: nada do salão entra enquanto o fogo arder.

      ## O que há
      - O [[Caderno de Hilda]], na bancada. Tem o ritmo, caso alguém tenha esquecido, e um desenho muito estranho de um troll. Explica de onde veio o couro do tambor.
      - Um avental de couro com uma algibeira e 30 po dentro, moedas antigas com um rosto que ninguém conhece. A algibeira está oculta: revele a quem procurar.
      - A bigorna soa quando tocada. Quem bate nela ouve, um instante depois, a mesma nota do outro lado da parede leste. Há alguém ali, escutando.

      ## O fogo
      É de Hilda, e gosta de ferreiros, cozinheiros e de quem mais trabalhar com calor. Se alguém fizer uma gentileza para ele, como uma acha, uma canção ou uma palavra educada, ele deixa uma faísca pular para uma tocha ou uma arma. Durante a próxima hora, essa chama arde sem queimar quem a leva, não se apaga com sopro e soma 3 (1d6) de dano de fogo a cada acerto. O ogro do salão é um bom momento para ela.
    `,
  },
  bowls: {
    chapter: BARROW,
    title: '9. A sala das tigelas',
    text: prose`
      > Quatro grandes tigelas de barro, todas vazias. Há nomes em volta das bordas, riscados com prego, e ao lado de cada nome um ano. O último ano foi há cento e doze invernos. Duas velas ardem em uma mesa comprida. Alguém está sentado atrás dela, tão apagado que vocês veem a parede através, e não levanta os olhos da lista. “**Atrasados**”, diz ela.

      Um [[Espectro|espectro]]. Foi a primeira guardiã do túmulo, e ainda anota quem traz alguma coisa e quem não traz. Há cento e doze anos ninguém traz.

      ## Como se dar bem com ela
      - Quem puser algo em uma tigela é anotado e deixado em paz. Não importa o que seja, mas tem de **ter valor para quem dá**. Pergunte ao jogador por quê. A vela na frente dela cresce um pouco.
      - Quando as quatro tigelas tiverem alguma coisa, ela larga a pena, lê a lista em voz alta do primeiro nome ao último e some, sorrindo. Dali em diante, os mortos do salão perdem o primeiro turno em cada luta: alguém enfim os pôs na conta.
      - Um pedido de desculpas em nome da vila, se for sincero, vale uma tigela.

      ## Se a roubarem
      Ela grita, apaga as duas velas e ataca. Atravessa paredes e volta sempre para quem pegou alguma coisa.

      ## O baú
      45 po, uma [[Poção de Cura]] e um [[Anel do Calor]]. São presentes para Hilda. Quem pedir, recebe: “É para isso que estão aí. **Assine aqui.**”
    `,
  },
  hilda: {
    chapter: BARROW,
    title: '10. A fundadora',
    text: prose`
      > A porta de pedra afunda no chão, e é como se alguém tivesse aberto um forno. A sala do outro lado é dourada. Dois fogos ardem em bacias de pedra. Em um túmulo sem enfeite nenhum está deitada uma mulher esculpida, de mãos grandes, e na frente dele está a mesma mulher, de pé, de avental e mangas arregaçadas. Ela olha para cada um de vocês, das botas para cima. “Vocês **não** são da vila”, diz Hilda.

      Um [[Fantasma|fantasma]]. Ela não ataca quem não a atacar nem puser as mãos no túmulo sem pedir.

      ## O que ela quer saber
      Não entrega a baqueta a qualquer um. Faz três perguntas. Nenhuma resposta é errada, a não ser uma mentira: ela percebe na hora.
      - “Quem fez o barulho lá fora, e quem protegeu essa pessoa?”
      - “O que vocês vão fazer com o gigante quando o gelo quebrar?”
      - “E se não quebrar?”

      Se mentirem, ela suspira e deixa tentarem de novo, mas quem mentiu tem de pôr mais uma acha no fogo, com a mão nua: 3 (1d6) de dano de fogo.

      ## O que ela conta
      - A família de Hargrave veste o inverno como armadura. **O aço escorrega nela. O fogo, não. E, quando o tambor soa, ela racha.** Uma batida só não basta: alguém tem de manter o ritmo enquanto os outros lutam.
      - Um fogo azul arde no salão e o cura. Fogo frio, o contrário do dela. O tambor também apaga esse.
      - O couro: “Do troll, claro. Na ponte. É um amor. Não faz falta a ele, cresce de novo! **Levem alguma coisa quente.**”
      - A trompa não é má. É para uma noite por ano, para as sementes poderem dormir. Ninguém nunca contou essa parte aos gigantes.

      ## A baqueta
      A [[Baqueta de Hilda]] está sobre o túmulo. É também uma ótima **maça +1**. Quando alguém a pega, os dois fogos se curvam.

      **Todos sobem para o 4º nível.** Siga para [[A subida do passo]].
    `,
  },
  pass: {
    chapter: BRIDGE,
    title: 'A subida do passo',
    text: prose`
      > A estrada sobe ao lado de um riacho congelado, e as árvores vão ficando menores e ficam para trás, uma a uma. Aqui a neve nunca derreteu, nem nos anos bons. À noite, o céu inteiro fica verde por um tempo, sem um som, e vocês veem a própria respiração nele.

      Dois dias, sem mapa. Use uma ou duas destas.

      - **A pegada.** É comprida como uma cama, e um laguinho congelou dentro dela. Alguém patinou ali. Há marcas de duas lâminas, pequenas, e elas param bem no meio.
      - **A avalanche.** A encosta acima deles geme. Cada um escolhe: correr, Destreza CD 13, ou se esconder atrás de uma pedra, Força CD 13 para se segurar. Quem falha sofre 10 (3d6) de dano de concussão e tem de ser desenterrado. Quem tiver a ideia de bater o ritmo de Hilda **antes** de ela cair a derruba do outro lado.
      - **O mascate.** Um gnomo chamado Quentin viaja em um barril com patins, puxado por seis gansos muito ofendidos. Compra e vende coisas comuns por uma vez e meia o preço, e conhece bem Bertram: “Não **lutem** com ele. Ele cresce de novo e depois fica triste. Perguntem das costas.”
      - **O jantar.** Se já sabem que o troll gosta de coisa quente, deixe que planejem. Uma chaleira, um tempero, um ganso roubado. O que levarem lá para cima vai fazer diferença.

      ## A ponte
      No segundo fim de tarde eles chegam ao desfiladeiro. É tão fundo que o rio lá embaixo parece uma fita que alguém deixou cair. Só há uma ponte.

      Mostre o mapa e siga para [[11. A casa da alfândega]] ou direto para [[12. O pedágio]].
    `,
  },
  customs: {
    chapter: BRIDGE,
    title: '11. A casa da alfândega',
    text: prose`
      > Quando ainda havia um rei, alguém se sentava aqui com um carimbo. O telhado se foi. Acima da porta há um brasão com um ganso, ou talvez uma águia de um mau entalhador. Lá dentro, três figurinhas pontudas brincam de repartição. Uma delas ergue uma lasca de gelo. “**Documentos!**”

      Três [[Mephit do gelo|mephits do gelo]]. Acharam um carimbo, e desde então o poder lhes subiu à cabeça.

      ## Como lidar com eles
      - Deixam passar quem lhes entregar um papel qualquer, com cara séria. Carimbam dos dois lados, e na mão.
      - Carisma (Intimidação) CD 12 os manda embora: são covardes, só parecem afiados.
      - Em luta, sopram geada, todos juntos, e depois voam em círculos. Cada um estoura ao morrer: quem estiver a até 1,5 m faz uma salvaguarda de Destreza CD 10 ou sofre 4 (1d8) de dano cortante. É melhor não ficar amontoado.
      - Trabalham para Hargrave, e mal. Se um escapar, os guardas da geleira ficam sabendo que vem gente.

      ## O que sobrou do reino
      - O baú da alfândega: 55 po em moedas de seis países, uma [[Poção de Escalada]] e uma [[Poção de Cura]].
      - Uma tabela de tarifas, entalhada na parede. “Carroça: 2. Cavalo: 1. Dragão: a combinar.” Na última linha alguém acrescentou, em letras muito grandes e caprichadas: “**Uma história: grátis.**” Foi Bertram.
      - A vista. Daqui se veem a ponte, a tranca atravessada nela e umas costas muito largas enroladas em um cobertor.
    `,
  },
  toll: {
    chapter: BRIDGE,
    title: '12. O pedágio',
    text: prose`
      > No meio da ponte, o vento agarra vocês. No fim dela há uma tranca atravessada no caminho, ao lado da tranca uma tigela com umas moedas, e atrás da tigela um troll. É verde, e alto como uma porta em cima de outra porta. Tem um cobertor nos ombros. Ele pigarreia, olha para a palma da mão, onde anotou alguma coisa, e lê: “Alto. Quem. Vem. Lá.”

      **Bertram** é um [[Troll|troll]]. Poderia fazer o grupo todo em pedaços. Prefere muito não fazer, porque aí não haveria ninguém de novo.

      ## O pedágio
      Uma destas coisas, à escolha do grupo:
      - 5 po por pessoa. Ele conta duas vezes, mexendo os lábios.
      - Uma história, uma piada ou uma canção que ele não conheça. Carisma (Atuação) CD 10, e se for boa mesmo, nem role.
      - Ajuda com as costas. Ele não alcança. Tem alguma coisa **espetada** ali.

      ## Se partirem para cima dele
      - Ele luta de olhos fechados, chorando. Recupera 10 pontos de vida no começo de cada um dos seus turnos, a não ser que fogo ou ácido o tenha queimado.
      - Só joga alguém da ponte se estiver com medo de verdade. Há neve em uma saliência 6 metros abaixo: 7 (2d6) de dano de concussão e uma longa escalada.
      - Se o vencerem, o couro dele serve do mesmo jeito, mas não se conserta mais. O tambor vai durar uma batalha e só. Avise: o caderno de Hilda é claro sobre isso.

      ## Se forem gentis
      Ele fica tão surpreso que esquece o resto do texto. Convida todos para entrar, já, agora: “Eu tenho **cadeiras**.” Então escuta um balido lá de cima e cobre a cabeça com o cobertor. Siga para [[13. As cabras no rochedo]].
    `,
  },
  goats: {
    chapter: BRIDGE,
    title: '13. As cabras no rochedo',
    text: prose`
      > Três cabras estão na pedra acima da estrada, cada uma do tamanho de um pônei, e olham para baixo como um júri. A maior bate o casco. Uma pedra se solta, rola pela encosta e acerta a porta da frente do troll com um barulho que ele claramente conhece de cor.

      Três [[Cabra gigante|cabras gigantes]]. Essa briga dura há onze anos. Ninguém sabe quem começou.

      ## Por que isso importa
      Bertram não dorme por causa delas, e troll que não dorme não cresce de volta direito. “Se eu der o meu couro e **elas** vierem…” Faria qualquer coisa para ter paz com elas. Já tentou pedir desculpas. Elas comeram a carta.

      ## Fazer as pazes
      - Sabedoria (Lidar com Animais) CD 14, ou uma magia para falar com animais. Elas querem o capim da encosta sul, bem atrás da caverna dele, e acham que ele o está guardando. Ele acha que elas estão guardando a estrada.
      - Tirar a neve daquela encosta leva uma hora de pá, ou uma boa magia de fogo. Depois elas passam por todos de queixo erguido e nunca mais olham para a ponte.
      - Levar uma embora na corda só funciona com a maior. Força (Atletismo) contra o +3 dela. As outras seguem quem ganhar.
      - A luta: elas investem de cima, uma depois da outra, e tentam empurrar as pessoas do rochedo, 3 metros abaixo. Respeitam quem fica de pé, e, quando a segunda cai, fogem.

      Dorte, ou quem entender de bichos, repara que elas também estão magras. Aqui em cima, também, o inverno está levando tudo.

      Quando tudo se acalma, Bertram para na porta e escuta. “É sempre quieto **assim**?” Siga para [[14. Em casa com Bertram]].
    `,
  },
  mumble: {
    chapter: BRIDGE,
    title: '14. Em casa com Bertram',
    text: prose`
      > É quente, cheira a fumaça e cachorro molhado, e tudo é grande demais ou pequeno demais. Há quatro cadeiras em volta do fogo, de quatro tipos diferentes. Ele as juntou durante anos, para o caso de vir alguém. Tira o pó de uma com o cobertor e a oferece ao menor de vocês.

      ## As costas dele
      Entre os ombros está a ponta de uma lança, preta de geada. Um caçador de Hargrave a deixou ali na primavera, quando Bertram não quis deixá-los passar. Força CD 14 ou Sabedoria (Medicina) CD 13 a tira. Ele dá um grito só, que faz cair neve do teto, e depois gira o braço, bem devagar, e ri pela primeira vez.

      ## O couro
      Ele conhece bem o tambor: “É o **vovô!**” Tem orgulho dele. Dá o próprio couro sem pensar duas vezes, desde que:
      - ganhe antes um jantar quente, de verdade, com todo mundo à mesa;
      - ninguém use fogo enquanto o tiram;
      - possa ouvir o tambor quando estiver pronto.

      Precisa de uma faca afiada, estômago forte e mais ou menos o tempo de um corte de cabelo. Enquanto isso, ele fala do tempo. Revele o [[Couro de Troll]]. De manhã ele já tem um novo, um pouco mais rosado.

      ## O que ele sabe da geleira
      - O portão é guardado por **Gareth e Owen**, que nunca concordam. Quem os fizer discutir passa andando.
      - O cozinheiro tem medo de perder o emprego. O dragão do cozinheiro só está com frio e entediado.
      - Um primo dele carregava pedras lá. Diz que o terraço onde a trompa fica pendurada “é só gelo, até lá embaixo”.

      ## O saco
      O que ele ganhou em vinte anos: 140 po, duas poções de cura e uma [[Azagaia do Relâmpago]] que alguém deixou com pressa. Ele oferece. Não tem uso para isso, e não há lojas.

      Siga para [[O tambor novo]].
    `,
  },
  drum: {
    chapter: BRIDGE,
    title: 'O tambor novo',
    text: prose`
      > O aro está no meio da caverna, e todos vocês se ajoelham em volta. O couro é esticado por cima, ainda morno, e se aperta sozinho, como se lembrasse. O último nó segura. Ninguém diz nada. De fora, de muito acima, vem a trompa, e o fogo se encolhe.

      ## A montagem
      Deixe cada personagem fazer uma parte do trabalho, e pergunte como: esticar, amarrar, costurar, afinar. Sem testes. Alguém vai sujar as mãos, e alguém vai dar ordens.

      Então revele o [[Tambor do Degelo]] e pergunte **quem bate primeiro**. Batam o ritmo na mesa, todos juntos.

      > Três. Um respiro. Uma. Por um momento, nada acontece. Então, no desfiladeiro inteiro, de cima até embaixo, o gelo responde. A cachoeira geme, uma rachadura corre por ela como se alguém a tivesse riscado com régua, e um fiozinho de água começa a correr. É a primeira água corrente que vocês ouvem em meses.

      Bertram chora, assoa o nariz no cobertor e diz que o vovô tinha a voz mais grossa.

      ## O que ele faz
      - Qualquer um pode batê-lo com uma ação. Até o fim do próximo turno dessa pessoa, o que é feito de gelo ou está vestido dele fica mais fraco. Explique agora, para poderem planejar: **alguém bate, os outros lutam, e dá para revezar**.
      - Hargrave também o ouviu. Naquele fim de tarde, a trompa toca duas vezes.

      ## Bertram
      Ele gostaria de ir junto. Também está morrendo de medo. Se pedirem, fica na ponte e a mantém aberta para a volta. Se as coisas forem mal na última luta, pode ser ele quem aparece de repente na porta.

      **Todos sobem para o 5º nível.** Siga para [[A estrada branca]].
    `,
  },
  whiteroad: {
    chapter: GLACIER,
    title: 'A estrada branca',
    text: prose`
      > Depois da ponte, o mundo tem duas cores. A geleira está deitada entre os picos como uma coisa que dorme, e é tão grande que vocês andam na direção dela um dia inteiro e ela não chega mais perto. De repente estão na frente dela, e ela é mais alta que qualquer torre. Lá em cima há uma luz, azul e pequena, como uma estrela que desceu demais.

      Um dia, sem mapa. Use uma destas, ou duas.

      - **A fenda.** A neve cede debaixo do terceiro da fila. Salvaguarda de Destreza CD 13, ou fica pendurado sobre um nada azul. Força (Atletismo) CD 13 para quem segura a corda. Lá embaixo, no gelo, vê-se o gigante que Hilda venceu, de pé, de boca aberta. Ele é **maior** que Hargrave.
      - **A estrada de pedras.** Alguém empurrou rochas para os lados, em duas fileiras certinhas, até o passo lá embaixo. É uma estrada, e está quase pronta. Vai dar no Vale da Fumaça.
      - **A patrulha.** Dois [[Ogro|ogros]] puxam um trenó carregado de peixe congelado. Reclamam da comida, do frio e do cozinheiro. O grupo pode se esconder, assaltá-los ou simplesmente ajudar a empurrar: ogros não fazem muitas perguntas a quem empurra.
      - **A trompa de perto.** Ao anoitecer. Desta vez se sente nos dentes. Salvaguarda de Constituição CD 12, ou os dedos ficam dormentes até haver um fogo: desvantagem em tudo o que precisar deles.

      ## Dois jeitos de entrar
      - O **portão** ao pé da geleira, por onde entram os trenós: veja [[15. Gareth e Owen]].
      - Por cima, pela parede de gelo. São três testes de Força (Atletismo), CD 15, e se chega direto ao [[21. O terraço]], sem os prisioneiros, os aliados e o que eles sabem. Antes de escolherem, deixe o grupo ver que de baixo sobe fumaça de gente.
    `,
  },
  gate: {
    chapter: GLACIER,
    title: '15. Gareth e Owen',
    text: prose`
      > A caverna é alta como uma igreja. Na frente de um portão feito de árvores inteiras está sentado um gigante de duas cabeças, esquentando na fogueira uns dedos do pé do tamanho de pães. “Vem vindo alguém”, diz a cabeça da esquerda, contente. “Não”, diz a da direita, sem olhar.

      **Gareth e Owen** é um [[Ettin|ettin]]. Gareth, à esquerda, é simpático e acredita em tudo. Owen é esperto e está de mau humor. Têm um corpo só há quarenta anos, e um cobertor só.

      ## Como passar
      - **Pôr um contra o outro.** Toda pergunta serve, se precisar de resposta dos dois. Carisma (Enganação ou Persuasão) CD 13, com vantagem para uma pergunta realmente boa. “Vocês dois são irmãos?” já os ocupou por um inverno inteiro. Depois de três sucessos eles rolam no chão, e ninguém está olhando para o portão.
      - **Ser esperado.** Gareth deixa entrar quem trouxer alguma coisa para a cozinha. Owen quer saber por que são tão pequenos. “Éramos mais quando saímos” é uma resposta que ele respeita.
      - **À noite**, uma cabeça sempre dorme. Se for a vez de Owen dormir, basta uma palavra gentil.
      - **Lutar.** É a luta mais difícil antes da última. O ettin guarda o portão e não segue ninguém para fora. Fogo faz as duas cabeças concordarem por uma vez: elas recuam. Com metade dos pontos de vida, Gareth quer se render. Owen, não. Dali em diante, o ettin só ataca uma vez por turno.

      ## Se houver alarme
      O portão se fecha com estrondo, e os berserkers das celas chegam. Os lobos começam a uivar. Hargrave ouve, estica as pernas e espera: tem todo o tempo do mundo.

      O portão dá em um túnel comprido. As portas ao longo dele são só aberturas, feitas para gigantes, com bastante sombra ao rés do chão.
    `,
  },
  kennel: {
    chapter: GLACIER,
    title: '16. O canil',
    text: prose`
      > Primeiro vem o cheiro. Palha, carne velha e alguma coisa como uma noite fria. Dois lobos brancos estão deitados ali, cada um do tamanho de um cavalo, e o hálito sai da boca deles em forma de neve. Um levanta a cabeça. “**Duas pernas**”, diz, devagar, com voz de cascalho. “Não é gigante. Não é comida. Ainda não.”

      Dois [[Lobo invernal|lobos invernais]]. Falam, pensam e estão morrendo de tédio. Há uma corrente na parede, mas faz muito tempo que ninguém se atreve a pô-la neles.

      ## Conversar
      Eles servem a Hargrave porque ele lhes prometeu o vale: veados, ovelhas e nenhum caçador mais. Não confiam nele. Ninguém vê um veado há meses.
      - Contem que os veados estão **congelados** na mata, todos eles, e os dois se olham por um bom tempo. Sem teste nenhum, saem naquela noite, “para ver”. Se for verdade, e é, não voltam.
      - Carisma (Persuasão) CD 15 para qualquer outra boa razão. Gostam de franqueza e desprezam bajulação.
      - Querem algo em troca: que nenhum caçador do Vale da Fumaça levante um arco contra eles no primeiro ano. Evan pode prometer, se estiver ali.

      ## Lutar
      Eles sopram geada em cone, os dois na mesma rodada, e depois mordem quem caiu. São rápidos, trabalham juntos, e só têm medo de fogo. A passagem estreita ao sul é o melhor lugar para recebê-los, um de cada vez. O barulho traz o mephit do gelo do túnel, que só assiste e guincha.

      ## Na palha
      Uma algibeira com 35 po e a coleira de um cão pastor, com um nome. Os lobos dizem que não o comeram. “É o pequeno que **foi embora**. A gente deixou.”
    `,
  },
  kitchen: {
    chapter: GLACIER,
    title: '17. A cozinha',
    text: prose`
      > Há uma panela em cima de um foguinho triste, e daria para tomar banho nela. Um ogro de avental mexe, prova e geme. Ao lado dele, em uma corrente, está um jovem dragão branco, pouco maior que um cachorro grande, soprando meio boi com os olhos semicerrados. “**Mais**”, diz o ogro. O dragão revira os olhos e sopra.

      **Boyd** é um [[Ogro|ogro]], e **Frostwing** é um [[Filhote de dragão branco|filhote de dragão branco]].

      ## O cozinheiro
      Hargrave devolveu a sopa três dias seguidos. O último cozinheiro acabou dentro da sopa. Boyd precisa muito mais de ajuda que de briga.
      - Quem melhorar a sopa ganha um amigo. Sabedoria ou Inteligência CD 13, com vantagem para quem cozinha, e com qualquer tempero dá certo sem rolar: ele só usou sal até hoje, e achava que era neve.
      - Agradecido, conta como é o salão: onde arde o fogo azul, onde os pilares estão rachados, e que o jarl detesta quando alguém anda **debaixo** das mesas.
      - A sopa sobe para Hargrave. O que vai dentro dela é com o grupo. Um sonífero forte, ou meio saco de tempero, lhe dá desvantagem nas jogadas de ataque na primeira rodada da última luta.

      ## O dragão
      Está na corrente desde que saiu do ovo e nunca voou. A chave está no cinto do ogro; Destreza (Prestidigitação) CD 13, ou Força CD 17 para a corrente. Solto, olha para eles por um momento, sopra neve na cara de alguém, o que é um elogio, e dispara pelo buraco da fumaça. No pior momento da última luta, uma pequena sombra branca pode morder a orelha de um gigante.

      ## Se lutarem
      Boyd vira a panela: salvaguarda de Destreza CD 13 para todos a até 3 m, ou 7 (2d6) de dano de fogo. Frostwing sopra em quem o cozinheiro apontar, mas sem entusiasmo.

      ## O que há aqui
      Uma [[Colher de Sopa de Gigante]], uma [[Poção de Resistência|poção de resistência ao frio]] que ele pensa que é vinagre, e duas luvas de couro com que ele tira a panela do fogo, embora ela pese tanto quanto um boi. São [[Manoplas da Força do Ogro]]. Estão na mesa como “luvas de forno”.
    `,
  },
  cells: {
    chapter: GLACIER,
    title: '18. Os prisioneiros',
    text: prose`
      > Alguém conta uma história atrás das grades, a da cabra que ganhou o concurso, e conta mal de propósito, para os outros corrigirem. Dois homens enormes, vestidos de pele de urso, estão sentados na frente, a uma mesinha, e fingem que não escutam. Um deles já tem um sorriso na barba.

      Dois [[Berserker|berserkers]] do extremo norte, que juraram servir a Hargrave. Atrás das grades estão **Evan**, o caçador, e dois lenhadores, Tilda e John. Eles cortam degraus no gelo para ele, descendo na direção do vale.

      ## Os guardas
      - Juraram servir “até o inverno acabar”. Acharam que era um jeito de dizer “para sempre”. Quando ouvem ou veem o [[Tambor do Degelo]], ficam pensativos.
      - Dá para desafiá-los. Aceitam luta livre, bebida ou quem pisca primeiro, um contra um: uma disputa de Força, Constituição ou Carisma, contra +3. Quem ganha recebe a chave e um tapa nas costas que custa 1 ponto de vida.
      - Em combate, atacam sem se proteger, rindo. É mais fácil acertá-los que pará-los.
      - Na mesa deles há duas poções de cura, que usam de peso para o copo de dados.

      ## Os prisioneiros
      - Estão magros, cansados, e conseguem andar. Se alguém lhes mostrar a saída, chegam à ponte sozinhos. Bertram tem cadeiras.
      - **Evan** viu como a trompa é soprada: sempre no terraço, sempre ao anoitecer, e o gigante precisa tomar muito fôlego para isso. “Nessa hora ele não vê nada nem escuta nada.”
      - **Tilda** cortou gelo por meses e o conhece. Os pilares do salão não se apoiam em nada. “Se esse tambor faz o que vocês dizem, não fiquem do lado de um. **Deixem ele ficar.**”
      - Perguntam da vila. Quem estiver com o poema de amor da coroa de Neil pode enfim entregá-lo à pessoa certa: é para John.
    `,
  },
  mammoth: {
    chapter: GLACIER,
    title: '19. O mamute',
    text: prose`
      > Primeiro vocês pensam que é um morro, com neve em cima. Então o morro solta o ar. Um olho se abre, pequeno e castanho no meio das rugas, e olha para vocês sem esperança nenhuma. Alguém pintou uma estrada no lado dele, em azul, e no fim da estrada uma vila.

      Um jovem [[Mamute|mamute]]. Hargrave quer descer o vale montado nele quando a estrada estiver pronta.

      ## Fazer amizade
      - Ele odeia cheiro de gigante, voz alta e a cor azul. Adora feno, mãos quentes e, pelo que se descobre, **tambores**. Quando alguém bate o ritmo, bem baixinho, ele balança junto.
      - Sabedoria (Lidar com Animais) CD 13. Quem lhe der comida, ou lavar a tinta, tem vantagem.
      - Se falharem, ele não ataca. Só vira as costas, e são muitas costas.
      - A cerca é de troncos inteiros. Um mamute decidido nem a percebe.

      ## Para que serve um mamute
      Quando ele confiar no grupo, deixe que escolham **uma** coisa:
      - ele arrebenta o portão grande, espalha os guardas e leva os prisioneiros para casa nas costas;
      - ele sobe com eles a escada dos gigantes e derruba a porta do salão. Na primeira rodada, Hargrave tem de lidar com ele e não ataca mais ninguém. Depois ele está ferido e foge, e ninguém pode culpá-lo.

      ## A escada
      Depois da última curva há degraus, cada um da altura de uma mesa. Lá em cima é claro, azul e completamente silencioso. O grupo ainda pode fazer um descanso curto aqui, na palha do mamute: é o lugar mais quente da geleira, e ninguém entra aqui de bom grado.

      Mostre o mapa do salão e siga para [[20. O salão do jarl]].
    `,
  },
  hall: {
    chapter: HALL,
    title: '20. O salão do jarl',
    text: prose`
      > Tudo aqui foi feito para outra pessoa. As mesas são altas como telhados, os pratos são grandes como escudos, e entre pilares de gelo transparente um tapete azul vai tão longe que o fim dele se perde na luz. Ali está ele. Conserta uma correia da bota, como qualquer um faria à noite. “Entrem”, diz Hargrave. “Fechem a porta, sim? Estão deixando entrar calor.”

      [[Hargrave]] e dois [[Mephit do gelo|mephits do gelo]], que lhe abanam a barba.

      ## O que ele diz
      É educado e não tem pressa. Conversa enquanto achar graça: ainda não anoiteceu.
      - “Não tenho nada contra a vila de vocês. É só que ela está **na estrada**.”
      - “Meu avô me falava de uma mulher com um tambor. Sempre pensei que ele a tivesse inventado, de vergonha.”
      - Oferece a eles um lugar à mesa, de verdade: o vale será dele, e alguém precisa saber onde está a boa lenha.

      Use esse tempo para cada um achar a sua posição. Ele não aceita nenhuma paz em que a primavera volte: com Carisma só se compram minutos, CD 14 para cada um.

      ## O lugar
      - **As mesas** têm 3 m de altura. Uma pessoa anda em pé debaixo delas, e ele tem de se abaixar. Quem está debaixo de uma tem três quartos de cobertura contra ele.
      - **Os pilares** também dão cobertura, e estão cheios de rachaduras.
      - **O fogo azul** dá luz, não calor. Cura Hargrave, e quem o toca sofre 11 (2d10) de dano de frio. Um balde de água não adianta. O tambor, sim, e a faísca de Hilda também.
      - **O trono** fica na frente do lado aberto do salão. Atrás dele estão a neve, o abismo e [[21. O terraço]].

      Quando alguém atacar, pegar algo dos baús dele ou bater o tambor, siga para [[A luta com Hargrave]].
    `,
  },
  terrace: {
    chapter: HALL,
    title: '21. O terraço',
    text: prose`
      > Vocês saem de entre dois pilares, e o vale inteiro está aos seus pés. Em algum lugar lá embaixo, minúsculos, um fio de fumaça ao lado do outro. Em uma armação de madeira velha está pendurada uma trompa, mais comprida que vocês, amarela como um dente antigo, e ela zumbe bem baixinho, como se alguém tivesse acabado de largá-la.

      A [[Trompa do Inverno]] fica aqui. Ninguém a guarda. Hargrave acha que ninguém pequeno chegaria tão longe.

      ## Se chegarem aqui primeiro
      - A trompa é pesada: 4 quilos que parecem 40 para quem a quiser para si. Quem só quer se livrar dela a levanta com uma mão.
      - Não quebra. Nem com machado, nem com fogo. Se cair no abismo, fica lá embaixo esperando, e um dia alguém a encontra.
      - Se a levarem, Hargrave percebe na hora, fica de pé, e a luta começa aqui. Ele não consegue usar a trompa fora da armação, mas faz de tudo para tê-la de volta: tem desvantagem nos ataques contra todos, menos contra quem a carrega.

      ## A borda
      O terraço é só gelo, até lá embaixo. Os 3 metros de fora se partem na sexta batida do tambor: veja [[A luta com Hargrave]]. Quem estiver ali faz uma salvaguarda de Destreza CD 13, ou fica pendurado na borda pelas mãos.

      ## Se vierem pela parede
      Daqui se vê o salão por trás do trono. Hargrave está sentado de costas para eles. Têm uma rodada inteira antes que alguém perceba, e é isso que a escalada vale.
    `,
  },
  fight: {
    chapter: HALL,
    title: 'A luta com Hargrave',
    text: prose`
      Abra a ficha de [[Hargrave]] e deixe esta página ao lado. O aço escorrega nele até o tambor soar: diga isso quando o primeiro golpe acertar. “É como bater no lago.”

      ## Como ele luta
      - Na primeira rodada ele se levanta, o que demora um pouco, e chuta para longe quem estiver mais perto. Ainda está sorrindo.
      - Vai atrás de quem está com o tambor assim que entende o que é aquilo. Os outros têm de ficar no caminho.
      - Se dois ou mais estiverem juntos, vai a passos largos até a trompa e a sopra. Não consegue fazer isso duas vezes seguidas.
      - Nunca entra debaixo de uma mesa. Seria uma vergonha, e ele bateria a cabeça.

      ## O gelo conta as batidas
      Conte em voz alta cada vez que alguém bater o ritmo neste salão.
      - **Na 2ª**, o fogo azul se apaga com um chiado. Hargrave não recupera mais pontos de vida. Para de sorrir.
      - **Na 4ª**, dois pilares quebram, à sua escolha. Todos a até 3 m fazem uma salvaguarda de Destreza CD 13 ou sofrem 14 (4d6) de dano de concussão. Um gigante ao lado de um pilar não tem direito à salvaguarda.
      - **Na 6ª**, a borda de fora do terraço cai no vale. Se ele estiver ali, vai junto e se segura com uma mão. O que acontece depois é com o grupo.

      ## Com metade dos pontos de vida
      > O gelo cai dos ombros dele em placas. Debaixo há um homem velho, enorme e cinzento, com os braços arrepiados. Ele olha para eles como se nunca tivesse visto nada parecido. “É isto”, diz, “que vocês chamam de **frio**?”

      Daqui em diante dá para falar com ele de novo. Está envergonhado, com raiva, e pela primeira vez na vida está com frio.
      - Quem lhe der alguma coisa quente, um cobertor ou uma tigela de sopa, e contar para que a trompa foi feita, pode acabar a luta com um teste de Carisma CD 15. As palavras debaixo da geada ajudam: CD 12.
      - Senão, ele luta até o fim, sem plano e com as duas mãos.

      ## Se tudo der errado
      - Hargrave não mata quem cai. Manda pôr no gelo, “para depois”. Evan, o dragão ou Bertram podem tirá-los dali, e então é uma noite mais tarde e a estrada está pronta.
      - O tambor pode cair, ser chutado para longe e apanhado por qualquer um. Não quebra: é um troll.

      Quando acabar, siga para [[O degelo]].
    `,
  },
  thaw: {
    chapter: HALL,
    title: 'O degelo',
    text: prose`
      > Anoitece, e ninguém sopra a trompa. Mesmo assim, vocês esperam. A primeira coisa que chega no lugar dela é uma gota. Cai da beira do telhado nas costas da mão de alguém. Depois, uma segunda. Depois a geleira inteira começa a falar.

      ## A trompa
      Alguém tem de decidir o que será dela. “Uma noite por ano. Não mais.”
      - Pode ficar na casa do tambor, de frente para ele. Sybil acha que os dois deviam se acostumar um com o outro.
      - Bertram cuidaria dela. Nunca esquece nada, e por ele ninguém passa.
      - Se Hargrave estiver vivo e com vergonha, pode ficar com ela, para aquela única noite. É um risco. É também a única coisa que nunca foi tentada.

      ## O tesouro
      - 3.000 po em dois baús, quase tudo de lugares que não existem mais.
      - Um par de [[Braçadeiras da Defesa]], uma [[Pérola do Poder]], uma [[Corda da Escalada]] e duas poções de cura.

      ## Na vila
      > Vocês ouvem o Vale da Fumaça antes de ver: as calhas, o riacho, os cachorros. A rua é uma poça só. Na frente da Chaleira de Cobre estão todos sem casaco, olhando para o chão, e ninguém tem coragem de pisar ali. Tem alguma coisa crescendo. É pequena, verde e bem comum.

      - **Sybil** bate o degelo pela septuagésima segunda vez, e entrega a baqueta a um dos personagens antes da última batida.
      - **Edith** deixa apagar o fogo debaixo da chaleira. Ele estava aceso havia onze meses. Ela olha para as cinzas e diz: “Bom.”
      - **Neil** recebe o poema de volta, ou não precisa mais dele.
      - Se **Victor** ainda estiver por ali, plantou uma árvore. É bem pequena. Ele a rega todo dia, e não deixa ninguém ajudar.
      - Festejam o verão de novo, com duas semanas de atraso e flores de verdade. A cabra ganha.

      Dê a cada pessoa um momento para contar o que o seu personagem faz na primeira noite quente.
    `,
  },
  after: {
    chapter: HALL,
    title: 'Se a campanha continuar',
    text: prose`
      Os personagens são heróis de 5º nível, e um vale inteiro está descongelando. Todo tipo de coisa aparece.

      - **O que havia debaixo da neve.** Há uma torre no lago, onde ninguém nunca viu torre nenhuma. A água baixa um degrau por dia, e no primeiro deles há uma luz.
      - **O gigante mais velho.** O que Hilda congelou está de pé na fenda, e o gelo em volta dele vai ficando mais fino. Teve trezentos anos para pensar nela.
      - **A primeira carta.** Teo ainda tem onze que não puderam ser entregues. Uma delas é para “quem bate o tambor no Vale da Fumaça” e foi enviada há cem anos. Cheira a mar.
      - **Alguém que comprou o inverno.** Victor só pagou pelo tambor. Mas alguém contou a Hargrave onde cavar para achar a trompa, e pagou com moedas que têm um rosto que ninguém conhece. O mesmo da algibeira de Hilda.
      - **Uma montanha seca.** Depois do passo, a dez dias para o sul, sobe fumaça do **Monte Cinza**. É o começo de “O Dragão do Monte Cinza”, outra campanha pronta. Ela foi feita para o 1º nível, então dobre o número de inimigos.
    `,
  },
};

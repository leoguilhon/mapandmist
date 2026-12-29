import type { PageText } from '../in-each-language.js';
import { prose } from '../prose.js';
import type { PageId } from './pages.en.js';

const BEFORE = 'Antes de jogar';
const VILLAGE = '1. A noite da última tora';
const STONES = '2. As pedras e a ursa-coruja';
const RAVINE = '3. A ravina das teias';
const COURT = '4. A corte afogada';
const HOUSE = '5. A casa de Mãe Espinheira';
const TREE = '6. O coração da mata';

export const PAGES: Readonly<Record<PageId, PageText>> = {
  story: {
    chapter: BEFORE,
    title: 'A história em uma página',
    text: prose`
      Há muito, muito tempo, uma bruxa pequena e faminta bateu à beira da **Mata Velha**. A árvore mais antiga dali, um carvalho que todo mundo chama de **Avô**, deixou que ela entrasse. Pediu três promessas, e a senhora da corte élfica mandou gravá-las em pedra: só leve o que uma mão tiver dado, não fira o hóspede que comeu do seu pão, responda ao nome com que chegou.

      Ela cumpriu tudo à risca, e é esse o problema. **Mãe Espinheira** nunca roubou nada. Ela vende: um jantar, uma cama, a saída da mata. O preço são sempre anos. Há duzentos anos, pediu aos elfos, com muita educação, que prometessem deixar as portas abertas na noite do solstício. Eles prometeram. Depois ela convenceu o rio a aparecer.

      Na primavera passada, **Cotovia**, a filha de um lenhador, ficou três dias perdida na mata. O pai, **Germano Toral**, encontrou uma velhinha gentil que se ofereceu para ajudar. Ela lhe deu um espinho negro do tamanho de uma espada e pediu que o martelasse na árvore mais velha que achasse. Ele martelou. Uma mão deu, então ela pôde levar: desde aquele dia, os oitocentos anos do Avô pingam nos potes dela. Os caminhos vão para onde ela quer. As árvores andam.

      Mas a árvore está empurrando o espinho para fora, e só uma mão do mesmo sangue consegue cravar o último dedo. Mãe Espinheira mandou chamar Cotovia. Quando o coração do Avô parar, a mata inteira será dela, e a mata já começou a andar na direção do vale.

      ## O caminho dos heróis
      - Eles defendem a vila de **Último Toco** na noite em que as árvores vêm buscar Cotovia.
      - Encontram a passagem por um círculo de pedras, vigiado por uma ursa-coruja com dor.
      - Atravessam a ravina das aranhas pelas pontes dos elfos.
      - Descobrem o nome antigo da bruxa em uma corte que se afogou e continua dançando.
      - Sentam-se para jantar com Mãe Espinheira, ou entram pela despensa.
      - Arrancam o espinho do coração da árvore mais velha.
    `,
  },
  running: {
    chapter: BEFORE,
    title: 'Como conduzir a campanha',
    text: prose`
      Foi feita para **quatro personagens, do 1º ao 5º nível**, e leva de sete a dez sessões. Cada capítulo tem um mapa, e há uma página para cada trecho de mata entre eles.

      ## Preparação
      - Em **Personagens** há quatro prontos para jogar, todos feitos para esta história. Cada pessoa escolhe um ao entrar, ou traz o seu.
      - Em **Mapas** estão os seis mapas, com as criaturas e os tesouros no lugar. A névoa cobre o que ainda não foi explorado: revele cada parte quando o grupo chegar. Quem estiver ao lado de algo pode pegar, com as moedas que houver. O grupo abre os baús que alcançar e vê de uma vez o que há dentro. O que está com alguém ou guardado está oculto: revele quando acharem.
      - Algumas criaturas também estão ocultas. Cada página diz quando revelar.
      - Os pinos com número abrem estas páginas. Só você os vê.

      ## Subir de nível
      Não conte pontos de experiência. Todos sobem de nível:
      - quando saem da vila (2º);
      - quando as pedras deixam o grupo passar (3º);
      - quando saem da ravina (4º);
      - quando saem da corte afogada (5º).

      ## Mais ou menos gente
      - Com três, tire uma criatura comum de cada luta. Mãe Espinheira tem 100 pontos de vida e uma raiz a menos.
      - Com cinco, acrescente uma. Mãe Espinheira tem 150 pontos de vida e uma raiz a mais.

      ## Astúcia antes da força
      Mãe Espinheira é demais para quem só chega perto e bate. O grupo vence com o que aprendeu no caminho: as três promessas, o nome dela, como o espinho entrou e o que a trompa faz. Se as pessoas esquecerem alguma coisa, deixe que os personagens lembrem.

      ## Descansos
      Cada capítulo é mais ou menos um dia: um descanso curto no meio e um longo no fim. Em cada um há um lugar seguro, e a página diz qual.
    `,
  },
  people: {
    chapter: BEFORE,
    title: 'Quem é quem',
    text: prose`
      ## Em Último Toco
      - **Odila Migalha**, dona da taverna O Machado Cego. Sessenta anos, redonda e sem pressa. Primeiro dá comida, depois faz perguntas. Tricota desde a primavera e não sabe dizer por quê.
      - **Germano Toral**, mestre dos lenhadores. É o homem mais forte do vale e não dorme desde abril. Ele sabe o que fez. Não contou a ninguém.
      - **Cotovia**, a filha dele, vinte anos. Engraçada, teimosa, boa de escalada. Desde que se perdeu, cantarola baixinho, bem devagar, e não percebe.
      - **Jovem Neco**, que tinha vinte e dois anos na semana passada e agora tem setenta. Ainda sobe nas mesas, e dói.

      ## Na Mata Velha
      - **Barnabé**, um lenhador em cima de um pinheiro. Acha que está lá há uma hora.
      - **Faelin**, um elfo de vigia na plataforma alta. Espera que venham rendê-lo, e está duzentos anos atrasado para o jantar.
      - **Teca**, que saiu para buscar lenha no verão, e um **mascate** que vende para qualquer um.
      - **Dama Silvaine**, que deu o último baile da corte élfica e não deixou que acabasse.
      - **Amarílis**, a dríade do Avô. Disse não a Mãe Espinheira.
      - **O Avô**, a árvore mais velha. Ele dorme, e a mata inteira escuta a respiração dele.

      ## Na casa da fumaça
      - **Mãe Espinheira**, uma bruxa. Avental limpo, bons modos, letra linda. Tem orgulho de nunca ter quebrado uma promessa. Já se chamou **Urtiguinha** e prefere que ninguém saiba.
      - **Fuligem**, o gato dela. Ele não fala. Ele faz que sim com a cabeça.
    `,
  },
  forest: {
    chapter: BEFORE,
    title: 'Como a Mata Velha se comporta',
    text: prose`
      A Mata Velha não é má. Está dormindo, e outra pessoa está dando as ordens. Use estas regras em todos os trechos de estrada.

      ## Os caminhos
      Os caminhos mudam de lugar quando ninguém está olhando. Um caminho com alguma coisa ao longo dele fica onde está: um fio, uma fileira de lanternas, uma pessoa que vigia. É para isso que serve a [[Novelo de Lã Vermelha|lã vermelha]] de Odila. Se as pessoas disserem que vão desenrolando o fio, anote. No fim, isso conta.

      ## O tempo
      Um dia lá dentro pode ser uma hora aqui fora, ou uma semana. Use para causar estranheza, nunca como castigo: quando o grupo sair, passou o tempo de que a história precisa.

      ## Os anos
      Quem come à mesa de Mãe Espinheira paga **dezesseis anos por colherada**. Os anos só mudam a aparência e o barulho dos joelhos; nenhum número da ficha muda. Eles ficam em um pote com o nome da pessoa e voltam para o dono quando alguém abre a tampa.

      ## O fogo e o machado
      O fogo assusta a mata, e ela lembra quem acendeu. Uma fogueira em chão limpo não tem problema. Uma árvore em chamas atrai 1d4 [[Arbusto desperto|arbustos despertos]] antes de passar uma hora, com musgo molhado e más intenções.

      ## O coração
      > Vocês sentem na sola dos pés antes de ouvir: uma batida, grave, vinda lá do fundo. Esperam pela próxima. Ela não tem pressa.

      É o Avô. Na vila, há uma batida para cada respiração. Avise as pessoas cada vez que ficar mais lento: nas pedras, duas respirações; na ravina, cinco; na corte, dez. Ninguém precisa explicar o que acontece se parar.
    `,
  },
  feast: {
    chapter: VILLAGE,
    title: '1. A festa da última tora',
    text: prose`
      > A estrada termina em uma paliçada, e hoje o portão está escancarado. Lá dentro há uma fogueira do tamanho de uma casa, duas mesas compridas e cheiro de torta de cebola. No meio de tudo, em cima de cavaletes, há uma tora enfeitada com fitas, como uma noiva. Uma mulher redonda põe uma caneca na mão de vocês antes que alguém diga uma palavra. “Forasteiros! Na **Noite da Tora**! Isso dá sorte. Sentem. Comam. Depois a gente põe vocês para trabalhar.”

      Uma vez por ano, Último Toco serra a última tora da estação, queima e deixa o portão aberto para quem vier. Os fundadores juraram nunca cortar além do último toco. A floresta também nunca passou dele.

      Deixe cada pessoa contar como é o seu personagem, e por que está no fim da estrada nesta noite.

      ## O que pode acontecer
      - **A serra grande** é para dois. As duplas disputam quem corta um tronco primeiro: Força (Atletismo) contra um bônus de +3, melhor de três. Quem ganha leva uma coroa de folhas e a primeira fatia da torta.
      - As crianças tiram a sorte com uma cantiga. Leia quando alguém prestar atenção.
      - [[Plebeu|Cotovia]] tira alguém para dançar. Dança bem, mas sempre meia batida atrasada, como se seguisse outra música.
      - [[Plebeu|Germano]] está sentado de costas para a floresta. É o mestre dos lenhadores e devia começar a serrar. Diz que está com dor no ombro.

      > “Uma é a mão que te deu, duas é o pão que partiu, três é o nome que trouxe, e fora a raposa que fugiu!”

      ## A última tora
      O primeiro puxão é sempre de um forasteiro. Quando o grupo quiser, dois deles pegam na serra.

      > A lâmina entra, e a tora sangra. A seiva escorre pelos cavaletes, grossa e vermelha. A rabeca para. No silêncio, todos escutam, vinda de baixo do chão: uma batida lenta. Depois outra. As fitas da tora estão se mexendo, e não há vento.

      Alguém grita no portão. Siga para [[2. As árvores chegam]].
    `,
  },
  talk: {
    chapter: VILLAGE,
    title: 'O que se diz em volta da fogueira',
    text: prose`
      Quem perguntar por aí, ou passar a torta de cebola, ouve uma destas.

      - “O último toco mudou de lugar. No outono passado eu almocei sentado nele, do lado de cá do riacho. Agora ele está do lado de lá. Então, onde foi que a gente cortou essa tora?”
      - “Barnabé foi procurar o machado bom dele há dois dias. Disse que não estava preocupado. Disse isso há dois dias.”
      - “O Jovem Neco voltou. Não fique olhando quando encontrar com ele. E não chame de Velho Neco, que ele chora.”
      - “Cotovia ficou três dias perdida na primavera. Germano entrou lá com um martelo e trouxe a menina antes do jantar. Um **martelo**. Quem procura a filha com um martelo?”
      - “Tem fumaça na mata, umas noites. De chaminé, eu acho. Ninguém mora lá. Tem cheiro de bolo.”
      - “Minha avó conhecia a cantiga de tirar a sorte. A avó dela também. Ela dizia que não é para sortear, é para lembrar. Do quê, ela não lembrava.”

      É tudo verdade. A tora foi cortada cem passos além de onde ficava o último toco. Ninguém percebeu, porque a floresta tinha se mexido.

      ## Se alguém perguntar da cantiga
      Inteligência (História) ou Carisma (Atuação) CD 12: ela é mais velha que a vila e tem uma melodia que os elfos usavam em juramentos. Não é uma brincadeira. É um contrato, gasto de tanto passar de boca em boca.
    `,
  },
  trees: {
    chapter: VILLAGE,
    title: '2. As árvores chegam',
    text: prose`
      > Do lado de fora do portão, onde há uma hora havia um campo de tocos, há uma floresta. Dá para ver como ela faz: quando uma nuvem cobre a lua, está a trinta passos. Quando a lua volta, está a vinte.

      Revele os quatro [[Arbusto desperto|arbustos despertos]]. A vila inteira está correndo, e as crianças estão debaixo das mesas.

      ## A luta, em ondas
      - **Primeiro**, os arbustos entram correndo como cachorros. Vão atrás das tochas e da fogueira e jogam terra em cima. Só arranham quem estiver no caminho.
      - **Na segunda rodada**, uma [[Raiz Espinheira|raiz espinheira]] rompe o chão ao lado das mesas e agarra o serrador. Quando for cortada, ou duas rodadas depois, a outra brota ao lado de Cotovia. Segura a moça pelo pulso, com delicadeza, e puxa na direção do portão.
      - **Na quarta rodada**, chega a [[Árvore desperta|árvore desperta]]. Anda devagar e não olha para ninguém. Para no meio do portão e começa a criar raízes. Se ainda estiver ali depois de três rodadas, o portão nunca mais fecha.

      ## A vila ajuda
      Uma vez por rodada, uma pessoa da mesa escolhe o que os aldeões fazem: jogar tochas em uma planta (1d6 de dano de fogo, sem rolar), puxar alguém de uma raiz (escapa com vantagem) ou segurar uma corda.

      ## Como se livrar da árvore
      - **Cordas.** Duas pessoas passam uma corda em volta dela, e então todo mundo puxa: Força (Atletismo) CD 13, com vantagem por causa dos aldeões. Com dois sucessos, ela cai para fora.
      - **Fogo.** Com metade dos pontos de vida, ela dá meia-volta e vai embora, soltando fumaça.
      - **A tora.** Ela veio buscar o que está em cima dos cavaletes. Se alguém arrastar a tora até ela, a árvore a pega no colo como uma criança, fica um momento parada e vai embora. O resto vai atrás.
      - **O portão** fica aberto em toda Noite da Tora há noventa anos, e as dobradiças gostam assim. Força CD 15 para fechar, com vantagem para quem se lembrar da manteiga em cima da mesa.

      ## A carta
      > Há um papel amarrado em um galho, com barbante e um laço caprichado. A letra é linda. “Prezado Germano, está ficando frouxo. Mande-me a mão que cravou, ou a mais parecida com ela, antes da lua nova. Do contrário, iremos todos jantar aí. Com estima, M. E.”

      Germano lê, não diz nada e vai para casa. Cotovia fica olhando. Se as árvores vencerem, ninguém morre: elas levam a tora, derrubam a paliçada e deixam a carta em cima da mesa.
    `,
  },
  ned: {
    chapter: VILLAGE,
    title: '3. O Jovem Neco',
    text: prose`
      > Um velho está sentado à janela com uma manta nos joelhos. A calça ficou curta e a camisa ficou larga. Quando vê vocês, ele se levanta de um pulo, se arrepende e segura na mesa. “Vocês foram lá e lutaram com elas! Eu também teria ido. Sou o corredor mais rápido de Último Toco. **Era**. Na terça-feira.”

      [[Plebeu|Neco]] entrou na mata às sete da manhã, com vinte e dois anos, para procurar um freixo reto que desse um bom cabo. Saiu às quatro da tarde. Conta tudo com gosto, porque mais ninguém tem coragem de perguntar.

      ## O que ele conta
      - O caminho ia para onde queria, e queria ir para uma casa. Ela tem um jardim sem uma única erva daninha e fumaça na chaminé.
      - Uma velhinha simpática tinha posto a mesa **para um**. Sabia o nome dele. Foi a melhor sopa da vida. Ele tomou três colheradas. Aí viu a própria mão.
      - “Ela nem encostou em mim. Eu perguntei se ela ia me comer, e ela ficou **ofendida**. Disse que quem come do pão dela não sofre mal nenhum por mão dela. Ela só cobra.”
      - Ela escreveu alguma coisa em um rótulo, amarrou em um pote e pôs em uma prateleira, com os outros. Havia muitos outros.
      - O gato o acompanhou até a porta. Fez que sim com a cabeça.

      ## O que ele pode dar
      [[Almoço do Jovem Neco|O almoço dele]] ainda está na mesa, embrulhado no pano. Ele não tem coragem de comer. “Levem. Se tiverem que se sentar lá, comam **isto**.” É um bom conselho, melhor do que ele imagina: página [[21. O jantar está servido]].

      ## O que ele pede
      Que tragam o pote dele de volta. Se rirem dele, ele ri também, um instante atrasado. Se alguém perguntar o que faria com quarenta e oito anos, responde que estava pensando em ir falar com a moça que vende velas.
    `,
  },
  bench: {
    chapter: VILLAGE,
    title: '4. O martelo na bancada',
    text: prose`
      > A casa de Germano Toral é a mais arrumada da vila. Cada ferramenta tem o seu prego, com o contorno desenhado na parede atrás dela. Um dos contornos está vazio: um martelo grande. Em cima da bancada há uma coisa pesada, debaixo de um pano.

      Germano está de pé diante da lareira apagada. Cotovia está lá em cima, ou finge que está. A porta não está trancada, e ele não se vira.

      ## O que há para achar
      - Debaixo do pano está o [[Martelo de Germano]]. Revele. Inteligência (Natureza) CD 12: as farpas negras no ferro não vêm de nenhuma árvore do vale.
      - Uma farpa dentro da mão pulsa, no mesmo ritmo do som que vem de baixo do chão.
      - Na parede, a lápis, estão a altura de Cotovia em cada aniversário e **três riscos** em abril, um para cada dia em que ela sumiu.

      ## O que ele fez
      Ele conta a quem for gentil, ou a quem puser o martelo na frente dele. Carisma (Persuasão) CD 13 se o grupo não fizer nem uma coisa nem outra.

      > “Eu teria dado qualquer coisa. Ela disse que não toma nada de ninguém, meu bem, só peço um favor. Um prego para bater. Preto, do comprimento do meu braço. Na primeira martelada eu soube que era errado. A árvore… ela **puxou o ar**. Eu dei mais nove. E Cotovia estava em casa antes do jantar.”

      ## O que ele sabe
      - A árvore tem um oco debaixo das raízes, onde cabe uma carroça, e lá dentro há um coração. O prego está nele.
      - Ele não conseguiu mais achar o caminho. Tentou onze vezes.
      - A velha podia ter feito aquilo sozinha, ele acha. Era forte. Mas estendeu o espinho para ele e **esperou até que ele pegasse**.

      ## O que fazer com ele
      Ele se oferece para ir. Estaria perdido antes do meio-dia: os caminhos o conhecem. Se o grupo o fizer contar para a vila, há gritos, depois Odila põe um prato na frente dele, e acabou. Se o grupo guardar o segredo, ele fica devendo. De um jeito ou de outro, alguém devia pedir a ele que tome conta da **ponta do fio vermelho**. Siga para [[A moça no caminho]].
    `,
  },
  dawn: {
    chapter: VILLAGE,
    title: 'A moça no caminho',
    text: prose`
      O grupo tem um descanso longo. Então uma porta se fecha devagar, pouco antes de o sol nascer.

      > Há neblina no campo de tocos. Uma moça caminha por ele com as botas boas e uma trouxinha no ombro. Não corre. À frente dela, as árvores vão abrindo caminho, uma depois da outra, como gente que segura a porta para alguém passar.

      Cotovia leu a carta. Disse sim para a mata, em voz alta, da janela: ela vai, e a vila fica em paz.

      ## A perseguição
      O caminho se fecha atrás dela. Quem for atrás faz três testes e escolhe a cada vez: Força (Atletismo) para abrir passagem, Destreza (Acrobacia) para se esgueirar ou Sabedoria (Sobrevivência) para ver onde o caminho vai estar. CD 12.

      - **Dois ou três sucessos de quem se sair melhor no grupo:** eles a alcançam e podem conversar andando.
      - **Menos:** veem que ela se vira uma vez e acena. Deixa o lenço vermelho em um galho.

      ## Se a alcançarem
      Ela não está enfeitiçada. Tem vinte anos e fez as contas: uma pessoa ou sessenta. Desde a primavera ela ouve a árvore, e a árvore está **com dor**. Acha que pode ajudar. Não sabe que o plano é ela martelar o espinho mais fundo.

      Se as pessoas vencerem, deixe que vençam: Carisma (Persuasão) CD 15, ou um plano melhor que o dela. Então ela espera na taverna, e você a tira dos dois últimos mapas. Do contrário, as árvores se põem no meio, com toda a educação, e ela some.

      ## O que a vila dá
      Odila traz o que tem atrás do balcão. Revele no mapa: quatro [[Poção de Cura|poções de cura]] e o [[Novelo de Lã Vermelha]]. “Ia ser um cobertor. Amarrem uma ponta na minha porta e não larguem a outra. Um caminho não tem como fugir se estiver **amarrado**.”

      A vila promete 100 po por Cotovia e tem 60. **Todos chegam ao 2º nível.** Siga para [[Um caminho que muda de ideia]].
    `,
  },
  thread: {
    chapter: STONES,
    title: 'Um caminho que muda de ideia',
    text: prose`
      > Depois de dez passos, já não se vê o campo. Depois de vinte, já não se ouve nada de lá. Os troncos são largos como casas, e a luz desce verde, como se atravessasse água. Atrás de vocês, o fio vermelho segue entre as samambaias. É a única coisa reta aqui dentro.

      Até as pedras é um dia de caminhada, ou a mesma hora várias vezes. Escolha duas ou três destas cenas.

      ## A porteira
      Há uma porteira no meio do caminho, sem cerca nenhuma. Quem passa **ao lado** dela aparece atrás do grupo, dez passos antes, e tem que começar de novo. Quem passa por cima, com uma palavra educada, segue em frente. Depois da terceira pessoa, alguém devia perguntar para quem ela foi feita. ||O caminho só queria que pedissem licença.||

      ## A placa
      Tem cinco braços, e em todos está escrito **ÚLTIMO TOCO**. O musgo do poste foi raspado por garras. Inteligência (Investigação) CD 12: debaixo da tinta do braço mais baixo há uma palavra mais velha, em élfico: “corte”. Ela aponta para o leste.

      ## Os lobos
      Três [[Lobo|lobos]] vêm trotando pelo caminho na direção do grupo, olham para ele e passam correndo pelos dois lados. Não estão caçando. Estão indo embora. Ao longe, alguma coisa grande parte uma árvore ao meio.

      ## A clareira para dormir
      Um pedaço de chão limpo com um círculo de cinza velha: outras pessoas já dormiram aqui. Se ninguém ficar de guarda, de manhã as árvores estão em um círculo apertado em volta do acampamento, ao alcance da mão, todas **inclinadas para dentro**. Não fazem nada. Leva uma hora para se espremer e sair.

      ## Achar o caminho
      Quem vai na frente rola Sabedoria (Sobrevivência) CD 12. Com o fio, uma falha custa uma hora. Sem ele, o grupo encontra as próprias pegadas, e cada um descobre que falta uma coisa na mochila: uma colher, uma vela, uma meia. Mãe Espinheira não pegou nada. As coisas **caíram**, e ninguém percebeu.
    `,
  },
  pine: {
    chapter: STONES,
    title: '5. O homem em cima do pinheiro',
    text: prose`
      > Um tronco atravessa um riacho, e alguém talhou degraus nele. Do outro lado há um pinheiro alto, sozinho. Dos galhos pende uma bota, com um pé dentro. “Psiu!”, diz o pinheiro. “Ela já foi?”

      É [[Plebeu|Barnabé]], que foi procurar o machado bom dele. Está lá em cima há dois dias e tem certeza de que foi uma hora. Só estranha a fome.

      ## Como tirá-lo de lá
      Ele não sai enquanto não o convencerem de que a fera foi embora. Ela não foi.

      - Subir: Força (Atletismo) CD 10. Os galhos são firmes; os braços de Barnabé são mais.
      - Conversar: Carisma (Persuasão) CD 12, ou um pedaço da torta da véspera, sem rolar nada.
      - Ele escorrega no último galho. Alguém pode segurá-lo, com uma salvaguarda de Força CD 12. Se ninguém segurar, ele manca, reclama e está ótimo.

      ## O que ele sabe
      - “É a ursa-coruja. Conheço ela há anos! É rabugenta, mas é **vizinha**. Você dá a volta, ela dá a volta. Dessa vez ela veio direto para cima de mim, gritando.”
      - Há uma coisa preta enfiada no pescoço dela.
      - Ela bateu em uma das pedras antigas e a derrubou. “Aquelas pedras estão de pé desde antes de existir gente para contar.”
      - O caminho acabava nas pedras. Quem desse a volta nelas do jeito certo podia seguir. O pai dele sabia o jeito certo. “Tinha a ver com a vida de uma árvore. Eu não estava prestando atenção. Tinha seis anos.”

      ## Depois disso
      [[Machado de Batalha|O machado dele]] está entre as samambaias, alguns passos ao sul. É dos bons, e ele o dá a quem o tirou de lá. Depois volta para casa seguindo o fio vermelho. Se não houver fio, vai junto, carrega coisas e fala. Quando há luta, sobe em uma árvore.
    `,
  },
  stones: {
    chapter: STONES,
    title: '6. As pedras antigas',
    text: prose`
      > As árvores param, como se alguém tivesse mandado. Na clareira há um círculo de cogumelos pálidos e, em volta dele, cinco pedras cinzentas, mais altas que uma pessoa. Quatro estão de pé. Uma está caída de cara na grama. Cada uma tem uma figura entalhada no lado que olha para o meio, gasta pela chuva.

      Duas [[Raiz Espinheira|raízes espinheiras]] se enroscaram no círculo. Até alguém tocar em uma pedra, ou falhar em um teste de Destreza (Furtividade) CD 13, são só raízes. Atacam quem estiver mais perto e não saem da clareira.

      ## As figuras
      - **No alto**, uma árvore de copa cheia.
      - **À direita**, uma semente.
      - **Embaixo, à direita**, um tronco caído.
      - **Embaixo, à esquerda**, a pedra que está no chão. A figura ficou por baixo.
      - **À esquerda**, um broto com duas folhas.

      ## O enigma
      É preciso tocar nelas na ordem de uma vida: **semente, broto, árvore, tronco caído** e, por fim, a última, um **cogumelo**, que alimenta a próxima semente. Quem fala druídico ou silvestre consegue ler a borda do círculo de cogumelos: “Dê a volta como a mata dá a volta.” Sabedoria ou Inteligência (Natureza) CD 10 dá a mesma ideia.

      A última pedra tem que estar **de pé**. Força (Atletismo) CD 18, com vantagem para uma alavanca ou uma corda passada por um galho. Até três pessoas podem ajudar, e cada uma diminui a CD em 2. Quem se deitar e passar a mão por baixo descobre o cogumelo sem levantar a pedra.

      ## Se acertarem
      > Vocês tocam na última pedra, e a mata puxa o ar. A nordeste, dois troncos que estavam ombro a ombro se inclinam, rangendo, um para cada lado. Entre eles há uma estrada larga e antiga, e a luz nela é diferente.

      O círculo é seguro durante a noite, e um descanso curto ali vale como um longo, uma vez.

      ## Se errarem
      Cada pedra errada solta um baque surdo, e a grama se levanta. Na primeira vez, a terceira raiz brota: revele. Depois disso, quem tocar na pedra errada sofre 1d6 de dano de concussão de uma pedra emburrada. Abrir passagem com machados também funciona. Leva quatro horas, deixa todo mundo com dor nas costas, e a mata não esquece.
    `,
  },
  owlbear: {
    chapter: STONES,
    title: '7. A toca da ursa-coruja',
    text: prose`
      > Cheira a pena molhada e carne velha. Debaixo das raízes de um gigante caído há uma toca forrada de musgo, e uma coisa do tamanho de uma carroça de feno dá voltas lá dentro, sem parar, como se quisesse fugir do próprio pescoço. Ela vê vocês. Faz um som que é metade pio e metade grito.

      A [[Urso-coruja|ursa-coruja]] tem uma [[Farpa Negra|farpa negra]] atrás da orelha esquerda, porque se coçou na árvore errada. Dói a cada batida do coração do Avô.

      ## Como ela age
      Ataca quem estiver mais perto e não muda de ideia até a pessoa cair ou sair do alcance. Não persegue ninguém além do círculo de pedras. Com menos de 20 pontos de vida, recua para a toca e só a defende. Nunca ataca quem já caiu.

      ## Sem matá-la
      - **Esperar a batida.** Cada vez que o coração bate, ela trava por um momento: vantagem no próximo teste contra ela para quem tiver percebido. Conte isso a quem observar por um minuto.
      - **Acalmá-la.** Dois sucessos em Sabedoria (Lidar com Animais) CD 14, com uma ação cada, antes de duas falhas. Comida dá vantagem. Uma canção também vale, com Carisma (Atuação).
      - **Segurá-la.** Uma corda, uma rede ou [[Constrição]] dão tempo para uma tentativa.
      - **Tirar a farpa.** Destreza (Prestidigitação) ou Sabedoria (Medicina) CD 13, com uma ação, ao lado dela. Quando a farpa sai, ela se senta, faz cara de surpresa e pega no sono.

      ## O que há para achar
      - A [[Farpa Negra]]. Revele. Ela combina com os riscos do [[Martelo de Germano]] e pulsa dentro da mão.
      - Uma [[Mochila]] que foi de alguém que fazia mapas, com 35 po, uma poção e [[Botas Élficas]]. O último mapa tem a mesma clareira nove vezes.

      ## Mais tarde
      Se o grupo a ajudou, ela aparece mais uma vez, quando a coisa estiver feia: na estrada para o pântano, ou no jardim de Mãe Espinheira, onde atravessa a sebe em linha reta. Se a mataram, há dois ovos na toca, ainda mornos. Isso fica para as pessoas resolverem.

      Quando as pedras abrirem o caminho, **todos chegam ao 3º nível**. Siga para [[A estrada dos alces]].
    `,
  },
  elk: {
    chapter: RAVINE,
    title: 'A estrada dos alces',
    text: prose`
      > Esta estrada foi feita para algo maior que gente. As raízes foram curvadas em arcos por cima dela, à mão, há muito tempo. Os passos de vocês não fazem barulho. De vez em quando há uma batida funda debaixo do chão, e vocês contaram cinco respirações até a próxima.

      Até a ravina é um dia de caminhada. Os elfos passavam por aqui montados em alces, e um dos alces continua por perto.

      ## O pedágio
      Um [[Sátiro|sátiro]] chamado **Bardana** está sentado em um arco e cobra pedágio: uma canção que ninguém nunca cantou para ele, ou uma piada. Carisma (Atuação) CD 13, ou uma piada boa contada à mesa, que sempre basta. Ele ri alto demais. Todos os amigos dele foram embora da mata, e faz uma semana que está ali sozinho.

      Ele paga a boa companhia com bons conselhos:
      - “As aranhas engordaram neste verão. Vão por cima, não por baixo. E sem barulho.”
      - “Tem um elfo lá no alto. Eu grito bom dia. Ele grita **quem vem lá**. Todo dia. Desde que eu me lembro, e sou mais velho do que pareço.”
      - “Se sentirem cheiro de bolo, deem meia-volta.”

      ## O grande alce
      Ao entardecer, um [[Alce|alce]] da altura de uma casa está parado na estrada, com musgo nos chifres. Está olhando para a ponta do fio. Se alguém o deixar cheirar a lã vermelha, ele caminha ao lado do grupo até de manhã, e nada chega perto. Se alguém tentar montar, deixe: Sabedoria (Lidar com Animais) CD 15, ou um voo curto e 1d6 de dano de concussão.

      ## As árvores à noite
      Se acenderem uma fogueira, ouvem a noite toda um rangido lento, passando. De manhã há buracos dos dois lados da estrada, fundos como poços, em fila. As árvores que estavam ali foram embora. Todos os rastros vão para o **oeste**, na direção da vila.

      A estrada acaba em um penhasco: [[8. A beira da ravina]].
    `,
  },
  edge: {
    chapter: RAVINE,
    title: '8. A beira da ravina',
    text: prose`
      > O chão acaba. À frente de vocês, a ravina está cheia de névoa e de fios brancos, alguns da grossura de um braço. De dentro dela sobem cinco árvores tão grandes que os elfos construíram nelas: plataformas redondas, uma depois da outra, com pontes de corda no meio. Bem longe, na quarta, há uma luzinha acesa.

      Há dois jeitos de atravessar, e nenhum é bom.

      ## Pelas pontes
      A primeira começa aqui. É o caminho para o vigia, para um baú e para a página [[9. As pontes dos elfos]].

      ## Pelo fundo
      Ao sul da estrada, o caminho leva a uns degraus cortados na rocha, que descem até um riacho. É escuro, e é onde as aranhas guardam a comida: [[11. A despensa]]. Se alguém do grupo parar para escutar, Sabedoria (Percepção) CD 13: uma voz cantarola lá embaixo. Parece entediada.

      ## As duas lá em cima
      Duas [[Aranha gigante|aranhas gigantes]] estão penduradas debaixo das pontes. Revele quando a primeira pessoa estiver na segunda ponte, ou quando alguém sacudir uma teia.

      - Elas esperam o grupo se espalhar, e então cada uma pega alguém que esteja sozinho. Primeiro lançam a teia, depois mordem.
      - Uma teia pode ser cortada com uma ação. Quem ficar preso em uma ponte não cai.
      - Quando uma morrer ou pegar fogo, a outra desce por um fio para avisar a família.

      ## As teias
      Queimam como papel, e cordas de duzentos anos também. Cada teia acesa queima em uma rodada e causa 1d6 de dano de fogo a quem estiver nela. Se encostar em uma ponte, a ponte se parte em **três rodadas**. Avise antes que façam isso, e depois deixe que façam.
    `,
  },
  bridges: {
    chapter: RAVINE,
    title: '9. As pontes dos elfos',
    text: prose`
      > As tábuas estão prateadas de tão velhas e moles nas beiradas. A corda vibra debaixo da mão. Abaixo dos pés não há nada por nove metros, e depois há uma coisa branca.

      ## Atravessar
      - Andar devagar é seguro. Quem corre, luta ou carrega alguém rola Destreza (Acrobacia) CD 11 uma vez em cada ponte. Se falhar, uma tábua quebra e uma perna passa: fica preso até o próximo turno.
      - Cair de uma ponte ou de uma plataforma: 3d6 de dano de concussão, ou metade para quem cair em uma teia e ficar lá, impedido, CD 12 para sair.
      - **A ponte da terceira plataforma para a quarta** está presa por duas cordas. Aguenta duas pessoas. Quando a terceira pisa, ela dá um aviso, e o aviso é bem claro.

      ## A primeira plataforma
      Ganchos para quarenta mantos, todos vazios. Há nomes de crianças riscados no parapeito, em élfico, com desenhinhos de uma professora.

      ## A segunda plataforma
      Um [[Baú|baú]] com a folha da corte está encostado no tronco, coberto de teia, mas sem tranca. Dentro há 60 po em prata antiga, um [[Manto Élfico]], uma [[Corda da Escalada]] e uma poção. No lado leste, uma ponte partida pende sobre o nada. Era o caminho mais curto.

      ## A terceira plataforma
      Há um tear aqui, e alguém mais andou usando. O pano é de seda de aranha, cinzento e muito fino, e mostra a mata inteira vista de cima: a vila, as pedras, a ravina, um lago redondo que não está em mapa nenhum, uma casa e uma árvore. **Todos os fios vão até a árvore.** Quem estudar o pano por dez minutos tem vantagem nos testes para achar o caminho até o pântano.

      ## A quinta plataforma
      Só o vento, um ninho de corujas e, debaixo das tábuas, onde de cima não se vê, degraus que descem pelo tronco até o riacho. É a saída. Daqui de cima se vê a grande teia a sudeste, e o que mora nela: [[12. O ninho das tecelãs]].

      A luz na quarta plataforma é uma lamparina. Há alguém de pé ao lado dela: [[10. O vigia que não desceu]].
    `,
  },
  sentry: {
    chapter: RAVINE,
    title: '10. O vigia que não desceu',
    text: prose`
      > Um elfo de verde está junto ao parapeito, de costas para vocês, muito ereto. A lamparina está acesa, e cheia de óleo. Em cima da mesa há meia maçã, ainda branca. “Vocês estão atrasados”, ele diz, sem se virar. “Eu já estava achando que tinham me esquecido. Senha?”

      [[Batedor|Faelin]] assumiu a vigia há duzentos anos e está ali, pelas contas dele, há cinco horas. Nesta plataforma o tempo não passa. Foi um presente do Avô aos elfos, para que nenhum vigia ficasse cansado.

      ## A senha
      Ninguém vivo a conhece. Era “solstício”, por causa do baile. O que funciona:
      - A própria palavra, no estandarte bordado atrás dele: Sabedoria (Percepção) CD 14.
      - Uma boa mentira: Carisma (Enganação) CD 13. Ele quer ser rendido.
      - A verdade. Ele ri. Depois olha para a ponte atrás do grupo, e para o estado dela, e para de rir.

      ## O que ele sabe
      - A corte fica a sudeste, onde o riacho termina. Hoje é o baile da **Dama Silvaine**. Ele lamenta não poder ir.
      - “Uma velhinha passou por aqui ao pôr do sol. Vende ervas. Pediu que a gente prometesse deixar as portas abertas esta noite, por causa dos joelhos ruins dela, e a minha senhora deu a palavra. Muito educada.”
      - Daqui de cima ele vê fumaça a leste. Ontem não havia casa nenhuma ali.

      ## Três regras para a corte
      Se o grupo for para lá, ele olha para as botas de todos com desespero e ensina: **digam quem são antes que perguntem; levem à senhora alguma coisa que cresceu; nunca digam que dia é hoje.**

      ## Rendê-lo
      Alguém tem que dizer as palavras: “A vigia é minha. Vá para casa.” Ele tira a [[Trompa da Última Vigia|trompa]] do ombro e a entrega. Revele. Então pisa na ponte.

      > Ele dá três passos, e o cabelo fica branco. Olha para as próprias mãos por um bom tempo. “Essa”, ele diz, “foi uma vigia comprida.”

      Um elfo de quatrocentos anos não está morto, só enferrujado. Ele quer ir para a corte. Pode ir junto, mais atrás, ou seguir depois. Se lhe contarem de qualquer jeito o que aconteceu, ele se senta na escada e não diz nada até a noite. Se contarem com jeito, faz a mesma coisa, e depois agradece.
    `,
  },
  pantry: {
    chapter: RAVINE,
    title: '11. A despensa',
    text: prose`
      > Há um tronco oco ao lado do riacho. Dele pendem embrulhos brancos, em uma fila bem arrumada, do menor para o maior. Um deles está cantarolando. Outro diz: “Eu já falei, Teca, **essa** de novo não.”

      É aqui que as tecelãs guardam o que pegaram. Um [[Ettercap|ettercap]] toma conta, com duas [[Aranha-lobo gigante|aranhas-lobo gigantes]] que ele trata como cachorros.

      ## A luta
      - O ettercap fica perto do riacho e joga teias em quem vier primeiro. Arrasta o que pegar para trás do tronco.
      - As aranhas-lobo caçam em dupla. Uma pula, a outra espera a segunda pessoa.
      - Se alguém abrir um dos embrulhos, o ettercap esquece todo o resto e vai para cima de quem abriu. Com menos de 15 pontos de vida, corre para o ninho.

      ## Sem ser visto
      O ettercap faz a ronda a cada dez minutos, até os degraus e de volta. Destreza (Furtividade) CD 13 para aproveitar o intervalo. As aranhas percebem cada fio que alguém toca, então convém mantê-las ocupadas: uma pedra jogada em outra teia funciona sempre.

      ## Nos embrulhos
      Revele os dois que estão vivos. Eles saem com uma ação e alguma coisa afiada.

      - [[Plebeu|Teca]], que saiu para buscar lenha no verão. Acha que ainda é verão. Já cantou duas vezes todas as músicas que conhece.
      - Um [[Plebeu|mascate]], gordo, alegre e sem um pingo de vergonha. O [[Saco|saco]] dele está atrás do tronco, com 45 po, uma poção e dois frascos de [[Antitoxina (frasco)|antitoxina]]. Ele oferece metade. Se insistirem, tudo.
      - Os outros são um veado, uma bota muito velha e um javali que **não** fica agradecido.

      ## O que o mascate sabe
      > “A casa da chaminé? Boa freguesa! Quatro dúzias de potes, com tampa. Pagou adiantado. Mas é esquisita. Pus a caixa na mesa, e ela não encostou. ‘Passe para a minha mão, meu bem.’ Pote por pote, da minha mão para a dela. Quarenta e oito vezes!”

      Os dois podem voltar para casa seguindo o fio vermelho. Sem ele, sobem para a plataforma do vigia e esperam lá, onde ninguém fica com fome.
    `,
  },
  nest: {
    chapter: RAVINE,
    title: '12. O ninho das tecelãs',
    text: prose`
      > As teias se juntam aqui, camada sobre camada, até parecer o interior de uma nuvem. No meio há um buraco escuro na rocha. Dentro dele há coisas brancas e redondas, em fileiras. Os fios debaixo dos seus pés estão tremendo. Vocês estão parados.

      Ninguém é obrigado a vir aqui. A saída é pela quinta plataforma, ou ao longo do riacho, doze metros ao norte. Quem vem, vem pelo tesouro, ou para que Último Toco possa dormir. **É a luta mais difícil do capítulo**: dê a entender isso pelo tamanho dos ossos.

      ## Quem mora aqui
      Uma [[Aranha de fase|aranha de fase]], velha e enorme, e o segundo [[Ettercap|ettercap]] dela, que dorme até a terceira rodada.

      - Ela surge do nada, morde e some de novo. Prefere quem estiver com uma luz.
      - **Estar pronto para ela** é o segredo: quem prepara o ataque e espera ela aparecer, acerta. Ela sempre surge onde os fios tremeram um instante antes: Sabedoria (Percepção) CD 13 diz onde.
      - Com metade dos pontos de vida, vai embora de vez e leva a mágoa junto. Não vai morrer por um buraco no chão.
      - O ettercap defende os ovos. Se alguém segurar uma tocha em cima deles, ele para, larga tudo e recua.

      ## O que há para achar
      - Uma [[Algibeira|algibeira]] com 110 po de quem não foi tão rápido. Revele.
      - Uma [[Pérola do Poder]], na última fileira, no meio dos ovos. Revele para quem contar os ovos, ou com Sabedoria (Percepção) CD 14. É a única que está **morna**.
      - Seda: com uma hora de trabalho e paciência, dá duas cordas.

      ## Os ovos
      Para queimar, basta uma tocha. Para deixar, basta uma consciência pesada. As aranhas sempre moraram aqui, e antes do espinho eram do tamanho de uma mão.

      Quando o grupo sair da ravina, **todos chegam ao 4º nível**. O melhor lugar para um descanso longo é a plataforma do vigia: oito horas ali duram o quanto precisarem, e lá fora ainda é o mesmo entardecer. Siga para [[Onde o riacho se esquece de correr]].
    `,
  },
  marsh: {
    chapter: COURT,
    title: 'Onde o riacho se esquece de correr',
    text: prose`
      > O riacho fica mais lento e mais largo, e depois deixa de ser riacho. Há água preta entre as árvores. Faz frio, e está tudo muito quieto, e de algum lugar, por cima da água, vem uma música de baile.

      ## O gato
      Em cima de um toco, seco e limpo, está sentado um [[Gato|gato]] preto. Ele olha para cada um, um depois do outro, e faz que sim com a cabeça, como quem conta. Depois vai embora por cima da água, de raiz em raiz. É **Fuligem**. A partir desta noite, Mãe Espinheira sabe quantos pratos pôr na mesa.

      Se alguém lhe der alguma coisa para comer, ele aceita, pensa no assunto e não esquece. É um gato, mas é um gato justo.

      ## O pescador de enguias
      Um [[Povo-lagarto|homem-lagarto]] chamado **Lodo** mora aqui, em um barco virado. Ele não liga para gente, e isso, vindo dele, é um elogio. Ele troca:
      - **Sapatos de lama** feitos de junco, um par para cada um: com eles se anda no pântano como em uma estrada. Quer uma história que tenha peixe, ou 5 po.
      - **Enguia defumada**. É ótima.
      - **Um conselho**, de graça: “Quem segura lanterna é mão. Procure a mão. Sem mão, não é lanterna.”

      Ele não chega perto da corte à noite. “Eles dançam. Se você para, eles olham. Não gosto quando olham.”

      ## Atravessar o pântano
      Um teste em grupo, Sabedoria (Sobrevivência) CD 13. Se falhar, o grupo chega molhado até a cintura e com frio: todos começam a próxima página com um nível de exaustão, a não ser que parem uma hora para acender um fogo. Uma hora aqui são dez batidas do coração. Diga isso em voz alta.

      Então as árvores se abrem, e há paredes brancas ao luar: [[13. O caminho de lajes]].
    `,
  },
  causeway: {
    chapter: COURT,
    title: '13. O caminho de lajes',
    text: prose`
      > Lajes brancas avançam sobre a água, algumas delas um palmo abaixo. Do outro lado estão as paredes de um grande salão sem teto, com árvores saindo pelas janelas. Música. Risadas. À esquerda e à direita do caminho balançam duas lanternas, como se alguém viesse receber vocês.

      ## As lanternas
      São [[Fogo-fátuo|fogos-fátuos]], e no mapa parecem lanternas. Sabedoria (Intuição) CD 14, ou o conselho de Lodo: não há mão nenhuma.

      - Eles não atacam. Eles **convidam**. Vão se afastando devagar, por cima da água funda, sempre um pouco mais. Quem estiver sozinho ou ficar olhando faz uma salvaguarda de Sabedoria CD 12 ou dá dez passos na direção deles, para fora das lajes.
      - A água bate no peito, e nela há convidados que chegaram tarde demais: revele os dois [[Zumbi|zumbis]] quando alguém cair ou entrar. Eles agarram e seguram. São lentos e não sobem nas lajes.
      - Um fogo-fátuo só ataca quem já estiver com 0 pontos de vida ou agarrado. Se for acertado uma única vez, apaga e só volta quando o grupo for embora.

      ## Para atravessar
      - **Pelas lajes**: Destreza (Acrobacia) CD 10, um por um, ou sem rolar, com uma corda ou uma mão para segurar.
      - **Com o barco** que está ao sul. Leva três e faz água. Duas viagens, tudo bem. A terceira é uma corrida.
      - **Com os sapatos de lama**, rindo.

      ## Uma luz na garrafa
      Quem estender um pote ou uma garrafa vazia para um fogo-fátuo e olhar para o outro lado, assobiando, talvez o pegue: Destreza (Prestidigitação) CD 16. É uma lamparina muito zangada. Os sapos aceitam trocar por alguma coisa: [[15. O cofre inundado]]. Ou dá para soltar na despensa de Mãe Espinheira, o que seria um golpe baixo.

      A porta do salão está aberta. Está aberta há duzentos anos: [[14. O salão dos convidados]].
    `,
  },
  guests: {
    chapter: COURT,
    title: '14. O salão dos convidados',
    text: prose`
      > Eles estão dançando. Alguns são só luz, com cabelos longos que flutuam como se estivessem debaixo d’água. Alguns são ossos vestidos de seda. Giram em volta da grande flor de pedra do chão, aos pares, sem barulho nenhum além da música, e um dos músicos não tem cabeça e toca muito bem. Ninguém reparou em vocês ainda.

      Dois [[Espectro|espectros]] e quatro [[Esqueleto|esqueletos]] são os últimos convidados do baile. Para eles, ainda é a noite em que o rio chegou. Só querem que ela continue.

      ## Atravessar dançando
      O caminho para o trono fica do outro lado da pista. Um cortesão estende a mão para cada um. São três danças até o outro lado:
      - A cada dança, todos rolam Destreza (Acrobacia) ou Carisma (Atuação), CD 12. Quem conduzir um amigo que não sabe dançar pode rolar pelos dois, com desvantagem.
      - Uma falha é um pé gelado em cima do seu: 1d6 de dano de frio, e um olhar.
      - Com **três falhas na mesma dança**, a música para, e todo mundo se vira.

      ## O que dizem enquanto dançam
      - “Não está abafado? Dizem que vai chover.”
      - “Viu quem está na porta? A velhinha das ervas. Pediu com tanto **jeitinho** que a gente deixasse aberta.”
      - “Minha senhora a conheceu quando ela era nova aqui. Uma coisinha magra. Tinha um nome tão bobo! Não, não. Não se diz. Ela nos fez prometer. Pergunte à minha senhora, ou pergunte à mesa.”

      ## Se houver luta
      Ela começa quando a música para, quando alguém saca uma arma ou quando alguém diz que eles estão mortos.
      - Os espectros vão para cima de quem disse. Os esqueletos formam pares e empurram as pessoas para as poças.
      - Se alguém pegar um instrumento e continuar a tocar, Carisma (Atuação) CD 14 com uma ação, os esqueletos voltam a dançar.
      - Eles não saem do salão. Quem estiver com o [[Anel da Dama Silvaine]] ou vier com Faelin nem é atacado.

      Ao sul, uns degraus descem para a água: [[15. O cofre inundado]]. A leste está a senhora: [[16. O trono da Dama Silvaine]].
    `,
  },
  vault: {
    chapter: COURT,
    title: '15. O cofre inundado',
    text: prose`
      > Os degraus descem para uma água verde e não sobem mais. Ela é limpa o bastante para se ver o fundo: um piso de pedra branca, moedas espalhadas e um baú com uma folha na tampa. Ao lado há duas pedras cobertas de musgo. Uma delas pisca.

      Dois [[Sapo gigante|sapos gigantes]] se mudaram para cá quando os elfos saíram. Revele quando alguém puser o pé na água, ou olhar bem para as pedras: Sabedoria (Percepção) CD 12.

      ## A luta
      - A água bate no peito nos degraus e cobre uma pessoa alta perto do baú. Quem não sabe nadar luta com desvantagem ali.
      - Os sapos engolem o que couber e depois **ficam parados**, satisfeitos. Enquanto um tiver alguém na barriga, não morde mais ninguém. Com dois bons golpes no lugar certo, ele muda de ideia.
      - Não seguem ninguém escada acima. Lá em cima é seco.

      ## Sem luta
      - Eles comem tudo o que brilha e se mexe. Fogo-fátuo é o prato preferido: se alguém atrair um até aqui, ou soltar um da garrafa, os dois sapos vão atrás, porta afora, para dentro do pântano.
      - Enguia defumada compra um sapo por um minuto.
      - Com uma [[Corda da Escalada]], ninguém precisa se molhar: ela pega o baú pela alça.

      ## O baú
      Pesa muito, e a tampa só abre fora d’água. Força (Atletismo) CD 13 para arrastá-lo escada acima. Dentro há:
      - 220 po e uma lista de quem emprestou quanto à corte;
      - a [[Espada Folha-de-Lua]], [[Braçadeiras do Arqueiro]] e um [[Cajado da Píton]];
      - duas [[Poção de Cura|poções de cura]].

      Por dentro da tampa alguém gravou uma linha em élfico, com pressa: “Ela cumpriu a palavra. Nós também. Foi esse o erro.”
    `,
  },
  throne: {
    chapter: COURT,
    title: '16. O trono da Dama Silvaine',
    text: prose`
      > O trono não foi construído. Ele cresceu. Uma mulher de luz pálida está sentada nele, muito ereta, com folhas de prata no cabelo e água escorrendo das mangas. A água nunca chega ao chão. Ela olha para vocês como se olha para quem se atrasou. Ela espera.

      A [[Fantasma|Dama Silvaine]] foi testemunha quando o Avô deixou a bruxa entrar. É a única que pode dizer o nome em voz alta. Mas está dando um baile, e há regras.

      ## As regras
      Faelin conhece todas. Sem ele, Sabedoria (Intuição) CD 13 revela, a cada vez, o que ela está esperando.
      - **Dizer quem é antes que ela pergunte.** Ela gosta de nomes compridos e de bons títulos, mesmo inventados.
      - **Trazer alguma coisa que cresceu.** Uma flor, uma maçã, uma cenoura. Um cogumelo a faz sorrir.
      - **Nunca dizer que dia é hoje**, que eles se afogaram ou que acabou.

      ## Se fizerem tudo certo
      Ela responde a três perguntas. O que ela sabe:
      - As três promessas, e que estão gravadas na mesa da sala ao lado.
      - Por que o nome importa: “Quem entra na mata como hóspede tem que **responder ao nome** com que chegou. Se vocês a chamarem, ela vai ter que se virar.”
      - O próprio nome. “Ela era tão pequena. Tinha andado a noite toda. Disse: me chamam de **Urtiguinha**. Eu ri. Não devia ter rido.”

      ## Se fizerem errado
      O primeiro erro esfria a sala. O segundo faz com que ela se levante. Depois do terceiro, ela mostra o rosto de afogada e luta: toma o corpo da pessoa mais forte e sai dançando com ele. Para assim que alguém fizer uma reverência e pedir desculpas, e então dá **uma** resposta.

      ## A verdade
      Alguém pode dizer a ela que a noite acabou. Com Faelin ao lado, ou com Carisma (Persuasão) CD 15 e uma voz gentil, ela escuta até o fim.

      > “Eu sei”, ela diz. “Eu sempre soube. Mas eles dançam tão bem.”

      Então ela entrega o [[Anel da Dama Silvaine|anel]]. Revele. Pede uma coisa só: que alguém a avise quando tudo estiver feito, para que ela possa mandar os músicos para casa.
    `,
  },
  table: {
    chapter: COURT,
    title: '17. A mesa do trato',
    text: prose`
      > É uma salinha redonda por dentro, com três convidados de pedra e uma mesa larga como uma roda de carroça, dentro de um tanque de água parada. O tampo está coberto de letras, em anéis, da borda até o centro. No centro, onde devia estar a palavra mais importante, alguém raspou e raspou até não sobrar nada.

      As letras são élficas. Quem não sabe ler reconhece o ritmo: é a cantiga das crianças de Último Toco.

      > “Debaixo destas folhas você pode viver. Só leve o que uma mão tiver dado. Não fira o hóspede que comeu do seu pão. Responda ao nome com que chegou.”

      ## A palavra que falta
      A bruxa fez um convidado raspar o nome, pedindo com jeito. Mas a mesa foi gravada **dos dois lados**, para que a árvore também pudesse ler.
      - Na água, debaixo da borda da mesa, dá para ver o reflexo do lado de baixo. A palavra está lá, de trás para a frente. Quem procurar encontra, ou Inteligência (Investigação) CD 12.
      - Quem mergulhar e passar os dedos descobre na hora: **Urtiguinha**.
      - Se anotarem, ou copiarem esfregando carvão em um papel, revele [[As Palavras da Pedra]].

      ## O que as palavras querem dizer
      Deixe as pessoas chegarem lá. Se travarem, dê cada uma destas ideias a um personagem diferente.
      - **Só leve o que uma mão tiver dado.** Ela não pode roubar nem obrigar. Precisa de alguém que lhe entregue as coisas, ou que as faça por ela. Pode se recusar a devolver o que foi dado.
      - **Não fira o hóspede que comeu do seu pão.** Depois de uma mordida à mesa dela, ela não pode ferir essa pessoa até o próximo nascer do sol, a não ser que seja ferida primeiro. As raízes, o jardim e os preços são outra história.
      - **Responda ao nome com que chegou.** Quando a chamam por ele, ela tem que se virar e responder, seja lá o que estiver fazendo.

      ## A saída
      Quando o grupo sai, o coração bate uma vez, e a água no chão forma anéis. Alguém devia contar: dez respirações. **Todos chegam ao 5º nível.** Quem foi educado pode passar a noite aqui em segurança. Siga para [[Cheiro de bolo]].
    `,
  },
  baking: {
    chapter: HOUSE,
    title: 'Cheiro de bolo',
    text: prose`
      > De manhã há um caminho. Ontem ele não estava aqui. Está varrido. Atravessa a mata em linha reta, com uma pedra branca de cada lado a cada dez passos, e tem cheiro de pão fresco. Um gato preto está sentado na primeira pedra. Olha para vocês, um depois do outro, e faz que sim com a cabeça.

      Mãe Espinheira quer que eles venham. Eles têm o martelo, ou sabem com quem está, e ela gosta de companhia. O caminho chega ao portão em duas horas, não importa como andem.

      ## Se saírem do caminho
      Ninguém impede. Sabedoria (Sobrevivência) CD 14 leva o grupo até a sebe, no ponto que escolherem, sem o gato. Se falharem, saem outra vez no caminho, e o gato finge que não reparou.

      ## O que dá para planejar
      Dê tempo a eles. É um bom momento para um descanso curto e um desenho na lama. De cima de uma árvore se veem o jardim, as colmeias, a casa e uma chaminé.
      - **Como convidados**, pelo portão e até a mesa: [[18. O portão do jardim]], [[21. O jantar está servido]].
      - **Como ladrões**, pela sebe, até a despensa a nordeste ou o quarto a sudeste: [[22. A despensa dos anos]], [[23. O quarto]].
      - **Os dois.** Alguns comem, devagar, e os outros são rápidos. É o melhor plano, e o que dá errado dos jeitos mais interessantes.

      ## O que eles querem lá dentro
      - **Cotovia**, se ela foi. Está pondo a mesa.
      - **O pote de Neco**, e os outros.
      - **O caminho até o Avô.** Fica debaixo da casa: ela construiu em cima, para que mais ninguém usasse.

      ## O que Mãe Espinheira quer
      Cotovia vai com ela esta noite, quando a lua subir, e dá a última martelada no espinho com um martelo da casa. Com o de **Germano** seria melhor. Por ele, ela pagaria.
    `,
  },
  garden: {
    chapter: HOUSE,
    title: '18. O portão do jardim',
    text: prose`
      > Duas árvores finas foram amarradas uma na outra para fazer um portão. Atrás dele fica o jardim mais arrumado que vocês já viram: canteiros retos, pedras brancas, nenhuma erva daninha. A sebe em volta é alta como uma casa e grossa como um muro, e todos os espinhos apontam **para dentro**. Há uma plaquinha no portão. “Podem entrar. Limpem os pés, por favor.”

      ## Pelo portão
      Ele se abre para quem encostar. O gato vai na frente até a porta da casa e espera que o sigam. Enquanto ficarem no caminho do meio, nada no jardim se mexe.

      ## Pela sebe
      É feita de sarças, e ela as sente como a gente sente o próprio cabelo.
      - Atravessar à força: 2d6 de dano perfurante, e ela fica sabendo.
      - Cortar: dez minutos, Destreza (Furtividade) CD 14 por causa do barulho. Se falhar, o [[Guinchador|guinchador]] do caminho oeste começa a gritar.
      - **Há frestas**, de um palmo de largura, por onde as galinhas entravam. Um halfling, um gnomo ou alguém sem mochila passa: Destreza (Acrobacia) CD 12. O gato usa a que fica atrás das colmeias.
      - A [[Trompa da Última Vigia|trompa]] faz a sebe inteira se deitar por um minuto. Também avisa todo mundo em um raio de um quilômetro e meio.

      ## O guinchador
      Fica ao lado do caminho que vai para o norte. Grita com luz e com tudo o que se mexe a até 9 m. Um balde na cabeça resolve, e há um no poço. Se ele gritar, Mãe Espinheira chama da cozinha: “Pelos canteiros não, meus bens! Por aqui!” Agora ela põe a mesa também para os que estão faltando.

      ## O poço
      A água é boa. No fundo há colheres, dezenas delas. Alguns convidados jogaram ali depois de ver as próprias mãos.
    `,
  },
  beds: {
    chapter: HOUSE,
    title: '19. Os canteiros e as colmeias',
    text: prose`
      > Dedaleiras, beladona, cogumelos vermelhos em fila, como botões. No canteiro mais ao sul há repolhos, e cada um tem uma plaquinha de madeira, com um nome. “Odila.” “O serrador.” “Gêmeos.” É a vila inteira de Último Toco. Um dos repolhos está cantarolando.

      Ela não fez nada com eles. Ela **se planeja**. O número de repolhos está certo até hoje, e duas mudinhas esperam o casamento de alguém.

      ## O que cresce aqui
      - Dois [[Fungo violeta|fungos violeta]] ficam na beira dos canteiros e parecem flores mal-humoradas. Atacam quem sair do caminho perto deles. Não sabem andar depressa, e todo mundo sabe.
      - Com um [[Kit de Herbalismo]] ou Inteligência (Natureza) CD 13, dez minutos nos canteiros rendem duas doses que curam 2d4 + 2 pontos de vida, como uma poção. Se falhar, rendem uma noite de dor de barriga.
      - Se alguém arrancar um repolho, o dono dele espirra lá em Último Toco. Não acontece mais nada. Não conte.

      ## As colmeias
      Há quatro colmeias de palha ao longo do caminho norte. O que mora nelas não são abelhas. São espinhozinhos pretos com asas: dois [[Enxame de insetos|enxames de insetos]]. Revele se alguém esbarrar em uma colmeia ou passar correndo.
      - Eles perseguem enquanto alguém correr. Quem ficar parado por uma rodada inteira é esquecido.
      - Fumaça os faz dormir, e a chaminé tem de sobra.
      - Dá para **jogar** uma colmeia. O enxame ataca quem estiver mais perto de onde ela cair, e isso inclui corvos.

      ## Os corvos
      Um [[Enxame de corvos|enxame de corvos]] está pousado nas raízes ao sul da casa e vigia o fundo do jardim. Estão ali por causa dos restos da cozinha. Grasnam para os ladrões e se vendem por qualquer coisa que brilhe.
    `,
  },
  heap: {
    chapter: HOUSE,
    title: '20. O fundo do jardim',
    text: prose`
      > É aqui que um jardim arrumado põe o resto. O monte é mais alto que vocês. Solta vapor. Há folhas nele, cascas de ovo, um chapéu, meia roda de carroça, muitos e muitos sapatos. Uma trilha batida vem da porta da cozinha e termina, por respeito, cinco passos antes.

      O monte é um [[Monte errante|monte errante]]. Revele quando ele acordar. Há sessenta anos recebe comida duas vezes por dia, e para ele Mãe Espinheira quer dizer **hora do jantar**.

      ## Quando ele acorda
      Alguém cava nele, sobe nele, luta a menos de dez passos dele, ou anoitece e ninguém trouxe os restos.
      - É lento e forte. Agarra quem estiver mais perto e guarda lá dentro, onde é quentinho.
      - Persegue até a sebe ou a parede da casa, não mais que isso. Depois de um minuto sem nada para comer, volta e se deita.
      - Raios fazem bem a ele. Diga isso quando virem acontecer.

      ## Para que ele serve
      - **O balde.** Os restos estão em um balde ao lado da porta da cozinha. Quem o carregar leva o monte para onde quiser: Sabedoria (Lidar com Animais) CD 12, e nada de tropeçar.
      - Se for levado **até a casa**, ele quer entrar. A parede aguenta três rodadas. Ninguém na cozinha pensa mais no jantar, e a despensa fica livre por cinco minutos.
      - Ele consegue abrir um buraco na sebe, por dentro, o que é ótimo de ter quando se vai embora com pressa.

      ## Dentro do monte
      Quem fizer mesmo questão de cavar, com uma vara e alguém de vigia, encontra um sino élfico sem badalo, onze colheres e uma bota com o nome **GERMANO**. Ele a perdeu na nona das onze tentativas. Tinha dado a volta neste jardim, e não viu casa nenhuma.
    `,
  },
  supper: {
    chapter: HOUSE,
    title: '21. O jantar está servido',
    text: prose`
      > A cozinha é quente e dourada. Panelas de cobre, um tapete roxo, um pão que ainda solta vapor. A mesa está posta, e há **exatamente tantos pratos quantos são vocês**. Uma velha de avental branco se vira do fogão, com uma concha na mão e farinha na bochecha. “Chegaram! Tirem os sapatos, meus bens. A sopa não espera.”

      [[Mãe Espinheira]] é gentil, curiosa e cozinha muito bem. Pergunta a cada um pela mãe. Se a chamarem de bruxa, fica magoada; se a chamarem de ladra, fica **furiosa**: “Eu nunca peguei uma coisa na vida que não me tivessem posto na mão!”

      ## A sopa e o pão
      - Cada colherada de sopa custa **dezesseis anos**, e uma fatia de pão também. Ela diz isso se perguntarem diretamente, e só assim. O cabelo embranquece, as mãos ficam manchadas. Nenhum número muda.
      - Quem comeu é **hóspede dela até o nascer do sol**: ela não pode feri-lo, nem na luta final, a não ser que ele a fira primeiro.
      - Fingir que come: Carisma (Enganação) ou Destreza (Prestidigitação) contra a Intuição dela, +6. Se ela perceber, só suspira, e a sopa é servida de novo, mais quente.

      ## O almoço de Neco
      É permitido trazer a própria comida; é só um pouco indelicado. Mas se alguém puser o [[Almoço do Jovem Neco|pão de Neco]] na **cesta dela**, e ela passar a cesta pela mesa, é pão da mesa dela. Aí vale, e não custa nem um dia. Destreza (Prestidigitação) CD 14, ou qualquer boa distração.

      ## Cotovia
      Ela serve a sopa, pálida e decidida, e não come. Cantarola. Se alguém lhe mostrar a farpa ou contar para que serve o martelo, ela pousa a tigela bem devagar. Agora quer ir embora.

      ## Se alguém atacar
      A mesa voa pela sala, o fogo se apaga, e todos fazem uma salvaguarda de Destreza CD 14 ou sofrem 2d6 de dano de concussão. Ela não luta aqui, no meio da louça. Leva no máximo dois golpes, entra nas sarças da janela e some. Quem achar o alçapão sabe para onde. Se Cotovia não tiver mudado de ideia, vai também.

      Se preferirem conversar, siga para [[O que ela oferece]].
    `,
  },
  offers: {
    chapter: HOUSE,
    title: 'O que ela oferece',
    text: prose`
      Ela gosta mais de negociar que de ganhar. Interprete-a sem pressa. Ela põe a chaleira no fogo. Toda oferta é sincera, e em cada uma há alguma coisa errada.

      ## As ofertas
      - **O pote de Neco pelo martelo.** Uma troca honesta. Ela precisa do martelo porque a última pancada entra melhor com o mesmo ferro.
      - **Cotovia por Germano.** “Foi ele que começou, meu bem. Ele que termine.”
      - **A vila por uma promessa.** Ela deixa Último Toco em paz para sempre se eles forem para casa e nunca contarem do espinho a ninguém. “Para sempre” acaba com o Avô: aí não é mais a floresta que vem, é **ela**.
      - **Um desejo para cada um.** Pergunte a cada pessoa de que o seu personagem mais sente falta. Ela tem, ou tem algo muito parecido, por dez anos, pagos agora.

      ## A palavra dela
      O que ela promete, ela cumpre. Sabedoria (Intuição) CD 16 mostra o que ela deixou de fora. Quem a fizer repetir a frase, palavra por palavra, recebe uma nova com um buraco a menos, e o respeito dela.

      ## Para levar a melhor
      - **Uma mão tem que dar.** Se um pote estiver na mão de alguém, ela não pode tomá-lo de volta. Só pode pedir. Ela pede muito bem.
      - **Uma aposta.** Ela não resiste: três adivinhas, ou quem descasca uma maçã inteira sem partir a casca. Três rodadas, contra o bônus de +6 dela, com a habilidade que combinar com o jogo. Se perderem, pagam o que apostaram. Se ganharem, ela paga, e é má perdedora por exatamente um minuto.
      - **O espinho.** Se alguém perguntar o que ele é, ela deixa cair a concha. É a única coisa nesta casa de que nunca falou: ela o cortou de si mesma.
      - **O nome.** Quem o usar aqui faz com que ela responda a uma pergunta com a verdade. Aí o jantar acabou, e ela desce até a árvore na mesma hora, **sem** a pancada que queria. Não é uma troca ruim.

      ## Quando acaba
      Quando a lua nasce, ela tira o avental, dobra e agradece a companhia. A mesa está limpa, o alçapão está aberto, e o gato fica. Se Cotovia ainda estiver do lado dela, vão juntas. Quem continuar ali tem a casa só para si, por um quarto de hora.
    `,
  },
  jars: {
    chapter: HOUSE,
    title: '22. A despensa dos anos',
    text: prose`
      > É o cômodo mais claro da casa, e não há nenhuma lamparina nele. A luz vem das prateleiras. Pote ao lado de pote, amarrados com barbante, cheios de uma coisa grossa e dourada que se mexe um pouco quando vocês se mexem. Cada um tem um rótulo, em uma letra linda. Um nome. Um número.

      ## O que há na prateleira
      O [[Pote de Anos|pote]] bem da frente diz “Neco, 48”. Há mais nove com nomes, e em Último Toco ainda se lembram de alguns. Quem comeu aqui encontra um novo, com a tinta ainda molhada.

      Os potes da prateleira comprida não têm nome. Só dizem “**A.**” e um número, de 1 a 38. Para o resto há um barril.

      ## Abrir um pote
      - Quando a tampa sai, os anos voltam para casa, onde quer que o dono esteja.
      - Faz um som: por uma respiração, todos no cômodo ouvem **o melhor verão daquela pessoa**. O de Neco tem um riacho, e uma moça que ri.
      - Mãe Espinheira também ouve. Chega depois de 1d4 rodadas ou, se estiver à mesa com convidados, para no meio de uma frase e sorri só com a boca.
      - Levados fechados, os potes ficam quietos. Todos juntos enchem duas mochilas.

      ## Uma colherada
      Dá para comer de um pote. Cura 4d8 pontos de vida e tem gosto de mel e da infância de outra pessoa. Aquela de quem eram os anos nunca os recebe de volta. Se alguém fizer isso, descreva exatamente do que se lembra depois.

      ## Os potes do Avô
      Abrir um deles ajuda a árvore: o coração bate uma vez, com clareza, e a casa inteira se mexe. Para cada três que forem abertos, até nove, Mãe Espinheira começa a luta final com **10 pontos de vida a menos**. É uma ação para cada um, e ela percebe o primeiro.

      ## As entradas
      A porta norte dá para o jardim e só tem um trinco. A porta oeste dá para a cozinha e range: Destreza (Furtividade) CD 13, ou uma gota de sopa nas dobradiças.
    `,
  },
  bedroom: {
    chapter: HOUSE,
    title: '23. O quarto',
    text: prose`
      > Uma cama estreita, tão bem arrumada que parece desenhada. Um tapete verde. Uma bacia de água, um baú, um par de sapatos muito pequenos no parapeito da janela, gastos até furar. Podia ser o quarto da avó de qualquer um. As sarças entraram pela janela, e alguém as prendeu com uma fita.

      ## O que há para achar
      - O [[Baú|baú]] não está trancado. Quem ia roubar dela? Dentro há 300 po, duas poções fortes e a [[Vassoura Voadora|vassoura]], que quer dar uma volta. Bate na tampa quando alguém chega perto.
      - **Debaixo do travesseiro** há um bordado feito por uma criança: pontos tortos, um sol amarelo, uma urtiga com rosto. “Isto é da URTIGUI” e aí a linha acabou. Para grupos que não descobriram o nome na corte, isso basta para adivinhar.
      - **A bacia de água** mostra a última pessoa em quem ela pensou. No momento, mostra o grupo.
      - **Os sapatinhos** são dela. Veio andando até aqui com eles. Quem os estiver segurando e a chamar pelo nome na luta final não gasta, na primeira vez, a chamada do dia.

      ## O alçapão
      No canto, meio escondido por um tapete que está sempre um pouco torto. Força CD 12, ou as duas mãos. Embaixo, raízes formam uma escada, e sobe um ar quente, com cheiro de mel. Dá para sentir a batida do coração nos dentes.

      ## Antes de descer
      Se o grupo tiver tempo, este é um bom lugar para respirar: a fita em volta das sarças não deixa entrar quem não foi convidado, e dá para fazer um **descanso curto**, de porta fechada, se ninguém tiver atacado ninguém. O gato entra, se deita na cama e fica olhando até saírem. Se alguém lhe deu comida, ele vai junto. Passa com eles por [[27. O ninho das brocas]] sem um som.

      Siga para [[24. Debaixo das raízes]].
    `,
  },
  roots: {
    chapter: TREE,
    title: '24. Debaixo das raízes',
    text: prose`
      > A escada de raízes termina em um corredor, e o corredor está vivo. As paredes são de madeira, escura e lisa, e se mexem: um palmo para dentro, um palmo para fora. O cheiro já não é de terra, é de mel. Vocês estão dentro da árvore.

      É uma hora de caminhada. Lá em cima, as árvores de metade da mata devem estar com as raízes enfiadas nesta aqui.

      ## O corredor que respira
      Na parte mais estreita, duas raízes grossas como barris se abrem e se fecham com o coração. Agora ele está lento e irregular.
      - Quem contar em voz alta faz todos passarem: Sabedoria (Percepção) CD 12.
      - Quem correr faz uma salvaguarda de Destreza CD 13 ou é espremido: 3d6 de dano de concussão, e sai do outro lado, achatado, mas vivo.
      - Quem puser a mão na madeira e pedir passa. Ele é velho e está com dor, mas tem modos.

      ## O que ele mostra
      Há nós na parede do tamanho de janelas, e cada um guarda uma cena, como uma gota de âmbar: uma loba com filhotes, elfos montados em alces, um rapaz que entalha duas letras em um tronco. A última é **um homem com um martelo, chorando**. Se Germano estiver ali, ele para diante dela.

      ## Germano
      É agora que o fio compensa. Se o grupo foi desenrolando a lã vermelha desde a vila, alguém a seguiu: Germano Toral está sentado no fim do corredor, sem fôlego, com uma lanterna e as mãos vazias. “Segurei a ponta, como vocês pediram. Aí pensei: um fio tem **duas**.”

      Ele é um [[Plebeu|plebeu]] com 4 pontos de vida e braços de urso. Não veio para lutar. Sabe como o espinho entrou. Revele-o no mapa quando precisar dele.

      Mais à frente vai ficando claro: [[25. O salão dos anéis]].
    `,
  },
  rings: {
    chapter: TREE,
    title: '25. O salão dos anéis',
    text: prose`
      > O corredor se abre em um salão redondo, e o chão é um único corte do tronco. Anel, anel e mais anel, centenas deles, da parede até o meio. O pé de vocês está no mais de fora. Por um instante, sentem o cheiro da neve do ano passado.

      Cada anel é um ano, e ele se lembra de todos. Quem pisa em um está **dentro** dele, pelo tempo de uma respiração.

      ## Atravessar
      Pergunte a cada pessoa: em que ano o seu personagem gostaria de viver outra vez? Dê esse ano a ela, por duas frases. Depois, cada um faz uma salvaguarda de Sabedoria CD 13.
      - **Se passar:** leva a lembrança consigo. Uma vez, antes do próximo descanso longo, pode somar 1d6 a uma jogada em que aquele ano ajude.
      - **Se falhar:** fica. Sorri e não vê mais nada. Um amigo pode trazê-lo de volta com um toque e a palavra certa: o que espera por ele **neste** ano? Se acharem uma boa resposta, não é preciso rolar.
      - Dar a volta junto à parede também funciona. É seguro, e um pouco triste.

      ## As quatro marcas
      Quatro anéis têm uma mancha dourada, onde alguém ficou parado por muito tempo. De fora para dentro:
      - **Há duzentos anos**: música, depois água.
      - **Há trezentos**: uma mulher com folhas de prata no cabelo põe a mão em um ombro pequeno.
      - **Há trezentos e um**: neve. Uma criança de sapatos furados está do lado de fora, no frio, verde, feia, meio morta de fome, e bate em uma árvore.
      - **No meio**: uma bolota. Está muito escuro, e alguém não tem medo.

      Quem viu a terceira sabe o que Mãe Espinheira foi antes de virar o que é. Isso não muda o que ela fez. Dá a eles alguma coisa para dizer a ela: página [[A luta com Mãe Espinheira]].

      ## Por onde seguir
      Ao norte há grades de madeira viva, e luz: [[26. A dríade no âmbar]]. Ao sul, alguma coisa arranha: [[27. O ninho das brocas]]. A leste está o coração: [[28. O coração do Avô]].
    `,
  },
  amber: {
    chapter: TREE,
    title: '26. A dríade no âmbar',
    text: prose`
      > Uma salinha redonda atrás de quatro grades de madeira. No meio há um bloco de âmbar da altura de uma pessoa, e há uma pessoa dentro: uma mulher de pele como casca de bétula, com uma das mãos erguida e a boca aberta. Estava no meio de uma palavra. Vocês acham que era “**não**”.

      [[Dríade|Amarílis]] é tão velha quanto a árvore. Pediram que ela entregasse a chave do coração dele. Ela disse não, então ninguém podia tomá-la, e aí pediram à seiva que corresse um pouco mais depressa.

      ## Para entrar
      As grades fazem parte do Avô. Abrem-se para quem pedir a ele, para a [[Trompa da Última Vigia|trompa]] ou com Força (Atletismo) CD 16, o que dói nele: o coração pula uma batida, e todos sentem.

      ## Para tirá-la de lá
      - **Calor.** Mãos, bafo, cobertores, uma chama pequena a certa distância: dez minutos, sem rolar.
      - **Magia.** [[Dissipar Magia]], ou qualquer magia que cure, no âmbar.
      - **Força.** CA 15, 20 pontos de vida, nada de fogo. Se o último golpe causar mais de 10 de dano, ela também perde metade dos pontos de vida dela.

      ## O que ela conta
      - “São **três puxões**. No primeiro, ele para de alimentá-la. No segundo, para de obedecer a ela. No terceiro, acorda. Segurem-se em alguma coisa.”
      - “A mão que cravou puxa por duas. O ferro que cravou também ajuda.”
      - “Ela passa de sarça em sarça. Queimem, ou fiquem na frente.”

      ## O que ela faz
      Está fraca, mas vem. Na luta, fica junto a uma das pontes de raiz e segura **uma** raiz espinheira em cada rodada. No âmbar ao lado dela está o [[Cajado da Floresta]]: revele. Ele pertence a quem guarda a árvore. Ela olha para quem for druida no grupo, se houver, e diz que já estava mesmo pensando em se aposentar.
    `,
  },
  borers: {
    chapter: TREE,
    title: '27. O ninho das brocas',
    text: prose`
      > Aqui a madeira é cinzenta e cheia de buracos, largos como barris. Deles escorre pó. O chão está coberto de lascas, cascas e ossos chupados até ficarem limpos. O cheiro é azedo. Atrás da parede, alguma coisa mastiga, para e escuta.

      Dois [[Ankheg|ankhegs]] subiram da terra por causa da ferida. Uma árvore saudável os teria posto para fora. Revele o segundo quando ele romper a parede, na segunda rodada.

      ## Ninguém é obrigado a vir aqui
      O ninho é uma sala lateral. Mas, se houver uma luta barulhenta no salão dos anéis, eles vêm olhar. E, enquanto estiverem aqui, machucam o Avô.

      ## A luta
      - O primeiro cospe ácido assim que houver duas pessoas em linha, e depois agarra uma delas com as mandíbulas.
      - O segundo aparece atrás do grupo e arrasta quem pegar para dentro de um buraco. Leva duas rodadas para chegar lá: tempo de segurar pelos pés.
      - Com menos de 10 pontos de vida, eles se enterram e não voltam.

      ## Sem luta
      - Eles seguem o menor tremor. Se alguém bater os pés na outra ponta do salão, estarão lá em um minuto, e aqui o caminho fica livre.
      - A batida do coração os confunde. Por uma rodada depois de cada uma, ficam surdos.
      - Não há nada de que gostem mais que madeira nova. Em Último Toco há um barril cheio de cabos, mas um machado de batalha já serve.

      ## O que há para achar
      - A [[Algibeira|algibeira]] de um anão que procurava ouro e achou, 260 po, e depois achou os ankhegs. Revele.
      - **Ácido**, dois frascos cheios, para quem tiver alguma coisa de vidro: com ele, o espinho fica menos firme. Um frasco dá vantagem em um puxão.
      - Três ovos. O Avô ficaria agradecido se eles fossem para outro lugar.
    `,
  },
  heart: {
    chapter: TREE,
    title: '28. O coração do Avô',
    text: prose`
      > O salão é grande como uma igreja, e dourado do chão ao teto. No meio, por cima de um anel de escuridão, está o coração: um nó de madeira do tamanho de uma carroça, com luz em todas as rachaduras. Ele bate. A luz vem, e vai, e vocês esperam, e começam a achar que não volta mais. Do lado dele sai um espinho negro, comprido como uma espada. Em volta do espinho, a madeira morreu.

      [[Mãe Espinheira]] está ao lado. Tirou o avental. Sem ele é mais alta, e tem casca nos braços, e os dedos não terminam onde dedos deviam terminar. “Eu pedi que ficassem para o jantar”, ela diz.

      ## O lugar
      - **O vão** em volta do coração tem 12 m de fundura, com seiva grossa embaixo: 3d6 de dano de concussão, e subir leva dois turnos, ou um com uma corda.
      - **Três raízes** servem de ponte. A do oeste é larga como uma carroça. As outras duas são estreitas: quem lutar nelas e for acertado faz uma salvaguarda de Destreza CD 10 ou fica pendurado na beirada.
      - **As sarças** na parede são as portas dela. Entra em uma e sai de outra. Quem queimar uma moita, com 5 de dano de fogo, fecha uma porta.
      - **As poças de seiva** são dele. Quem beber de uma recupera 2d8 + 2 pontos de vida, uma vez por pessoa. Ninguém paga por isso. Ele dá.
      - **As raízes em volta do coração** são [[Raiz Espinheira|raízes espinheiras]]. Duas estão à vista. As outras duas brotam na segunda rodada: revele.

      ## Cotovia
      Se ainda acreditar na bruxa, revele-a na raiz do oeste, com uma marreta na mão. Está esperando o coração bater, para doer menos. Uma frase verdadeira sobre o espinho basta, de qualquer um que tenha ajudado a ela ou ao pai. Se ninguém achar essa frase, ela bate na terceira rodada: o coração pula uma batida, e o primeiro puxão não vai contar.

      ## Antes do primeiro golpe
      Ela gostaria de conversar. Cada minuto é bom para ela, e ela sabe disso. Quem comeu à mesa dela pode passar ao lado e ir até o coração, e ela só pode olhar. **Deixe que tenham esse momento.** Depois siga para [[A luta com Mãe Espinheira]].
    `,
  },
  fight: {
    chapter: TREE,
    title: 'A luta com Mãe Espinheira',
    text: prose`
      Abra a ficha de [[Mãe Espinheira]] e deixe esta página ao lado.

      ## Como ela luta
      - Começa com **Chamar as Raízes** onde houver mais gente, e depois fica perto do espinho.
      - Laça quem estiver puxando, se a lei da mesa deixar. Se não deixar, manda uma raiz espinheira.
      - Quando está cercada, entra nas sarças e sai atrás de quem estiver conjurando magias.
      - Nunca encosta em quem comeu com ela e não a feriu. Ela **fala** com essas pessoas, e sabe o que dizer.

      ## Arrancar o espinho
      Uma ação, ao lado do coração: Força (Atletismo) CD 15. Cada tentativa custa 1d6 de dano perfurante, porque é um espinho. Puxar não é atacar: quem é hóspede continua hóspede. São precisos **três sucessos**.
      - **O primeiro:** o coração respira fundo. Ela não recupera mais pontos de vida.
      - **O segundo:** as raízes espinheiras soltam todo mundo e ficam quietas, e ela não consegue chamar outras.
      - **O terceiro:** saiu. Ela perde 30 pontos de vida e a casca dos braços, e ele acorda.
      - A mão de Germano, ou a de Cotovia, conta como **dois** sucessos. O [[Martelo de Germano|martelo dele]], usado como alavanca, dá vantagem. Ácido também, e uma corda com duas pessoas puxando.

      ## O nome dela
      Quem a chamar de **Urtiguinha** gasta uma ação bônus, e cada pessoa pode fazer isso uma vez. Ela tem que se virar e responder. Se quem chamar disser também alguma coisa verdadeira sobre aquela criança, ela fica um momento parada: o próximo ataque contra ela, ou o próximo puxão, tem vantagem.

      ## Quando chega à metade dos pontos de vida
      > “Eu cumpri a minha palavra!”, ela grita. “Toda a minha palavra, por trezentos anos! Quem de **vocês** pode dizer isso?”

      É verdade. Ela para de falar com eles e começa a quebrar coisas. Bate nas pontes de raiz: as estreitas aguentam dois golpes cada.

      ## Se der tudo errado
      - Ela não mata quem ainda pode pagar. Quem cair acorda na cozinha dela, muito velho, com um prato na frente, e os potes estão no cômodo ao lado.
      - A ursa-coruja, Faelin ou Amarílis podem chegar agora, conforme com quem o grupo foi bom.
      - Se o coração parar, a mata começa a andar naquela noite. São três dias até Último Toco. Ainda dá tempo de mais uma tentativa.

      ## O fim dela
      Com 0 pontos de vida, ou se alguém oferecer, ela volta a ser o que era: pequena, verde, com frio, de sapatos furados. As pessoas decidem. Ela aceita qualquer trato, e **cumpre**. Quando acabar, siga para [[O Avô acorda]].
    `,
  },
  wakes: {
    chapter: TREE,
    title: 'O Avô acorda',
    text: prose`
      > O espinho cai e vira pó antes de chegar ao fundo. Por um momento não há nada, nem luz nem som. Então o coração bate. Bate como uma porta que se escancara, e a luz sobe pela madeira, sobe, sobe, e muito acima de vocês oitocentos anos de folhas respiram ao mesmo tempo.

      Ele não fala. É uma árvore. Mas todos ouvem, na voz da pessoa mais velha que já amaram, uma palavra: **obrigado**. Então alguma coisa cai lá de cima e fica em cima do coração, dourada, ainda morna: a [[Bolota do Avô]]. Revele.

      ## O que muda
      - Os potes marcados com “A.” estouram, todos, um depois do outro. Parece aplauso.
      - A sebe em volta da casa floresce. O gato se senta diante da porta e espera alguém decidir de quem ele é.
      - Os caminhos ficam quietos. O que vai para a vila leva **meio dia**.

      ## As pessoas no caminho
      - **A Dama Silvaine** já soube. O salão está vazio quando eles passam, e a música parou. No trono há uma folha de prata e, debaixo dela, um bilhete: “Foi uma noite adorável.” Se Faelin estiver ali, ele pega a lamparina e fecha as portas.
      - **A ravina** é só uma ravina. As aranhas voltaram ao tamanho de uma mão e estão muito sem graça.
      - **A ursa-coruja** dá a volta. O grupo também. É assim que se faz entre vizinhos.
      - **Barnabé** está em cima de um pinheiro. Desta vez é por causa da vista.

      ## A bruxa
      Se estiver viva, está presa ao que prometeu, palavra por palavra: talvez as próprias pessoas da mesa tenham escrito. Se estiver morta, uma urtiga pequena nasceu junto ao coração, onde ela caiu. O Avô não a arrancou. A mata é dele.

      Siga para [[O portão continua aberto]].
    `,
  },
  home: {
    chapter: TREE,
    title: 'O portão continua aberto',
    text: prose`
      > O campo de tocos voltou a ser um campo, e alguém pôs o último toco de volta no lugar, no meio da estrada, com um jarro de flores em cima. O portão está aberto. Ao lado da fogueira está sentado um rapaz com uma calça que serve. Ele se levanta, corre até vocês, sem motivo nenhum, e volta correndo.

      ## Em Último Toco
      - **Neco** tem vinte e dois anos. Ficou com a manta. Amanhã vai comprar velas, mais do que alguém pode precisar.
      - **Odila** vai passando o fio vermelho pelas mãos até achar a ponta. Ele ficou bem mais comprido do que era. Ela vai tricotar o cobertor, afinal, com lugar para todo mundo.
      - **Cotovia** não cantarola mais. Mas vai todo fim de tarde até a beira da mata e conta a ela como foi o dia.
      - **Os outros potes** têm nomes. Alguns donos estão sentados à mesa. De outros, só há netos. Pergunte às pessoas o que elas fazem com esses.

      ## Germano
      Agora todo mundo sabe. A vila se sentou em círculo e quer ouvir o grupo antes de dizer qualquer coisa, porque foi ele que esteve lá. Não há teste para isso. O que disserem é o que acontece. Se não disserem nada, Cotovia se levanta, pega a serra grande e estende a outra ponta para o pai.

      ## O que eles ganham
      - As 100 po, inteiras. Ninguém diz de onde vieram as outras 40. O mascate olha para o teto.
      - Uma casa na beira da vila, a que tem a melhor vista para as árvores, pelo tempo que quiserem.
      - **Um lugar na cantiga.** As crianças já trocaram o último verso. Deixe que as pessoas da mesa escrevam.

      > Este ano não há tora. Houve uma votação. Odila traz a torta, alguém acha a rabeca, e quando a fogueira está baixa vocês ouvem, todos vocês, vindo lá de baixo do chão: lento, fundo e muito satisfeito.

      Dê a cada pessoa um momento para contar o que o seu personagem faz naquela noite, e de manhã.
    `,
  },
  after: {
    chapter: TREE,
    title: 'Se a campanha continuar',
    text: prose`
      Os personagens são heróis de 5º nível, e uma árvore de oitocentos anos lhes deve um favor.

      - **O rio.** Alguém o convenceu a afogar uma corte. Prometeram alguma coisa em troca, e ninguém pagou. Nesta primavera ele saiu do leito e está vindo cobrar.
      - **As outras freguesas.** O mascate vendeu potes para mais três cozinhas. Tem os endereços. Não se orgulha disso.
      - **O trono vazio.** Faelin encontrou uma carta dos elfos que foram embora antes do baile. Eles têm netos. Querem voltar para casa, e há um homem-lagarto morando no barco.
      - **A bolota.** Ela quer ser plantada. Todo mundo que ouve falar dela conhece o lugar perfeito, e dois desses trouxeram soldados.
      - **Os repolhos.** Uma plaquinha do jardim tinha o nome de um dos personagens. A data nela é de **trinta anos atrás**.
      - **Outra estrada.** O sátiro Bardana ouviu falar de uma montanha que solta fumaça e de uma vila com três carvalhos. É “O Dragão do Monte Cinza”, outra campanha pronta. Ela começa no 1º nível, então deixe as lutas mais difíceis, ou comece de novo com outros heróis.
    `,
  },
};

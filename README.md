# Map & Mist

Plataforma web para mestrar e jogar RPG de mesa: campanhas, mapas com tokens, fichas, dados e ferramentas do mestre. O primeiro sistema é **D&D 5e**; outros vêm depois. A interface, as regras e as campanhas prontas existem em inglês, que é o padrão, e em português.

Por enquanto tudo roda localmente. O que já existe e o que falta está em [docs/ROADMAP.md](docs/ROADMAP.md).

## Rodar no computador

Tudo roda em contêineres: só precisa do Docker aberto.

1. `docker compose up -d --build --wait` constrói as imagens, aplica as migrações pendentes e sobe tudo.
2. Abra http://mapandmist.localhost, sem porta.

Rode o mesmo comando depois de mudar o código. O projeto aparece no Docker como `mapandmist`:

| Contêiner            | O que faz                                                          |
| -------------------- | ------------------------------------------------------------------ |
| `mapandmist-web`     | O site (nginx, porta 80), que repassa a API e as mesas ao servidor |
| `mapandmist-server`  | O servidor, sem porta aberta para fora do Docker                   |
| `mapandmist-migrate` | Aplica as migrações e termina; é normal aparecer parado            |
| `mapandmist-db`      | O banco (PostgreSQL, porta 5433)                                   |

Para testar com duas pessoas no mesmo computador, abra http://mestre.localhost e http://jogador.localhost: cada endereço tem seu próprio login.

`docker compose down` para tudo e mantém os dados. `docker compose down -v` **apaga** contas e campanhas.

## Desenvolver

Para ver cada mudança na hora, rode o servidor e o site fora do Docker, com o mesmo banco. Precisa também de Node.js 24 e pnpm 12.18.0 (`npm install --global pnpm@12.18.0`).

Na primeira vez:

1. `pnpm install`
2. Copie `apps/server/.env.example` para `apps/server/.env`.

Sempre:

1. `docker compose stop server web` para os contêineres do servidor e do site, para não haver dois servidores no mesmo banco.
2. `pnpm db:up` sobe só o banco.
3. `pnpm dev` aplica as migrações pendentes e sobe o servidor (porta 3100) e o site (porta 5180).
4. Abra http://localhost:5180.

O link de convite usa o endereço em que o mestre abriu o site, então com `localhost` ele só funciona neste computador. Para jogar na mesma rede, suba o servidor e o site em dois terminais, com `pnpm --filter @app/server dev` e `pnpm --filter @app/web dev --host`, e abra o site pelo endereço de rede que aparece.

As imagens enviadas ficam em `apps/server/uploads`, fora do banco. Uma cópia de segurança precisa dos dois.

## Comandos

| Comando                                | O que faz                                                     |
| -------------------------------------- | ------------------------------------------------------------- |
| `pnpm check`                           | Formatação, lint, tipos, testes e build, como na CI           |
| `pnpm test`                            | Só os testes (os do servidor usam o banco `tabletop_test`)    |
| `pnpm format`                          | Formata os arquivos                                           |
| `pnpm --filter @app/server db:migrate` | Cria uma migração (pede um nome) após mudar o `schema.prisma` |
| `pnpm --filter @app/adventures draw`   | Desenha de novo os mapas das campanhas prontas                |
| `pnpm --filter @app/artwork draw`      | Desenha as imagens da plataforma que faltam (veja abaixo)     |
| `pnpm --filter @app/artwork draw:site` | Desenha as cenas e os emblemas do site, pela mesma conta      |

## Estrutura

```text
apps/server           API (NestJS + Prisma + PostgreSQL): contas, mesas, campanhas, convites, história, mapas, névoa, tokens, fichas, retratos, criaturas, itens e conversa; mesas em tempo real (Colyseus), com a iniciativa
apps/web              site (React + Vite); o mapa é desenhado com PixiJS, e os dados que se jogam com a mão, com three.js e cannon-es; os textos da interface ficam em `src/copy`, um arquivo por idioma
packages/shared       contratos usados pelos dois: validação, limites, tipos e o nome do produto
packages/dice         notação e rolagem de dados, sem regras de nenhum sistema
packages/dnd5e        regras de D&D 5e: ficha, testes, ataques, pontos de vida, equipamento, magias e criaturas, e a lista de idiomas; os monstros do SRD ficam em `@app/dnd5e/monsters`, e os itens e magias em `@app/dnd5e/compendium`, um arquivo por idioma
packages/adventures   campanhas prontas: textos nos dois idiomas, criaturas, itens, posições e os mapas, desenhados por código
packages/artwork      imagens de criaturas, itens e heróis que vêm com a plataforma, e as do próprio site, a descrição de cada uma e o programa que as desenha pelo Codex
```

## Desenhar as imagens da plataforma

As imagens já vêm no repositório. Para fazer uma nova ou refazer uma ruim, é preciso ter o Codex instalado e conectado a uma conta do ChatGPT que gere imagens; o uso conta no limite do plano.

1. Escreva ou mude a descrição, em inglês, em `packages/artwork/src`: `descriptions.ts` (criaturas e pessoas da história), `hero-descriptions.ts` (retratos sugeridos para personagens; um novo também precisa do nome nos dois arquivos de `apps/web/src/copy`) ou `item-descriptions.ts` (itens; em `OPEN_ITEMS`, os que têm uma segunda imagem, de aberto; em `STORY_ITEMS`, os que só existem em uma campanha pronta).
2. Rode `pnpm --filter @app/artwork draw`, que desenha as que faltam, ou ponha os nomes no fim para refazê-las: `pnpm --filter @app/artwork draw goblin longsword`. Um nome que é de criatura e de item, como `elephant`, refaz os dois; `items/elephant` refaz só o item, e `open/chest`, só o baú aberto.

Para refazer armas sem magia, agrupe só essas armas no comando, por exemplo `pnpm --filter @app/artwork draw items/dagger items/longbow`. O programa pede ícones em guache com margem para o recorte. Folhas que misturam armas com outros itens usam o estilo geral do compêndio.

As imagens do próprio site (cenas, emblemas das conquistas e figuras de como se joga) têm a descrição em `site-descriptions.ts` e saem com `pnpm --filter @app/artwork draw:site`; sem nomes no fim, ele refaz todas. Para corrigir um detalhe de uma cena (`mist`, `table` ou a capa de uma campanha pronta) sem perder a composição, diga em inglês o que mudar na variável `FIX` e ponha o nome da cena no fim; mude também a descrição. O logo não vem daí: é código, em `apps/web/src/brand/Logo.tsx` e `apps/web/public/favicon.svg`.

O gerador de imagens pode recusar um pedido. Nesse caso o programa mostra o motivo e segue para o próximo, e o que ficou sem imagem mostra o símbolo.

Se o comando `codex` não estiver no caminho do sistema, ponha o endereço do programa na variável `CODEX`. O programa para quando o plano chega a 85% do limite de cinco horas ou a 60% do semanal (`HOURS_MAX` e `WEEK_MAX`); rode de novo depois para continuar.

## Escolher o idioma

O site abre em inglês. Para mudar, escolha “Português” no menu da sua imagem, no alto da página, no seu perfil ou na tela de entrada. A escolha fica na sua conta.

Cada pessoa usa a mesa no seu idioma: botões, regras, monstros, itens e magias mudam, com pés e libras em inglês e metros e quilos em português. O que as pessoas escreveram, como nomes, anotações e a história, fica como foi escrito.

Este guia usa os nomes dos botões em português.

## Abrir a mesa ou procurar uma

Toda mesa começa privada: as pessoas entram pelo link de convite. Para abri-la, crie ou edite a mesa e, em “Quem pode entrar”, escolha “Pública: entrada livre”, em que qualquer pessoa com conta entra na hora, até acabarem as vagas, ou “Pública: por pedido”, em que você ou o mestre aceita cada um. As duas aparecem em “Procurar”, e os pedidos, na página inicial e no lobby da mesa. Quem é de fora não vê os jogadores, os mapas nem a história.

Para deixar outra pessoa mestrar ou cuidar da mesa, use “Passar papéis” no lobby. As regras estão em [docs/MESAS.md](docs/MESAS.md).

## Começar por uma campanha pronta

Em “Aventuras”, escolha uma e clique em “Jogar com um grupo”, para criar a mesa e já convidar os jogadores, ou em “Preparar antes”, para ler e mudar a história e criar a mesa depois. Nos dois casos, você é o mestre de uma cópia dela:

| Campanha                | Níveis | Jogadores | Duração        |
| ----------------------- | ------ | --------- | -------------- |
| A Torre Apagada         | 1      | 1 a 3     | Uma noite      |
| A Valsa da Oitava Ponte | 1 a 4  | 1 a 3     | 4 a 6 sessões  |
| O Moinho sem Vento      | 1      | 3 a 5     | Uma noite      |
| O Dragão do Monte Cinza | 1 a 5  | 3 a 5     | 6 a 9 sessões  |
| O Inverno sem Fim       | 1 a 5  | 3 a 5     | 7 a 10 sessões |
| O Sol Enterrado         | 1 a 5  | 3 a 5     | 7 a 10 sessões |
| O Capitão Afogado       | 1 a 5  | 3 a 5     | 7 a 10 sessões |
| O Coração da Mata Velha | 1 a 5  | 3 a 5     | 7 a 10 sessões |

As quatro últimas têm cada uma o seu ambiente: neve, deserto, mar e floresta densa. Cada uma traz seis mapas e quatro personagens prontos só dela.

“A Valsa da Oitava Ponte” é a história longa para poucos: cinco noites em uma cidade que dança dormindo, cada uma com o seu mapa, e quatro personagens prontos só dela. Pare no fim de qualquer noite e continue outro dia.

“A Torre Apagada” e “A Valsa da Oitava Ponte” também podem ser jogadas sem mestre: escolha “Jogar sozinho(a)”. As páginas da história conduzem o jogo, e “Ver como jogador(a)”, nas ferramentas da mesa, esconde o que a névoa cobre e o que está oculto. Esse botão existe em toda campanha que você mestra, e a escolha fica guardada no navegador. Os trechos da história que entregam uma surpresa aparecem borrados: clique em um para ler. Nas suas páginas, escreva `||assim||`. Quem joga sozinho também vê borradas, em “Mapas”, as miniaturas dos mapas em que não está.

A cópia vem no idioma em que você está usando o site e fica nele, mesmo que você troque depois.

Convide os jogadores pelo link da mesa e mostre o primeiro mapa quando quiser. Ao entrar no jogo, cada pessoa escolhe quem vai ser: um dos quatro prontos, um que já tem ou um novo. Quem joga sozinho escolhe do mesmo jeito, e os outros saem do mapa. Dá para trocar depois, em “Fichas”.

Os prontos têm a marca “Os jogadores podem escolher este personagem”, em “Editar ficha”. Em uma cópia começada antes de 29/12/2026, marque-a em cada um para que os jogadores os vejam.

Os monstros e os tesouros já estão no lugar. O que está enterrado ou com alguém vem oculto: quando o grupo achar, clique no item e em “Revelar”, e quem estiver ao lado pode pegar. O que está em um baú aparece quando alguém o abre; se ele estiver trancado, só você abre.

## Criar uma campanha sua

Tudo o que uma campanha pronta tem pode ser feito pelo site, menos desenhar: faça as imagens e os mapas no programa que preferir e envie. Servem PNG, JPG e WebP de até 25 MB.

1. **Campanha:** em “Campanhas”, clique em “Nova campanha”. A capa pode ser uma imagem sua ou um mapa desenhado na hora. Depois, “Abrir e preparar” leva à mesa, e os jogadores não veem nada até você mostrar um mapa.
2. **Mapas:** em “Mapas”, clique em “Enviar mapa”. Com o tamanho em quadrados no nome do arquivo, como “Taverna 30x20.png”, a grade já vem certa. Sem isso, abre-se “Ajustar mapa”: se a imagem já tem quadrados desenhados, use “Alinhar pelo mapa” e marque 3 × 3 deles. Imagens maiores são reduzidas para 6144 pixels no lado maior.
3. **História:** em “História”, crie as páginas e escreva o capítulo de cada uma. “Inserir link” põe no texto um link para um capítulo inteiro ou para outra página; os nomes de criaturas, itens e magias entre colchetes duplos, como `[[Goblin]]`, também viram links. “Como escrever” mostra o resto da marcação. O link que não abre nada fica sublinhado em vermelho.
4. **Criaturas e itens:** no compêndio, use os do SRD, “Copiar e adaptar” ou crie do zero, com a sua imagem. “Pôr no mapa” coloca cada um no lugar. Com um baú selecionado, o que você puser vai para dentro dele. A quantidade, a anotação e as moedas mudam na ficha do item no mapa.
5. **Personagens prontos:** em “Fichas”, crie cada um e marque “Os jogadores podem escolher este personagem”. Quem entrar na mesa escolhe entre eles ou cria o seu.
6. **Névoa e pinos:** cubra o que os jogadores não devem ver e use “Pôr no mapa” nas páginas que contam o que há em cada lugar.

Para mudar depois:

- **Trocar a imagem de um mapa**, em “Ajustar mapa”, mantém os tokens, a névoa e os pinos.
- **“Reordenar”**, nos mapas e na história, muda a ordem. Sem um mapa mostrado, a mesa abre no primeiro.
- **O lápis ao lado do capítulo** muda o nome em todas as páginas dele. Os links para um capítulo ou uma página acompanham o nome novo.

Quando estiver pronta, “Criar mesa”, na página da campanha, gera o convite para os jogadores.

## Conversar na mesa

A conversa tem duas abas:

- **Todos:** o que o grupo inteiro lê.
- **Particular:** o que só você e o mestre veem. O mestre escolhe em “Quem vê” se escreve só para si ou para um jogador.

A aba aberta diz para quem vai o que você escreve, e cada uma guarda o seu rascunho. Quando chega algo na outra, a mensagem aparece por um instante e a aba mostra quantas há para ler. O mestre lê tudo o que é particular.

## Rolar dados

Na conversa da mesa, clique nos dados ou escreva:

| Comando             | O que faz                                        |
| ------------------- | ------------------------------------------------ |
| `/r 2d6+3`          | Rola para quem lê a aba aberta                   |
| `/r 1d20+5 # Queda` | O que vem depois de `#` é o motivo da rolagem    |
| `/r 4d6kh3`         | Fica com os 3 maiores (`kl` fica com os menores) |
| `/gmr 1d20`         | Só quem rolou e o mestre veem                    |

Na ficha, cada número que pode ser rolado é um botão, e “Quem vê”, ali, diz para quem.

### Jogar os dados com a mão

Em “Dados 3D”, na conversa ou na ficha, escolha:

- **Ver os que os outros jogam** (como vem): suas rolagens saem na hora, e os dados que alguém jogar aparecem na sua mesa.
- **Jogar os meus com a mão:** os dados do que você escrever na conversa ou clicar na ficha ficam na mesa. Pegue-os com o mouse ou o dedo, arraste e solte. A direção, a força e o giro são os do seu movimento, e o resultado continua sorteado pelo servidor.
- **Desligados:** só a conversa.

A escolha vale para este navegador. O resultado entra na conversa quando os dados param. Sem o mouse, aperte Enter ou use “Jogar por mim”; Esc guarda os dados. Uma rolagem particular só mostra os dados a quem pode vê-la.

Vão à mão até 12 dados de 4, 6, 8, 10, 12, 20 ou 100 lados; o d100 são dois e conta como dois. Outras rolagens, a iniciativa do painel de combate e o dado de vida ao subir de nível saem como antes.

## Dar um rosto ao personagem

Escolha o retrato ao criar a ficha ou, depois, clicando no círculo ao lado do nome.

- **Pôr imagem:** escolha um arquivo, cole com Ctrl+V ou solte na janela. Depois arraste e aproxime até o rosto preencher o círculo: é essa parte que aparece no token.
- **Retratos sugeridos:** há 36 prontos, com todas as raças e classes do SRD. Escolher um muda só a imagem, não a raça nem a classe.
- **Ajustar o token** muda só o recorte.

## Criar e guardar personagens

Em “Personagens”, no menu, ficam os seus, com ou sem campanha:

- **Criar personagem** faz um novo, passo a passo: raça, classe, atributos, passado e perícias, magias, equipamento, nome e rosto. Escolhidas a raça e a classe, o resto já vem sugerido: mude o que quiser ou clique em “Usar as sugestões e terminar”. A vida, a CA e os bônus são calculados. Na mesa, “Criar o meu” abre os mesmos passos.
- **Preencher uma ficha em branco**, no primeiro passo, serve para uma raça ou classe que não está nas regras livres, ou para um nível mais alto.
- **Na ficha dele** você edita, troca itens e magias e sobe de nível. Os dados ficam para a mesa.
- **Guardar um de uma campanha:** abra a ficha na mesa e clique em “Guardar nos meus personagens”. Vale também para um personagem pronto, quando ele é seu ou quando você é o mestre e ninguém joga com ele. A primeira mudança que você fizer na cópia a separa da campanha.
- **Privado ou na galeria:** todos começam privados. Na galeria, qualquer pessoa com conta vê o retrato, a aparência e o seu nome, e pode copiar a ficha inteira. O seu não muda, e dá para tirá-lo de lá.
- **Copiar da galeria:** ela também tem os personagens das campanhas prontas, para usar como base. A cópia é sua, e você muda o que quiser nela.

Quem pode abrir o seu perfil vê ali o nome, a classe e o retrato de todos, também dos privados. Você fecha o perfil nas preferências dele.

## Subir de nível

Na ficha, clique em “Subir para o nível 2” (ou o próximo). A janela mostra o que muda, faz as contas e pergunta só o que é escolha sua: pontos de vida pela média ou no dado, aumentos de atributo, perícias e quais poderes anotar. Depois ela diz quantas magias escolher.

As regras livres têm um só caminho por classe (domínio, arquétipo e afins). Se o seu for outro, ou se o personagem tiver mais de uma classe, escreva essa parte em “Editar ficha”.

## Levar um personagem a outra campanha

1. Em “Personagens”, clique em “Levar a uma campanha” e escolha qual. Na mesa, o mesmo caminho é “Trazer um meu”, no painel de fichas.
2. Decida se os itens e as moedas vão junto. As magias vão sempre.

Só entram personagens nas campanhas que aceitam. O mestre decide isso em “Os jogadores podem trazer os próprios personagens”, ao criar ou editar a campanha; vem desligado.

Os tokens da ficha mudam junto. O mestre pode dar uma imagem própria a um token em “Editar”; “Tirar imagem” traz o rosto de volta.

## Usar itens e magias

- **Compêndio:** busque itens e magias por nome, com ou sem acentos, em português ou inglês. O “+” põe na ficha escolhida em “Quem recebe”; o jogador escolhe entre as fichas dele. “Copiar e adaptar” cria uma versão sua.
- **Inventário:** o escudo ao lado de um item o equipa. Armas equipadas aparecem em “Ataques”, e armaduras mudam a CA. Clique no item para mudar a quantidade, a sintonia, a anotação ou o próprio item.
- **Magias:** para quem conjura, escolha em “Editar ficha” o atributo de conjuração e os espaços de cada nível. Abra uma magia, escolha o espaço e clique em “Conjurar”: ela aparece na conversa e o espaço é gasto. As bolinhas da ficha também gastam e devolvem espaços, e “Descanso longo” recupera todos.
- **Itens do mestre:** “Novo item”, no compêndio, cria um item da campanha, que os jogadores só veem quando você o põe em uma ficha.
- **Itens no mapa:** no compêndio, o mestre clica no pino ao lado do item, ou em “Pôr no mapa” na página dele, que também pede a quantidade. Para pegar, o jogador chega ao lado com o seu token, clica no item e em “Pegar”: ele vai para a ficha e sai do mapa. Se o personagem estiver em cima do item, clique de novo no mesmo lugar para selecionar o que está embaixo. O mestre dá o item a qualquer personagem pela mochila, na barra do token.
- **Largar um item:** abra o item na ficha e clique em “Largar ou entregar”. Ele cai ao lado do token do personagem, e quem estiver perto pode pegá-lo. Se houver vários, escolha quantos. Ou arraste o item do inventário até o mapa: o jogador o larga na área acesa em volta do token, e o mestre em qualquer lugar. Com o dedo, segure o item antes de arrastar. Só dá para largar quando o personagem está no mapa.
- **Guardar ou entregar um item:** arraste-o até um baú aberto ou até o token de outro personagem, ao lado do seu; a legenda diz o que vai acontecer. Ou escolha “Para onde” em “Largar ou entregar”. O mestre também guarda em baús fechados e entrega a qualquer personagem com ficha.
- **Moedas:** um item do mapa pode levar moedas, que vão para a bolsa de quem o pegar. O mestre as põe ou muda na ficha do token, no lápis ao lado das moedas.
- **Baús:** ponha um baú no mapa e, com ele selecionado, adicione itens pelo compêndio: vão para dentro dele. Um item que já está no mapa entra por “Guardar”, na barra do token, e sai por “Tirar para o mapa”. Qualquer item vira um baú com “Guarda outros itens”, em “Editar”; sem “Os jogadores podem abrir”, ele fica trancado. O jogador que está ao lado abre, e todos veem o que há dentro, para pegar um por um ou tudo de uma vez. O baú, o barril e a mochila mudam de imagem quando estão abertos; uma imagem que você enviou continua a mesma.
- **Dividir moedas:** a mão com moedas, no baú aberto ou na bolsa da ficha, divide entre os personagens que você marcar, trocando por moedas menores as que não dão para todos.
- **Item misterioso:** em “Editar”, na barra do token, mude o nome e tire a imagem: é só isso que os jogadores veem até alguém pegar. Ali também dá para impedir que peguem. O botão da ficha, na mesma barra, mostra ao mestre o que o item é.
- **Imagens:** cada item do SRD tem sua própria ilustração. As magias mostram o símbolo da escola. Para trocar a imagem de um item, o mestre pode abri-lo no compêndio e clicar em “Trocar imagem”. “Voltar à imagem original” desfaz a troca. Um item criado do zero mostra o símbolo da categoria até você pôr uma imagem.

## Mestrar com história, bestiário, névoa e iniciativa

- **História:** escreva em páginas, divididas em capítulos, o que está acontecendo e o que há em cada lugar. “Pôr no mapa” cria um pino que abre a página. Os trechos para ler em voz alta têm um botão que os envia aos jogadores, e “Como escrever”, no formulário, mostra a marcação. Só o mestre vê a história e os pinos.
- **Bestiário:** em “Criaturas”, no compêndio, busque um monstro, com ou sem acentos, em português ou inglês, e ponha no mapa. Selecione o token e clique na vida dele para abrir a ficha: ali você aplica dano e cura, e rola clicando nos números do texto. “Copiar e adaptar” cria uma criatura sua a partir de qualquer outra.
- **Imagem das criaturas:** cada monstro tem a sua, que aparece no token. “Trocar imagem”, na página da criatura, muda os tokens que mostravam a anterior e vale para os próximos; “Voltar à imagem original” desfaz. Uma criatura escrita do zero mostra o símbolo do tipo dela, como fera ou morto-vivo, até você pôr uma imagem. Para mudar um token só, selecione-o e clique em “Editar”: ali você escolhe outra imagem, outro símbolo ou só a inicial do nome. O símbolo e a imagem aparecem para os jogadores, então troque-os se a criatura estiver disfarçada.
- **Névoa:** cubra o mapa antes de mostrá-lo aos jogadores. Depois arraste para revelar ou cobrir. Com Alt, o retângulo não encaixa na grade. No celular, dois dedos movem o mapa; no computador, use o botão do meio.
- **Iniciativa:** coloque os tokens na ordem pelo painel ou pela barra do token selecionado. Cada jogador rola pelo seu. A iniciativa rolada pela ficha, com vantagem ou não, também conta, desde que o token esteja ligado à ficha e ainda não tenha rolado.

## Atribuição

As regras usam o SRD 5.1, e a licença dele pede este texto:

> This work includes material taken from the System Reference Document 5.1 (“SRD 5.1”) by Wizards of the Coast LLC and available at https://dnd.wizards.com/resources/systems-reference-document. The SRD 5.1 is licensed under the Creative Commons Attribution 4.0 International License available at https://creativecommons.org/licenses/by/4.0/legalcode.

Os monstros, os itens e as magias do SRD foram reorganizados para este projeto. A versão em português é tradução nossa, com as distâncias em metros e os pesos em quilos.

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
apps/server           API (NestJS + Prisma + PostgreSQL): contas, campanhas, convites, história, mapas, névoa, tokens, fichas, retratos, criaturas, itens e conversa; mesas em tempo real (Colyseus), com a iniciativa
apps/web              site (React + Vite); o mapa é desenhado com PixiJS; os textos da interface ficam em `src/copy`, um arquivo por idioma
packages/shared       contratos usados pelos dois: validação, limites, tipos e o nome do produto
packages/dice         notação e rolagem de dados, sem regras de nenhum sistema
packages/dnd5e        regras de D&D 5e: ficha, testes, ataques, pontos de vida, equipamento, magias e criaturas, e a lista de idiomas; os monstros do SRD ficam em `@app/dnd5e/monsters`, e os itens e magias em `@app/dnd5e/compendium`, um arquivo por idioma
packages/adventures   campanhas prontas: textos nos dois idiomas, criaturas, itens, posições e os mapas, desenhados por código
packages/artwork      imagens de criaturas, itens e heróis que vêm com a plataforma, e as do próprio site, a descrição de cada uma e o programa que as desenha pelo Codex
```

## Desenhar as imagens da plataforma

As imagens já vêm no repositório. Para fazer uma nova ou refazer uma ruim, é preciso ter o Codex instalado e conectado a uma conta do ChatGPT que gere imagens; o uso conta no limite do plano.

1. Escreva ou mude a descrição, em inglês, em `packages/artwork/src`: `descriptions.ts` (criaturas e pessoas da história), `hero-descriptions.ts` (retratos sugeridos para personagens; um novo também precisa do nome nos dois arquivos de `apps/web/src/copy`) ou `item-descriptions.ts` (itens, e em `OPEN_ITEMS` os que têm uma segunda imagem, de aberto).
2. Rode `pnpm --filter @app/artwork draw`, que desenha as que faltam, ou ponha os nomes no fim para refazê-las: `pnpm --filter @app/artwork draw goblin longsword`. Um nome que é de criatura e de item, como `elephant`, refaz os dois; `items/elephant` refaz só o item, e `open/chest`, só o baú aberto.

Para refazer armas sem magia, agrupe só essas armas no comando, por exemplo `pnpm --filter @app/artwork draw items/dagger items/longbow`. O programa pede ícones em guache com margem para o recorte. Folhas que misturam armas com outros itens usam o estilo geral do compêndio.

As imagens do próprio site (cenas, emblemas das conquistas e figuras de como se joga) têm a descrição em `site-descriptions.ts` e saem com `pnpm --filter @app/artwork draw:site`; sem nomes no fim, ele refaz todas. Para corrigir um detalhe de uma cena (`mist`, `table` ou a capa de uma campanha pronta) sem perder a composição, diga em inglês o que mudar na variável `FIX` e ponha o nome da cena no fim; mude também a descrição. O logo não vem daí: é código, em `apps/web/src/brand/Logo.tsx` e `apps/web/public/favicon.svg`.

O gerador de imagens pode recusar um pedido. Nesse caso o programa mostra o motivo e segue para o próximo, e o que ficou sem imagem mostra o símbolo.

Se o comando `codex` não estiver no caminho do sistema, ponha o endereço do programa na variável `CODEX`. O programa para quando o plano chega a 85% do limite de cinco horas ou a 60% do semanal (`HOURS_MAX` e `WEEK_MAX`); rode de novo depois para continuar.

## Escolher o idioma

O site abre em inglês. Para mudar, escolha “Português” no menu da sua imagem, no alto da página, no seu perfil ou na tela de entrada. A escolha fica na sua conta.

Cada pessoa usa a mesa no seu idioma: botões, regras, monstros, itens e magias mudam, com pés e libras em inglês e metros e quilos em português. O que as pessoas escreveram, como nomes, anotações e a história, fica como foi escrito.

Este guia usa os nomes dos botões em português.

## Começar por uma campanha pronta

Na página inicial, em “Prontas para jogar”, escolha uma e clique em “Começar esta campanha”. Você vira o mestre de uma cópia dela, com a história aberta na primeira página:

| Campanha                | Níveis | Duração       |
| ----------------------- | ------ | ------------- |
| O Moinho sem Vento      | 1      | Uma noite     |
| O Dragão do Monte Cinza | 1 a 5  | 6 a 9 sessões |

A cópia vem no idioma em que você está usando o site e fica nele, mesmo que você troque depois.

Convide os jogadores pelo link da campanha, dê a cada um a sua ficha e mostre o primeiro mapa quando quiser. Há quatro personagens prontos para quem não tiver o seu.

Os monstros e os tesouros já estão no lugar. O que está enterrado ou com alguém vem oculto: quando o grupo achar, clique no item e em “Revelar”, e quem estiver ao lado pode pegar. O que está em um baú aparece quando alguém o abre; se ele estiver trancado, só você abre.

## Rolar dados

Na conversa da mesa, clique nos dados ou escreva:

| Comando             | O que faz                                        |
| ------------------- | ------------------------------------------------ |
| `/r 2d6+3`          | Rola para quem estiver escolhido em “Quem vê”    |
| `/r 1d20+5 # Queda` | O que vem depois de `#` é o motivo da rolagem    |
| `/r 4d6kh3`         | Fica com os 3 maiores (`kl` fica com os menores) |
| `/gmr 1d20`         | Só quem rolou e o mestre veem                    |

Na ficha, cada número que pode ser rolado é um botão.

## Dar um rosto ao personagem

Escolha o retrato ao criar a ficha ou, depois, clicando no círculo ao lado do nome.

- **Pôr imagem:** escolha um arquivo, cole com Ctrl+V ou solte na janela. Depois arraste e aproxime até o rosto preencher o círculo: é essa parte que aparece no token.
- **Retratos sugeridos:** há 16 prontos, com todas as raças e classes do SRD. Escolher um muda só a imagem, não a raça nem a classe.
- **Ajustar o token** muda só o recorte.

## Levar um personagem a outra campanha

1. No seu perfil, clique em “Guardar no perfil” ao lado do personagem. A cópia fica com você mesmo se a campanha acabar.
2. Clique em “Levar a uma campanha” e escolha qual. Na mesa, o mesmo caminho é “Trazer do perfil”, no painel de fichas.
3. Decida se os itens e as moedas vão junto. As magias vão sempre.

Só entram personagens nas campanhas que aceitam. O mestre decide isso em “Os jogadores podem trazer personagens do perfil”, ao criar ou editar a campanha; vem desligado.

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

- **História:** escreva em páginas o que está acontecendo e o que há em cada lugar. “Pôr no mapa” cria um pino que abre a página. Os trechos para ler em voz alta têm um botão que os envia aos jogadores, e “Como escrever”, no formulário, mostra a marcação. Só o mestre vê a história e os pinos.
- **Bestiário:** em “Criaturas”, no compêndio, busque um monstro, com ou sem acentos, em português ou inglês, e ponha no mapa. Selecione o token e clique na vida dele para abrir a ficha: ali você aplica dano e cura, e rola clicando nos números do texto. “Copiar e adaptar” cria uma criatura sua a partir de qualquer outra.
- **Imagem das criaturas:** cada monstro tem a sua, que aparece no token. “Trocar imagem”, na página da criatura, muda os tokens que mostravam a anterior e vale para os próximos; “Voltar à imagem original” desfaz. Uma criatura escrita do zero mostra o símbolo do tipo dela, como fera ou morto-vivo, até você pôr uma imagem. Para mudar um token só, selecione-o e clique em “Editar”: ali você escolhe outra imagem, outro símbolo ou só a inicial do nome. O símbolo e a imagem aparecem para os jogadores, então troque-os se a criatura estiver disfarçada.
- **Névoa:** cubra o mapa antes de mostrá-lo aos jogadores. Depois arraste para revelar ou cobrir. Com Alt, o retângulo não encaixa na grade. No celular, dois dedos movem o mapa; no computador, use o botão do meio.
- **Iniciativa:** coloque os tokens na ordem pelo painel ou pela barra do token selecionado. Cada jogador rola pelo seu. A iniciativa rolada pela ficha, com vantagem ou não, também conta, desde que o token esteja ligado à ficha e ainda não tenha rolado.

## Atribuição

As regras usam o SRD 5.1, e a licença dele pede este texto:

> This work includes material taken from the System Reference Document 5.1 (“SRD 5.1”) by Wizards of the Coast LLC and available at https://dnd.wizards.com/resources/systems-reference-document. The SRD 5.1 is licensed under the Creative Commons Attribution 4.0 International License available at https://creativecommons.org/licenses/by/4.0/legalcode.

Os monstros, os itens e as magias do SRD foram reorganizados para este projeto. A versão em português é tradução nossa, com as distâncias em metros e os pesos em quilos.

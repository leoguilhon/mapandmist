# Map & Mist

A web platform for running and playing tabletop RPGs: campaigns, maps with tokens, character sheets, dice, and tools for the game master. The first system is **D&D 5e**; others come later. The interface, the rules, and the ready campaigns exist in English, the default, and in Portuguese.

For now everything runs locally. What already exists and what is still missing is in [docs/ROADMAP.md](docs/ROADMAP.md), in Portuguese like the rest of the `docs` folder.

## Run it on your computer

Everything runs in containers: you only need Docker open.

1. `docker compose up -d --build --wait` builds the images, applies the pending migrations, and starts everything.
2. Open http://mapandmist.localhost, without a port.

Run the same command after changing the code. The project shows up in Docker as `mapandmist`:

| Container            | What it does                                                             |
| -------------------- | ------------------------------------------------------------------------ |
| `mapandmist-web`     | The site (nginx, port 80), which passes the API and tables to the server |
| `mapandmist-server`  | The server, with no port open outside of Docker                          |
| `mapandmist-migrate` | Applies the migrations and ends; it is normal to see it stopped          |
| `mapandmist-db`      | The database (PostgreSQL, port 5433)                                     |

To test with two people on the same computer, open http://mestre.localhost and http://jogador.localhost: each address has its own sign-in.

`docker compose down` stops everything and keeps the data. `docker compose down -v` **deletes** accounts and campaigns.

## Develop

To see each change right away, run the server and the site outside of Docker, with the same database. You also need Node.js 24 and pnpm 12.18.0 (`npm install --global pnpm@12.18.0`).

The first time:

1. `pnpm install`
2. Copy `apps/server/.env.example` to `apps/server/.env`.

Every time:

1. `docker compose stop server web` stops the server and site containers, so that there aren’t two servers on the same database.
2. `pnpm db:up` starts only the database.
3. `pnpm dev` applies the pending migrations and starts the server (port 3100) and the site (port 5180).
4. Open http://localhost:5180.

The invite link uses the address at which the game master opened the site, so with `localhost` it only works on this computer. To play on the same network, start the server and the site in two terminals, with `pnpm --filter @app/server dev` and `pnpm --filter @app/web dev --host`, and open the site at the network address that appears.

Uploaded images are kept in `apps/server/uploads`, outside of the database. A backup needs both.

## Commands

| Command                                | What it does                                                         |
| -------------------------------------- | -------------------------------------------------------------------- |
| `pnpm check`                           | Formatting, lint, types, tests, and build, as in CI                  |
| `pnpm test`                            | Only the tests (the server’s use the `tabletop_test` database)       |
| `pnpm format`                          | Formats the files                                                    |
| `pnpm --filter @app/server db:migrate` | Creates a migration (asks for a name) after changing `schema.prisma` |
| `pnpm --filter @app/adventures draw`   | Draws the maps of the ready campaigns again                          |
| `pnpm --filter @app/artwork draw`      | Draws the platform’s missing pictures (see below)                    |
| `pnpm --filter @app/artwork draw:site` | Draws the site’s scenes and emblems, with the same account           |

## Structure

```text
apps/server           API (NestJS + Prisma + PostgreSQL): accounts, tables, campaigns, invites, story, maps, fog, tokens, sheets, portraits, creatures, items, and chat; real-time tables (Colyseus), with initiative
apps/web              the site (React + Vite); the map is drawn with PixiJS, and the dice thrown by hand with three.js and cannon-es; the interface texts are in `src/copy`, one file per language
packages/shared       contracts used by both: validation, limits, types, and the name of the product
packages/dice         dice notation and rolling, without the rules of any system
packages/dnd5e        D&D 5e rules: sheet, checks, attacks, hit points, equipment, spells, and creatures, and the list of languages; the SRD monsters are in `@app/dnd5e/monsters`, and the items and spells in `@app/dnd5e/compendium`, one file per language
packages/adventures   ready campaigns: texts in both languages, creatures, items, positions, and the maps, drawn by code
packages/artwork      pictures of creatures, items, and heroes that come with the platform, and the site’s own, the description of each, and the program that draws them with Codex
```

## Draw the platform’s pictures

The pictures already come in the repository. To make a new one or redo a bad one, you need Codex installed and connected to a ChatGPT account that generates images; the use counts toward the plan’s limit.

1. Write or change the description, in English, in `packages/artwork/src`: `descriptions.ts` (creatures and people of the stories), `hero-descriptions.ts` (suggested portraits for characters; a new one also needs its name in both files of `apps/web/src/copy`), or `item-descriptions.ts` (items; in `OPEN_ITEMS`, those with a second picture, open; in `STORY_ITEMS`, those that only exist in a ready campaign).
2. Run `pnpm --filter @app/artwork draw`, which draws the missing ones, or put names at the end to redo them: `pnpm --filter @app/artwork draw goblin longsword`. A name that is both a creature and an item, like `elephant`, redoes both; `items/elephant` redoes only the item, and `open/chest`, only the open chest.

To redo weapons without magic, group only those weapons in the command, for example `pnpm --filter @app/artwork draw items/dagger items/longbow`. The program asks for gouache icons with a margin for the cut-out. Sheets that mix weapons with other items use the general style of the compendium.

The site’s own pictures (scenes, achievement emblems, and the figures that show how to play) have their descriptions in `site-descriptions.ts` and are made with `pnpm --filter @app/artwork draw:site`; without names at the end, it redoes all of them. To fix a detail of a scene (`mist`, `table`, or the cover of a ready campaign) without losing the composition, say in English what to change in the `FIX` variable and put the name of the scene at the end; change the description too. The logo doesn’t come from there: it is code, in `apps/web/src/brand/Logo.tsx` and `apps/web/public/favicon.svg`.

The image generator may refuse a request. In that case the program shows the reason and goes on to the next one, and whatever was left without a picture shows its symbol.

If the `codex` command is not in the system’s path, put the address of the program in the `CODEX` variable. The program stops when the plan reaches 85% of the five-hour limit or 60% of the weekly one (`HOURS_MAX` and `WEEK_MAX`); run it again later to continue.

## Choose the language

The site opens in English. To change it, choose “Português” in the menu of your picture, at the top of the page, in your profile, or on the sign-in screen. The choice is kept in your account.

Each person uses the table in their own language: buttons, rules, monsters, items, and spells change, with feet and pounds in English and meters and kilograms in Portuguese. What people wrote, such as names, notes, and the story, stays as it was written.

This guide uses the names of the buttons in English.

## Open the table or find one

Every table starts private: people join with the invite link. To open it, create or edit the table and, under “Who can join”, choose “Public: anyone joins”, where anyone with an account joins right away, until the seats run out, or “Public: by request”, where you or the game master accepts each person. Both show up in “Find”, and the requests, on the home page and in the table’s lobby. Outsiders don’t see the players, the maps, or the story.

To let someone else run the game or look after the table, use “Pass on roles” in the lobby. The rules are in [docs/MESAS.md](docs/MESAS.md), in Portuguese.

## Start with a ready campaign

In “Adventures”, choose one and click “Play with a group”, to create the table and invite the players at once, or “Prepare first”, to read and change the story and create the table later. Either way, you are the game master of a copy of it:

| Campaign                       | Levels | Players | Length           |
| ------------------------------ | ------ | ------- | ---------------- |
| The Dark Beacon                | 1      | 1 to 3  | One evening      |
| The Waltz on the Eighth Bridge | 1 to 4 | 1 to 3  | 4 to 6 sessions  |
| The Windless Mill              | 1      | 3 to 5  | One evening      |
| The Dragon of Mount Ash        | 1 to 5 | 3 to 5  | 6 to 9 sessions  |
| The Endless Winter             | 1 to 5 | 3 to 5  | 7 to 10 sessions |
| The Buried Sun                 | 1 to 5 | 3 to 5  | 7 to 10 sessions |
| The Drowned Captain            | 1 to 5 | 3 to 5  | 7 to 10 sessions |
| The Heart of the Oldwood       | 1 to 5 | 3 to 5  | 7 to 10 sessions |

The last four each have their own setting: snow, desert, sea, and deep forest. Each brings six maps and four ready characters of its own.

“The Waltz on the Eighth Bridge” is the long story for a small group: five nights in a city that dances in its sleep, each with its own map, and four ready characters of its own. Stop at the end of any night and continue another day.

“The Dark Beacon” and “The Waltz on the Eighth Bridge” can also be played without a game master: choose “Play alone”. The pages of the story lead the game, and “See as a player”, among the table’s tools, hides what the fog covers and what is hidden. That button exists in every campaign you run, and the choice is kept in the browser. Parts of the story that give away a surprise appear blurred: click one to read it. In your own pages, write `||like this||`. Whoever plays alone also sees blurred, in “Maps”, the thumbnails of the maps they are not on.

The copy comes in the language in which you are using the site and stays in it, even if you change later.

Invite the players with the table’s link and show the first map whenever you like. On entering the game, each person chooses who to be: one of the four ready characters, one they already have, or a new one. Whoever plays alone chooses in the same way, and the others leave the map. You can change later, in “Characters”.

The ready ones have the mark “Players may choose this character when they sit at the table”, in “Edit sheet”. In a copy started before December 29, 2026, mark it on each of them so that the players see them.

The monsters and the treasures are already in place. What is buried or carried by someone comes hidden: when the group finds it, click the item and “Reveal”, and whoever is next to it can take it. What is in a chest appears when someone opens it; if it is locked, only you can open it.

## Create a campaign of your own

Everything a ready campaign has can be made on the site, except for the drawing: make the pictures and maps in the program you prefer and upload them. PNG, JPG, and WebP of up to 25 MB will do.

1. **Campaign:** in “Campaigns”, click “New campaign”. The cover can be a picture of yours or a map drawn on the spot. Then “Open and prepare” takes you to the table, and the players see nothing until you show a map.
2. **Maps:** in “Maps”, click “Upload map”. With the size in squares in the file name, like “Tavern 30x20.png”, the grid is right from the start. Without it, “Adjust map” opens: if the image already has squares drawn on it, use “Align by the map” and mark 3 × 3 of them. Larger images are reduced to 6144 pixels on the longer side.
3. **Story:** in “Story”, create the pages and write the chapter of each. “Add a link” puts in the text a link to a whole chapter or to another page; the names of creatures, items, and spells in double brackets, like `[[Goblin]]`, become links too. “How to write” shows the rest of the markup. A link that opens nothing is underlined in red.
4. **Creatures and items:** in the compendium, use the ones from the SRD, “Copy and adapt”, or create from scratch, with your own picture. “Place on the map” puts each one in its place. With a chest selected, whatever you place goes inside it. The quantity, the note, and the coins are changed on the item’s sheet on the map.
5. **Ready characters:** in “Characters”, create each one and mark “Players may choose this character when they sit at the table”. Whoever joins the table chooses among them or creates their own.
6. **Fog and pins:** cover what the players should not see, and use “Place on the map” on the pages that tell what is in each place.

To change things later:

- **Changing the image of a map**, in “Adjust map”, keeps the tokens, the fog, and the pins.
- **“Reorder”**, in the maps and in the story, changes the order. With no map shown, the table opens on the first one.
- **The pencil next to the chapter** changes its name on all of its pages. Links to a chapter or a page follow the new name.

When it is ready, “Create table”, on the campaign’s page, makes the invite for the players.

## Talk at the table

The chat has two tabs:

- **Everyone:** what the whole group reads.
- **Private:** what only you and the game master see. The game master chooses under “Who sees it” whether to write only for themselves or for one player.

The open tab says who will read what you write, and each one keeps its own draft. When something arrives in the other, the message appears for a moment and the tab shows how many there are to read. The game master reads everything that is private.

## Roll dice

In the table’s chat, click the dice or write:

| Command            | What it does                                |
| ------------------ | ------------------------------------------- |
| `/r 2d6+3`         | Rolls for whoever reads the open tab        |
| `/r 1d20+5 # Fall` | What comes after `#` is the reason          |
| `/r 4d6kh3`        | Keeps the 3 highest (`kl` keeps the lowest) |
| `/gmr 1d20`        | Only the roller and the game master see it  |

On the sheet, every number that can be rolled is a button, and “Who sees it”, there, says for whom.

### Throw the dice by hand

Under “3D dice”, in the chat or on the sheet, choose:

- **See what others throw** (the default): your rolls come out right away, and the dice that someone throws appear on your table.
- **Throw mine by hand:** the dice for what you write in the chat or click on the sheet lie on the table. Pick them up with the mouse or your finger, drag, and let go. The direction, the strength, and the spin are those of your movement, and the result is still drawn by the server.
- **Off:** only the chat.

The choice is for this browser. The result enters the chat when the dice stop. Without a mouse, press Enter or use “Throw for me”; Esc puts the dice away. A private roll only shows the dice to those who may see it.

You can throw by hand up to 12 dice with 4, 6, 8, 10, 12, 20, or 100 sides; the d100 is two dice and counts as two. Other rolls, the initiative in the combat panel, and the hit die when going up a level come out as before.

## Give the character a face

Choose the portrait when creating the sheet or, later, by clicking the circle next to the name.

- **Add image:** choose a file, paste with Ctrl+V, or drop it on the window. Then drag and zoom until the face fills the circle: that is the part that appears on the token.
- **Suggested portraits:** there are 36, with all the races and classes of the SRD. Choosing one changes only the picture, not the race or the class.
- **Adjust the token** changes only the crop.

## Create and keep characters

“Characters”, in the menu, has all of yours, with or without a campaign:

- **Create character** makes a new one, step by step: race, class, abilities, background and skills, spells, equipment, name and face. Once the race and class are chosen, the rest is already suggested: change what you like or click “Use the suggestions and finish”. Hit points, AC, and bonuses are calculated. At the table, “Create mine” opens the same steps.
- **Fill in a blank sheet**, in the first step, is for a race or class that is not in the free rules, or for a higher level.
- **On their sheet** you edit, change items and spells, and go up a level. The dice are left for the table.
- **Keeping one from a campaign:** open the sheet at the table and click “Keep among my characters”. This also works for a ready character, when it is yours or when you are the game master and nobody plays it. The first change you make to the copy separates it from the campaign.
- **Private or in the gallery:** they all start private. In the gallery, anyone with an account sees the portrait, the appearance, and your name, and can copy the whole sheet. Yours doesn’t change, and you can take it out of there.
- **Copying from the gallery:** it also has the characters of the ready campaigns, to use as a base. The copy is yours, and you change whatever you like in it.

Whoever can open your profile sees there the name, class, and portrait of all of them, the private ones too. You close the profile in its preferences.

## Go up a level

On the sheet, click “Go up to level 2” (or the next one). The window shows what changes, does the math, and asks only what is your choice: hit points by the average or by the die, ability increases, skills, and which features to note down. Then it tells you how many spells to choose.

The free rules have a single path per class (domain, archetype, and so on). If yours is another one, or if the character has more than one class, write that part in “Edit sheet”.

## Take a character to another campaign

1. In “Characters”, click “Take to a campaign” and choose which. At the table, the same path is “Bring one of mine”, in the characters panel.
2. Decide whether the items and coins go along. The spells always do.

Characters only enter campaigns that accept them. The game master decides that with “Players may bring their own characters”, when creating or editing the campaign; it starts off.

The tokens of the sheet change with it. The game master can give a token its own picture in “Edit”; “Remove image” brings the face back.

## Use items and spells

- **Compendium:** search items and spells by name, with or without accents, in English or Portuguese. The “+” puts them on the sheet chosen under “Who gets it”; a player chooses among their own sheets. “Copy and adapt” creates a version of yours.
- **Inventory:** the shield next to an item equips it. Equipped weapons appear in “Attacks”, and armor changes the AC. Click the item to change the quantity, the attunement, the note, or the item itself.
- **Spells:** for a spellcaster, choose in “Edit sheet” the spellcasting ability and the slots of each level. Open a spell, choose the slot, and click “Cast”: it appears in the chat and the slot is spent. The dots on the sheet also spend and give back slots, and “Long rest” recovers them all.
- **The game master’s items:** “New item”, in the compendium, creates an item of the campaign, which the players only see when you put it on a sheet.
- **Items on the map:** in the compendium, the game master clicks the pin next to the item, or “Place on the map” on its page, which also asks for the quantity. To take it, the player moves their token next to it, clicks the item, and then “Take”: it goes to the sheet and leaves the map. If the character is on top of the item, click the same spot again to select what is underneath. The game master gives the item to any character with the backpack, in the token’s bar.
- **Dropping an item:** open the item on the sheet and click “Drop or hand over”. It falls next to the character’s token, and whoever is near can take it. If there are several, choose how many. Or drag the item from the inventory to the map: a player drops it in the lit area around the token, and the game master anywhere. With your finger, hold the item before dragging. You can only drop things when the character is on the map.
- **Storing or handing over an item:** drag it onto an open chest or onto the token of another character next to yours; the caption says what will happen. Or choose “Where to” in “Drop or hand over”. The game master can also store things in closed chests and hand them to any character with a sheet.
- **Coins:** an item on the map can carry coins, which go to the purse of whoever takes it. The game master puts them there or changes them on the token’s sheet, with the pencil next to the coins.
- **Chests:** put a chest on the map and, with it selected, add items from the compendium: they go inside it. An item already on the map goes in with “Put in”, in the token’s bar, and comes out with “Take out, onto the map”. Any item becomes a chest with “Holds other items, like a chest”, in “Edit”; without “Players can open it”, it stays locked. A player next to it opens it, and everyone sees what is inside, to take one by one or all at once. The chest, the barrel, and the backpack change their picture when open; a picture that you uploaded stays the same.
- **Sharing coins:** the hand with coins, in the open chest or in the purse on the sheet, shares them among the characters you mark, changing into smaller coins those that can’t be split evenly.
- **Mysterious item:** in “Edit”, in the token’s bar, change the name and remove the picture: that is all the players see until someone takes it. There you can also keep it from being taken. The sheet button, in the same bar, shows the game master what the item is.
- **Pictures:** every SRD item has its own illustration. Spells show the symbol of their school. To change the picture of an item, the game master can open it in the compendium and click “Change image”. “Back to the original image” undoes it. An item created from scratch shows the symbol of its category until you add a picture.

## Run the game with story, bestiary, fog, and initiative

- **Story:** write in pages, divided into chapters, what is going on and what is in each place. “Place on the map” creates a pin that opens the page. The passages to read aloud have a button that sends them to the players, and “How to write”, in the form, shows the markup. Only the game master sees the story and the pins.
- **Bestiary:** in “Creatures”, in the compendium, search for a monster, with or without accents, in English or Portuguese, and place it on the map. Select the token and click its hit points to open the sheet: there you apply damage and healing, and roll by clicking the numbers in the text. “Copy and adapt” creates a creature of yours from any other.
- **Pictures of the creatures:** each monster has its own, which appears on the token. “Change image”, on the creature’s page, changes the tokens that showed the previous one and holds for the next ones; “Back to the original image” undoes it. A creature written from scratch shows the symbol of its type, such as beast or undead, until you add a picture. To change a single token, select it and click “Edit”: there you choose another picture, another symbol, or only the initial of the name. The players see the symbol and the picture, so change them if the creature is in disguise.
- **Fog:** cover the map before showing it to the players. Then drag to reveal or cover. With Alt, the rectangle doesn’t snap to the grid. On a phone, two fingers move the map; on a computer, use the middle button.
- **Initiative:** put the tokens in order from the panel or from the bar of the selected token. Each player rolls for their own. Initiative rolled from the sheet, with advantage or not, also counts, as long as the token is linked to the sheet and hasn’t rolled yet.

## Attribution

The rules use the SRD 5.1, and its license asks for this text:

> This work includes material taken from the System Reference Document 5.1 (“SRD 5.1”) by Wizards of the Coast LLC and available at https://dnd.wizards.com/resources/systems-reference-document. The SRD 5.1 is licensed under the Creative Commons Attribution 4.0 International License available at https://creativecommons.org/licenses/by/4.0/legalcode.

The monsters, items, and spells of the SRD were reorganized for this project. The Portuguese version is our own translation, with distances in meters and weights in kilograms.

import type { PageText } from '../in-each-language.js';
import { prose } from '../prose.js';

const BEFORE = 'Before you play';
const FIRST = 'The first night';
const SECOND = 'The second night';
const THIRD = 'The third night';
const FOURTH = 'The fourth night';
const LAST = 'The last night';
const MORNING = 'The morning';
const MASTER = 'For the game master';

export const PAGES = {
  start: {
    chapter: BEFORE,
    title: 'Where to start',
    text: prose`
      This is a long story for one to three characters, from 1st to 4th level. It has five nights, each one with its own map, and each night takes about one session: stop at the end of any of them and come back another day.

      ## Playing alone
      Read [[How to play alone]], [[The count]], and then [[1. The common room]]. Nobody else is needed: these pages do the work of the game master. Open each one only when the story sends you to it.

      ## Running it for one to three people
      Read [[What is going on]], [[Who is who]], and [[Fights for one, two, or three]] first. They tell the whole story, so they are not for whoever is going to play alone.
    `,
  },
  alone: {
    chapter: BEFORE,
    title: 'How to play alone',
    text: prose`
      ## Get ready
      - Choose who you are when the map opens: one of the four characters, or your own of 1st level. You can change later in **Characters**. Magnus has the easiest time, Beatrice and Lionel have to think, and Vivian has to think fast.
      - Keep **See as a player** on, among the tools of the table: “Play alone” turned it on for you. The fog hides what you have not found yet.
      - The blurred passages give surprises away. Click one only after making that choice or going through that.

      ## How it goes
      - Walk your token to a numbered pin and click on it to read what is there.
      - A page says **Reveal** when you get to see a place. Open **Fog**, choose “Reveal”, and drag over all of it. When it is somebody or something that appears, click its token and make it visible.
      - Read until something asks for a choice, decide, and only then go on.
      - Each night has its map. The page that starts a night has the button **See on the map**, which takes you there. You will also find them in **Maps**.
      - When you roll, accept the result: the story also goes on when you fail.

      ## In a fight
      - Click the token of an enemy and then the heart to open its sheet. Its attacks are under “Actions”, at the end.
      - The highlighted numbers in the text roll the dice: the first one is to hit, the second is the damage.
      - An attack hits if the total is equal to or higher than the AC of the target. Take the damage from its hit points on the same sheet.

      ## A hero alone
      - Once per fight, roll any one of your d20s again and use the better number.
      - From the first night on, somebody can go with you. How that works is in [[Three nails]].
      - With 0 hit points you do not die: read [[If you fall]].

      ## When a page has no answer
      Ask a question that can be answered with yes or no, and roll 1d6. From 1 to 2, no. From 3 to 4, yes, but it costs something. From 5 to 6, yes.
    `,
  },
  count: {
    chapter: BEFORE,
    title: 'The count',
    text: prose`
      Somebody in this city is counting people, and you are going to count them too. Keep one number where you can see it. It starts at **four**, and it never goes above thirteen.

      ## When it goes up
      - Whenever a page says **add one**. You will find out why soon enough.
      - When you take a short rest at night. Here it takes ten minutes instead of an hour, needs a door you can close, and can be done **once each night**.
      - By two, when you fall in a fight.

      ## When it goes down
      Whenever a page says **take one off**. There are not many of those pages, and they are all worth the trouble.

      ## Between the nights
      The days are quiet. At the start of each new night, count as if you had taken a long rest: hit points, spells, everything.

      ## If it gets to thirteen
      ||The story does not stop, and the number can still go down. But if it is at thirteen when the last night starts, the one who is counting has 15 more hit points in the last fight.||
    `,
  },
  fall: {
    chapter: BEFORE,
    title: 'If you fall',
    text: prose`
      > You are being carried by somebody very careful and very thin. A small door opens. It smells of dust and violets. Then something in your heel begins to tick, one, two, three, you open your eyes, and you roll out into a gutter.

      Nobody here wants you dead. You are worth something awake, and much more dancing. **Add two** to [[The count]].

      ## Where you wake up
      - ||**On the first four nights.** It is past one o’clock and the night is over. You are in the street near the place where you fell, with all of your things and a headache. Rest, and on the next night start again from the page where you fell, still at the same hour. Whoever you had already beaten stays beaten; whoever was left is whole again. But if you fell in [[5. By the bridge]] or [[10. Boots on the quay]], whoever was being carried off is gone: do not repeat the page, go on from its end.||
      - ||**On the last night.** Somebody fishes you out of the river with a boat hook, says nothing, and rows away. You are in [[25. Midnight, in the boat]] again, with half of your hit points, rounded up. Whoever knocked you down has the hit points they had left, and 10 more.||

      If you fall a second time on the last night, ||the hour ends without you. Read [[The morning]], and then [[Who came back]] as if the count were thirteen.||
    `,
  },
  midnight: {
    chapter: FIRST,
    title: '1. The common room',
    text: prose`
      > The Sleeping Goose is the last inn before the river, and tonight it is full. Fog against the windows, a fire, a stew that has been on it since Tuesday. Everyone in the room is complaining about their feet. Only the lamplighter at your table is not: he walks all night, he says, and his feet have never been better.

      The lamplighter is **Crispin**, who sat down with you because there was no other chair. He has just lost a bet to you, and pays with what he has: **three bronze nails**, pulled out of his own boot with a fork. That suits you. Your left heel has been loose since the last hill, and one of them is already holding it. “They were a present,” he says. “Since I’ve had them I see things at midnight that a man of my age should not see.”

      > Midnight. Somewhere beyond the fog, an orchestra begins to play a waltz. Crispin puts down his spoon, stands up, bows to the coat stand, and closes his eyes.

      > And everybody dances. The card players two by two, with the cards still in their hands. Behind the counter the innkeeper pours beer in time, one, two, three, over the rim, over the counter, until the jug is empty. They are all asleep. You hear the waltz as well, but under it something else, dry and small, like a loom: one, two, three. It comes from your heel, and your feet stay where they are.

      The three nails are [[Bronze Nail|bronze]], and whoever has one in their heel does not dance. Write them down. One is yours. What to do with the others is in [[Three nails]], and there is no hurry yet.

      ## What you can do here
      - **Wake them up.** ||Shouting, water, a pinch: nothing. If you stand in their way, they waltz around you. The innkeeper, **Philippa**, smiles in her sleep. The card player has four aces.||
      - **Look in Crispin’s satchel.** ||It is beside his chair: open it and take what is inside. He would have lent it to you. He would also be awake, if he had not lost that bet.||
      - **Look out of the window.** Wisdom (Perception) DC 12: ||through the fog, two yellow lamps come over the river. They stop at the end of the square. No hooves, no voices.||
      - **Take the money from behind the counter.** ||**Reveal** the jar. It is 6 gp, and nobody will ever know. Except you.||

      ## Where to go
      - Something falls over in the kitchen: [[2. The kitchen]].
      - Out of the front door, into the fog: [[3. The square]].
    `,
  },
  kitchen: {
    chapter: FIRST,
    title: '2. The kitchen',
    text: prose`
      **Reveal** the kitchen and the little bedroom beside it.

      > The cook waltzes past with his eyes closed, cheek to cheek with a cheese. All over the table and the shelf something is having the best night of its life: a rat as big as a dog. In a corner, on top of a flour sack, stands a white goose with her neck stretched out, holding the line alone.

      It is one [[Giant rat|giant rat]], and it does not want to leave. The goose is [[Augusta]], for whom the inn is named, and animals do not care for waltzes.

      ## The rat
      - **Fight.** It fights in earnest, but runs into its hole with 2 hit points or fewer.
      - **Bargain.** Wisdom (Animal Handling) DC 12, with a whole cheese in hand: ||it accepts the cheese, and takes it away with dignity.||
      - **Leave.** ||The cook loses his cheese, and Augusta loses her respect for you. She is not coming along.||

      ## Afterwards
      - Give Augusta a piece of bread. ||From now on she is with you. She moves right after you do and is no good at fighting, but once per fight she can honk: it is on her sheet. If somebody knocks her down, she sulks until the next night.||
      - Look over the shelf and the table. Intelligence (Investigation) DC 11: ||**Reveal** a flat tin. It is [[Silver Polish]], for the good cutlery. Read the item.||

      Go on to [[3. The square]].
    `,
  },
  square: {
    chapter: FIRST,
    title: '3. The square',
    text: prose`
      **Reveal** the whole square, up to the edge of the river. Leave the narrow house to the south covered.

      > The fog has come up from the river and sat down in the square. The lamps are lit, and under them the whole street is dancing. A baker with a sack of flour. A flower seller with a girl who has her hand in his pocket. All of them have their eyes closed, their shoes are worn through, and nobody bumps into anybody. A cat walks between their feet, looks at you, and is not impressed.

      At the end of the square, beside the river, stands a black carriage with violet curtains. There are no horses in front of it. ||On the driver’s seat there is a coat, a hat, and a pair of gloves holding a whip. There is nobody in them.||

      ## Listen
      Wisdom (Perception) DC 10: ||dry steps, like dominoes on a table, and not in time with the music. Somebody in a violet coat is going from dancer to dancer with a piece of paper, reading the faces.||

      ## Where to go
      - Three of those who dance here could be useful awake: [[Three nails]].
      - Crispin lives here, in the narrow house with the lamps in the window: [[4. The narrow house]].
      - To the carriage: [[5. By the bridge]].
    `,
  },
  nails: {
    chapter: FIRST,
    title: 'Three nails',
    text: prose`
      There are three [[Bronze Nail|bronze nails]]. Each character wears one in the heel. Those left over can wake somebody up: push the nail into their heel as they dance by, and let them finish the turn they are in.

      ## Who dances in the square
      - **Sergeant Pike**, of the city watch, beside the fountain, at attention. A [[Guard|guard]] with a shield and a loud voice. ||Once per fight, when an attack hits you and he is next to you, it hits him instead.||
      - **Judith**, in the arms of the flower seller, with her hand in his pocket. She fights like a [[Bandit|bandit]]. ||While she is with you, you have advantage on Dexterity (Stealth) checks, and she opens any ordinary lock without a roll. She will also open a few you did not ask for.||
      - **Sister Clemence**, at the little shrine, with a candle for a partner. An [[Acolyte|acolyte]], sixty years old, curious about everything. ||She can cast [[Cure Wounds]] three times each night. She talks the whole time.||

      ## For whoever plays alone
      - Only **one** person goes with you at a time. They move and fight right after you do, and you decide for them.
      - With 0 hit points they are out for the night: they hand you the nail and are gone around the nearest corner, safe and sound. On the next night they are whole again.
      - You can change who goes with you at the start of each night. The one who stays keeps watch over the Goose, or gives the nail back.
      - The third nail is not decoration. Keep it in mind.

      ## For two or three
      ||With two characters there is one nail left, and whoever gets it helps with everything except fighting. With three characters there is none, and the square goes on dancing.||
    `,
  },
  narrowHouse: {
    chapter: FIRST,
    title: '4. The narrow house',
    text: prose`
      The door is not locked: nobody robs a lamplighter. **Reveal** the narrow house.

      > One room, one bed, and more lamps than anyone needs. They are lined up on the floor by size. On the table there are a plate with crumbs and a candle that has been burning for longer than it should. By the door stand four pairs of shoes in a row, with the soles danced right through. The fifth pair is as good as new.

      ## Looking around
      - Two flasks of lamp oil beside the barrels. Take them, if you are in the mood for fire.
      - On the table, under the plate. Intelligence (Investigation) DC 10: ||**Reveal** the [[Receipt for Bronze]] and **read the item**. Somebody named Blackwood has ordered a new drum for an orchestra, out of bronze from the bottom of the river. And whoever signs I. M. knew what the nails were for.||
      - Under the bed. Wisdom (Perception) DC 13: ||**Reveal** a small bottle, a [[Potion of Healing]], wrapped in a letter from the city physician that says “for emergencies, not for Mondays”.||
      - The bed is made, the door closes, and here you can take a short rest. You know what it costs.

      ## The window
      ||From here you can see the front of the Goose. If you have been here for a while, there is a violet coat at its door. He is not dancing, he has no face, and he has a list.||

      Go on to [[5. By the bridge]].
    `,
  },
  carriage: {
    chapter: FIRST,
    title: '5. By the bridge',
    text: prose`
      > He comes out of the fog with somebody over his shoulder, as careful as a waiter with a tray. The feet of the one he is carrying go on dancing in the air. White gloves, violet coat, a wig with a ribbon. Between the wig and the collar there is only a skull. He stops, consults a piece of paper, consults you, and turns the paper over to see if you are on the back.

      **Reveal** the footman, and the empty coat on the driver’s seat. It is a [[Skeleton|skeleton]] in good clothes, and the one he is carrying is **Crispin**: move his token here. The door of the carriage is open. On the driver’s seat, the empty coat waits and does not look around.

      ## What to do
      - **Fight.** ||He puts Crispin down first, on his feet, where he waltzes on, and dusts him off. Then he fights to the end. The empty coat does not interfere: at the end of the third round it cracks the whip and leaves, with Crispin inside if the footman is still standing.||
      - **Change the list.** Dexterity (Sleight of Hand) DC 13 or Charisma (Deception) DC 13: ||he reads whatever you tell him to, folds the paper, bows, and carries Crispin back to his coat stand. He tries. It is the wrong coat stand. If you fail, he shakes his skull politely: choose something else.||
      - **Sit in the carriage yourself.** ||The door will not close on somebody awake. The footman takes you by the elbow and helps you down, very politely. You can try something else, but the empty coat now remembers you, and changing the list is harder: DC 15.||
      - **Let them go.** ||The carriage turns onto the river, right beside the last bridge, where there is no bridge. And it does not fall.||

      ## Afterwards
      - If Crispin left in the carriage, or if you fell here, ||**add one**, and hide his token. In his chair at the Goose there is only a spoon.||
      - If Crispin stayed, ||he dances on until the hour is over, and will wake up with the mark of a coat hook on his cheek.||
      - In the pocket of the violet coat, if you got to look there: ||the list. Tonight’s names, in violet ink, in the tidiest handwriting you have ever seen. At the bottom: “13 needed. 4 present.”||

      Read [[One o’clock]].
    `,
  },
  oneOclock: {
    chapter: FIRST,
    title: 'One o’clock',
    text: prose`
      > The orchestra gets slower, and slower, and stops in the middle of a bar. Everyone goes back to where they were before, in no hurry, with their eyes closed. Then they open them. The baker looks for his sack. The flower seller asks if anyone wants a flower. On the river there are seven bridges and some fog.

      Nobody knows that an hour has gone by. They only notice that their feet hurt.

      ## What you know now
      - At midnight an orchestra plays, and for an hour the city dances in its sleep. Whoever has one of the nails does not.
      - Somebody is sending a carriage to fetch people, from a list. It comes over the river where there is nothing to come over.
      - If you read the receipt: ||the orchestra is a machine. It was given a new drum this summer, with bronze from the river, and the nails are made of the same bronze.||

      ## Before you sleep
      - The carriage had other streets to visit tonight. **Add one.**
      - Whoever lived through this reaches 2nd level: open the sheet and choose **Go up to level 2**.
      - This is a good place to stop for today.

      When you are ready, go on to [[Breakfast at the Goose]].
    `,
  },
  breakfast: {
    chapter: SECOND,
    title: 'Breakfast at the Goose',
    text: prose`
      > Morning. Philippa mops up a lake of beer and cannot explain it. The cook has lost a cheese and found a blister. Outside, the whole city is limping. The line in front of the cobbler’s goes around the corner, and people tell each other that shoes are not what they used to be.

      ## What the city thinks
      - Two people have left town since the summer, without saying goodbye. The same letter came from each: “A sudden journey. Do not worry.”
      - ||If Crispin was taken, his letter is here already: he has gone to visit his sister. Crispin does not have a sister.||
      - ||If Crispin is here, he listens to you without laughing. The nails were a present from the cobbler at the theater, who went on a journey himself soon after. Crispin thought that he was the one going mad.||

      ## Asking around
      You have a day. Choose **one** of these, and roll.
      - **The letters.** Intelligence (Investigation) DC 12: ||all of them in the same violet ink, on paper that the city buys for its own offices.||
      - **The river.** Charisma (Persuasion) DC 12, among the boatmen: ||there used to be eight bridges. Their grandparents would not talk about it. On the drawing of the city in the town hall, somebody has scratched one out.||
      - **The ones who do not limp.** Wisdom (Insight) DC 12: ||there are a few, and they all sleep in the same place: under the seventh bridge, where the river is so loud that no music can be heard. They have a queen, she can be talked to, and her lookout only wants to hear something new.||

      ||If the roll fails, you learn nothing, half of the day is gone, and so is somebody else: **add one**.||

      ## Where to go tonight
      Whatever you asked, by evening you have heard one more thing: the people who sleep under the seventh bridge are the only ones who are not limping. Go there before midnight. Decide who goes with you, as it says in [[Three nails]], and open [[6. The stair to the quay]].
    `,
  },
  stair: {
    chapter: SECOND,
    title: '6. The stair to the quay',
    text: prose`
      Click **See on the map**, below the title, to get to the new map. Your token is at the foot of the stair.

      > Midnight. Down here you only know because the shadows up on the bridge begin to turn, two by two. The river roars between the pillars like a crowd. And under the bridge, by the light of a hundred stolen lanterns, there is a market, wide awake.

      At the bottom of the stair a boy of about fifteen, wearing three hats, holds out his arm. He is the lookout.

      > “Nobody comes in for free. Tell me something I don’t know.”

      ## Getting in
      - **Tell him about the waltz.** ||He knows about that. He rolls his eyes. But he likes the nail, and lets you in for being honest.||
      - **Tell him something about yourself** that nobody here knows. Say it out loud, or write it down. ||It works, whatever it is. He nods for a long time and says that he had a feeling.||
      - **Give him 1 gp.** ||He takes it and still wants to know something. Then he gives the coin back: he only wanted to see if you would.||
      - **Go around him.** Dexterity (Stealth) DC 12: ||you go in behind a man with a wardrobe on his back. If you fail, he laughs, and lets you in as a joke.||

      **Reveal** the quay, from here to the edge of the shadow of the bridge on the other side. Leave the ruin with the thick walls covered. Go on to [[7. The stalls]].
    `,
  },
  stalls: {
    chapter: SECOND,
    title: '7. The stalls',
    text: prose`
      > For one hour each night the city has no owner, and these people have rules about it. They are written on the wall in chalk: NOTHING FROM CHILDREN. NOTHING FROM THE SICK. NOTHING THAT CRIES. PUT THE CAT BACK.

      ## The umbrellas
      A woman sells umbrellas, hats, and single shoes. She finds them every morning on the quay, right under the place where there is no bridge.
      - Intelligence (Investigation) DC 11: ||one of the umbrellas has a name on the handle, “E. Marlowe”, and it is not old. If you read the receipt at Crispin’s, the letters I. M. could be from the same family. She gives it to you: nobody wants one with a name on it.||

      ## The keys
      A man sells keys without locks. “Every one of them opens something,” he says. “I just don’t know what.”
      - A small key with a violet ribbon, 3 gp. ||Buy it and write it down. Somewhere ahead there is a chest that wants it.||

      ## The secrets
      An old man with a pair of scales sells secrets by weight. He accepts only secrets. Each one you tell him buys one of his, up to two. Choose without looking:
      - The first one. ||“The city’s secretary, Blackwood, has bought more violet ink this summer than in the ten years before. He writes letters for people who are not there to write them.”||
      - The second one. ||“What comes over the river at night can’t go over the river by itself. That’s why it sends a carriage. Wheels don’t count.”||
      - The third one. ||“In the closed theater a woman winds something up every night, and cries. Her husband went on a sudden journey.”||

      ## To the one who gives the orders
      In the middle of it all, on top of a mountain of rags, there is a chair, and in the chair there is a woman: [[8. The chair of rags]].
    `,
  },
  queen: {
    chapter: SECOND,
    title: '8. The chair of rags',
    text: prose`
      > She is as wide as the chair and wears everything she owns, one thing over another, with a curtain ring for a crown. She is darning a sock. She finishes the row before she looks at you.

      > “You’re awake,” says Mabel, Queen of Rags. “That’s rude, in this city. Who taught you?”

      ## What she wants to know
      Show her a nail, or tell her about the carriage. ||She stops darning. Two of her people went up to the street last month and did not come back. No letter came for them. Nobody writes letters to people like hers.||

      ## What she offers
      ||Mabel’s grandmother was there when the eighth bridge came down, and told the story only to her, because nobody else believed it. She always said that the proof was in the toll collector’s box, and the box was in the foot of the bridge, over there, behind that wall. Nobody has wanted to go in. At night somebody in there **counts**.||

      ||“Bring me the box. I’ll open it with you, tell you who to look for, and lend you a boat the day you need one. And I don’t lend boats.”||

      ## Another way
      - Charisma (Persuasion) DC 15: ||she likes you, and in [[Soup for everyone]] you get everything as if you had brought the box. But without the box you do not get to read what is in it, and that would be a pity.||
      - If you leave the ruin alone, read [[10. Boots on the quay]] on your way out.

      The ruin is at the far end of the quay: [[9. The old pier]].
    `,
  },
  oldPier: {
    chapter: SECOND,
    title: '9. The old pier',
    text: prose`
      **Reveal** the ruin with the thick walls.

      > It is the foot of a bridge that goes nowhere. Inside, black water, fallen stones, and a painted board: ONE COPPER. Beside it stands a man who drowned a long time ago, in what is left of a uniform. His lips move. “Four thousand and eleven,” he says. “Four thousand and twelve.” There is nothing in his hand.

      He is a [[Zombie|zombie]], and he is still at work.

      ## The collector
      - **Pay him.** ||Put one copper in his hand. He looks at it for a long time. He says “four thousand and thirteen” in quite another voice, steps aside, and holds the board so that you do not hit your head. Each person has to pay their own.||
      - **Go by without paying.** Dexterity (Stealth) DC 13: ||you get to the box, and out again behind his back. If you fail, he puts a hand on your shoulder, and it is not a friendly one.||
      - **Fight.** ||He fights slowly and without anger, and does not go past the hole in the wall.||

      ## The water
      Something shines at the edge of the pool, among the bones. ||**Reveal** a tin of [[Silver Polish]]. To get it, Dexterity (Sleight of Hand) DC 12, or 1d4 cold damage and you have it anyway.||

      ## The box
      - It is an iron strongbox. Open it here: thieves’ tools DC 12, Strength DC 14 with something to pry with, or Judith and a hairpin.
      - Or carry it to Mabel, who has a key for everything. It is heavy, but it is not far.
      - ||Inside there are 40 gp in coins that nobody has seen for a hundred years, a [[Potion of Healing]], the [[Charter of the Eighth Bridge]], and in an envelope marked “lost property” a [[Piece of the Last Page]]. **Read both items.** Every line of the charter still counts, and one of them may save your life.||

      On the way back, read [[10. Boots on the quay]].
    `,
  },
  whip: {
    chapter: SECOND,
    title: '10. Boots on the quay',
    text: prose`
      > The market has gone quiet. The lanterns are going out, one by one, from the stair to here. The boy with three hats went up to the street to see if the coast was clear, heard three bars, and began to waltz on the last step. Now somebody has him under one arm, and his feet are still going.

      **Reveal** [[The Coachman]] on the quay, between you and the market. ||It is the empty coat. The carriage does not fit down the stair, so it came on foot, in boots with nobody in them, and the river is right beside it.||

      ## What to do
      - **Fight.** ||It puts the boy down and uses the whip. Each hit pulls you closer. With 0 hit points it is a heap of clothes, until the next midnight.||
      - **Take the hat.** ||It is on its sheet, under “Where Is My Hat”. It gropes for it with both gloves, and that is hard to do with a whip.||
      - **Use the river.** Next to the edge, Strength (Athletics) DC 13 to push it: ||the coat fills with water like a sail and goes away downstream, waving. You have won.||
      - **Give it somebody else.** ||It accepts a rolled-up rug with the lookout’s third hat on it, if you succeed on a Charisma (Deception) check, DC 14. It is only a coat.||

      ||If you leave, or if it knocks you down, the boy goes in the carriage: **add one**, on top of anything else.||

      Then read [[Soup for everyone]].
    `,
  },
  soup: {
    chapter: SECOND,
    title: 'Soup for everyone',
    text: prose`
      > One o’clock. Above, the city sits down and rubs its feet. Below, somebody relights the lanterns and hands out soup in cups that all come from different houses. The boy, if he is there, now wears two hats and has given you the third, unless it left on a rug.

      ## What Mabel tells you
      - ||There was an eighth bridge, and a house in the middle of it. A lord lived there who gave the best balls in the city. People went in for an evening and came out old, and could not say what had been so nice. He did not drink blood, her grandmother said. He drank **evenings**.||
      - ||The last ball went on for three days, because nobody could stop dancing. On the third day, at noon, with the sun on their side, the whole city went there with hammers and brought the bridge down with him on it.||
      - ||“There was a waltz,” she says. “My grandmother hummed it to me once. She stopped in the middle and wouldn’t go on. It doesn’t have an ending, she said. That’s what’s wrong with it. And this summer the theater has a new tune.”||

      ## What she gives you
      - The [[Patchwork Cloak]], if you brought the box. **Reveal** it beside the chair.
      - The boat, when you need it, if you brought the box. She writes it down on her sleeve.
      - A name, box or no box: ||**Isolde Marlowe**, who builds the machines at the Painted Moon, the old theater. She made the thing that plays, and her husband made the nails.||

      ## Before you sleep
      - The carriage, or whoever drives it, had other streets. **Add one.**
      - Whoever lived through this reaches 3rd level: open the sheet and choose **Go up to level 3**. This is the level at which many classes choose a path.
      - This is a good place to stop for today.

      When you are ready, go on to [[A very tidy office]].
    `,
  },
  office: {
    chapter: THIRD,
    title: 'A very tidy office',
    text: prose`
      The theater is closed during the day, and nobody answers the door. But there is somebody else worth seeing, and he receives the public from two to four. If you prefer not to go, skip to [[11. The stage door]].

      > The office of the city’s secretary has a hundred drawers, and each one has a label. Mr. Blackwood is a thin man in grey, with very clean hands and one violet fingertip. He offers you a chair, tea, and a form.

      > “Sore feet? Half of the city has them. I would call it the cobblestones.” He straightens a pen that was already straight. “But do tell me. I collect the details.”

      ## What you do
      - **Tell him everything.** ||He writes it all down and thanks you twice. **Add one**, and tonight he will not come alone: in [[16. Steps in the stalls]], reveal a footman as well.||
      - **Tell him nothing and look at him.** Wisdom (Insight) DC 13: ||he is not surprised by anything you say. He is a man waiting for a day that is already marked in the calendar. And that ink is the ink of the list.||
      - **Look at the calendar while he makes the tea.** Dexterity (Sleight of Hand) DC 13: ||there are little numbers on each day: 4, 5, 7. In five days there is a 13, with a circle around it, and beside it, in tiny letters: “retire”.||
      - **Accept the 25 gp** he offers so that you can “rest somewhere with better air”. ||He watches from the window to see if you leave. If you do not, he is not even angry. He makes a note.||

      Tonight, at the theater: [[11. The stage door]].
    `,
  },
  stageDoor: {
    chapter: THIRD,
    title: '11. The stage door',
    text: prose`
      Click **See on the map**, below the title, to get to the new map.

      > Ten minutes to midnight, in an alley that smells of glue. The Painted Moon is the oldest theater in Sevenbridge, and since June it has been closed “for repairs”. Nobody has seen any repairs. Behind the wall, somebody is winding something up, tooth by tooth.

      On the wall hang two posters, and one of them can still be read. Write it down, or remember it.

      > TONIGHT! THE PRINCE WHO SLEPT THROUGH EVERYTHING. A comedy in four acts. First act: Lost in the woods. Second act: The moon takes pity. Third act: Storm at sea. Fourth act: Good morning. WITH THE ONLY ORCHESTRA IN THE WORLD THAT DOES NOT DRINK!

      ## Getting in
      - **Knock, and say what is on the receipt.** ||“Bronze for three nails.” The winding stops. A bolt slides back, and by the time you look in there is nobody there. She has run back to wherever she was, fast.||
      - **Pick the lock.** Thieves’ tools DC 13, or Judith: ||it works in the end. If you fail, it also works, but now it is midnight and somebody in there knows you are coming.||
      - **Climb in through the window.** Strength (Athletics) or Dexterity (Acrobatics) DC 13: ||you get in, over a painted sea, and the wardrobe is next door. If you fail, 1d6 bludgeoning damage: the first window was painted on the wall. The second one was real.||

      Then midnight comes, and the orchestra begins, so close that the floor joins in. Go on to [[12. The wardrobe]].
    `,
  },
  wardrobe: {
    chapter: THIRD,
    title: '12. The wardrobe',
    text: prose`
      **Reveal** the room behind the stage door.

      > Kings, beggars, and both halves of a horse, all on hangers. On one rack hang violet coats, with white gloves in the pockets, and a sign: FOOTMEN, 12. You count four. The other eight hangers are empty.

      ## The cobbler’s corner
      On the table there is a shoe that somebody has left half finished, a pair of glasses, and a little box of bronze filings. ||This is where Edgar Marlowe works, who makes the shoes for every prince in the house. Out of the bronze that was left over he made three nails, tried one, and saw the whole theater dance. He gave all three to a friend who works at night. That is why he had none left when they came for him.||

      ## Looking around
      - On the table. Wisdom (Perception) DC 11: ||**Reveal** a small bottle, a [[Potion of Healing]], beside the glue. The two bottles look the same. Smell it before you drink.||
      - Put on a costume. ||Choose who you want to be tonight. You have advantage on the first check you make in this theater to deceive or to hide.||
      - The door closes well, and here you can take a short rest. You know what it costs.

      The door to the north leads on: [[13. Four ropes]].
    `,
  },
  ropes: {
    chapter: THIRD,
    title: '13. Four ropes',
    text: prose`
      **Reveal** the room full of scenery.

      > Half a ship. A dragon’s head, waiting for its body. Wheels, pulleys, and a table with little screws, sorted by size. Behind a door of iron the orchestra is playing, so loud that the screws hop on the table: one, two, three.

      The iron door has no lock and no handle. Beside it four ropes come out of the wall, each with a painted knob: a **sun**, a **wave**, a **tree**, and a **moon**. Above them, in chalk: **“It opens the way the play does. — I. M.”**

      ## The door
      Think about it, choose an order, and only then read on.
      - The right one: ||tree, moon, wave, sun, as on the poster. The woods, the moon, the storm, the morning. The door rolls up, and above it a cardboard sun rises, with a smile.||
      - Any other: ||the theater does what you told it to. Thunder, paper snow, and at the end a sandbag: Dexterity saving throw, DC 12, or 1d6 bludgeoning damage. Try again, or go out and look at the poster.||
      - By force. Strength DC 14: ||it goes up with a noise like a dropped piano. Whoever comes later tonight will be on guard: in [[16. Steps in the stalls]], add 2 to every DC.||

      ## Looking around
      On the table. Intelligence (Investigation) DC 12: ||**Reveal** a tin of [[Silver Polish]], and under it the plan of a drum with four thousand pins. After the last line somebody has written, in another hand, in violet ink: “No ending. Begin again.”||

      Behind the door: [[14. The stage]].
    `,
  },
  stage: {
    chapter: THIRD,
    title: '14. The stage',
    text: prose`
      **Reveal** the stage and the pit in front of it. Leave the rows of seats covered.

      > Light, from a hundred little lamps. A wood on one side, a castle hall on the other, and the whole of it slowly turning. Under a wooden moon stands a woman, winding a crank. She has wax in her ears, she is crying, and she never misses a beat. In the pit sits the orchestra: brass musicians, who play without looking up and without breathing.

      > “If I stop, he keeps Edgar,” she says, far too loud, when she sees you. “If I break it, he keeps Edgar forever. So please put that down.”

      She is **Isolde Marlowe**, who builds everything in this theater that moves. There is a hammer beside her. She is not going to use it.

      ## Talking to her
      Show her a nail, the umbrella with her husband’s name, or simply take over the crank for a while. No roll is needed: ||nobody has asked her anything in three months.||
      - ||Blackwood brought the old score, and the bronze. She made the drum that the orchestra follows. At the first rehearsal everybody in the house stood up and danced in their sleep, except for her, because she had wax in her ears from the hammering. She wanted to break it. Then a letter came from Edgar, about a sudden journey, with Edgar’s name spelled wrong.||
      - ||While the orchestra plays, the eighth bridge is there again, and in the house on it somebody plays the same waltz. Edgar is in there, dancing. If the orchestra breaks, the bridge never comes back, with everyone who is on it. So first the people have to come out.||
      - ||And the waltz does not end. It runs down, and the next night it begins again. The last page of the score was missing.||

      ## What she can do
      ||“A waltz without an ending isn’t a waltz, it’s a wheel,” she says, and then she stops, because she has never said that out loud before. “Find me the **last page** and I’ll set it, every pin, by hand. Then it’s over. Really over. And when the music is over, people go home.” If you have the paper from the collector’s box, show it to her. She reads it with one finger, and has to sit down.||

      ||Only there is somebody in the way, at the front of the stage, who does not let anyone near the drum: [[15. The Conductor]].||
    `,
  },
  conductor: {
    chapter: THIRD,
    title: '15. The Conductor',
    text: prose`
      > He stands on a small red podium with his back to you, in a tailcoat of black lacquer. When you come closer, he raps twice with his baton and turns around. Where the face should be there is a polished plate, with a mustache painted on it.

      He is an [[Animated armor|animated armor]], and since the summer he has been taking his orders from somebody else. He does not leave the stage: nobody ever told him that there is anything else.

      ## The stage obeys him
      At the start of each round, roll 1d4 and let it happen.
      - **1, the woods.** ||The floor spins. Whoever is standing on the round part ends up on the other side of it, behind a tree, with +2 to AC until the next round.||
      - **2, the storm.** ||Painted waves roll over the stage. Dexterity saving throw, DC 12, or you fall prone.||
      - **3, the trapdoors.** ||They all open. If you are next to one: Dexterity saving throw, DC 12, or 1d6 bludgeoning damage, and half of your next movement to climb out.||
      - **4, the moon.** ||It comes down on its rope, right behind him. Whoever uses an action to push it, Strength (Athletics) DC 12, hits him with it: 2d6 bludgeoning damage, and he falls prone.||

      ## What to do
      - **Fight.** ||He fights until he falls apart. It is a pity, and Isolde will need a whole day to put him back together.||
      - **Take the baton.** From right beside him, an action, and Dexterity (Sleight of Hand) DC 14: ||without it his attacks have disadvantage, and the stage no longer obeys him.||
      - **Applaud.** From anywhere, an action, and Charisma (Performance) DC 13: ||he can’t help it. He bows, and loses his next turn. With the second success he stays down, deeply moved, and you can see the key between his shoulders. Turn it back, and he is asleep.||

      ## Under the podium
      ||With him out of the way you can see it: one of its feet is too short, and somebody tidy has put a folded piece of paper under it. **Reveal** it: it is a [[Piece of the Last Page]]. It was lying loose in the old score, it did not belong to anything, and the podium wobbled.||

      Write down whether the Conductor is **in pieces**, only **asleep**, or still **on his feet**. Then read [[16. Steps in the stalls]].
    `,
  },
  steps: {
    chapter: THIRD,
    title: '16. Steps in the stalls',
    text: prose`
      > At the back of the house a door opens. Somebody comes down the aisle, wipes a seat with a handkerchief, and sits down to listen. He has a leather folder on his lap, and a little violet wax in each ear.

      **Reveal** the rows of seats, and [[Secretary Blackwood]] among them. ||He comes every week, to see that the orchestra is well oiled, and to bring Isolde a letter from Edgar. He writes them himself.||

      ## What to do
      - **Hide and listen.** Dexterity (Stealth) DC 12: ||he leaves the letter, talks to himself, much louder than he thinks (“nine, ten, and then the Goose, they have a full house at the Goose”), and goes away. He forgets the folder. If you fail, he sees you: talk or fight.||
      - **Talk.** Charisma (Deception) DC 14, as a guest who has lost the way: ||he reads it off your lips, and he believes you, because he has written so many invitations that he no longer knows them all. He gives you a blank one and asks you to be punctual. If you fail, he sighs and draws a thin sword.||
      - **Fight.** ||He is good, and he does not like it. With 9 hit points or fewer he offers terms: he will tell you anything, and he will leave the city tonight. If you accept, he keeps half of his word: he talks, but he does not leave. He **got away**.||

      ## Afterwards
      - What he leaves behind, out of his folder or out of his hand. ||**Reveal** a [[Blank Invitation]] on the floor. There were more, but they are already in the post. Read the item: **there is room for one name**. It is enough for you and whoever goes with you.||
      - If he told you anything: ||the master of the house is called Lord Ravenshaw. When thirteen are dancing in his ballroom, their feet keep the time by themselves, and the music never has to stop. In a night without end nobody grows old. Blackwood is sixty-one. He has a bad knee. That is all it took.||
      - Write down whether Blackwood got away, or is **out of the story**: ||tied up in one of his own cupboards, on a ship, or worse.||

      Then read [[A small change of plans]].
    `,
  },
  plans: {
    chapter: THIRD,
    title: 'A small change of plans',
    text: prose`
      > One o’clock. The musicians lower their instruments, all together, and outside a whole city sighs and limps home. Isolde takes the wax out of her ears and puts the kettle on, because that is what one does.

      ## What has to be done
      - ||**Tomorrow, the party.** You go in by the front door, with the invitation. You find Edgar and the others, see who can walk, and look for what is still missing of the last page. “It was torn out,” says Isolde. “Whoever tears out a page like that doesn’t throw it away.”||
      - ||**The night after, the end.** Isolde sets the pins, and Mabel’s people carry the orchestra onto a barge. He has to hear it. When you reach him, the ending will already be on its way.||

      ## What Isolde gives you
      - Her [[Isolde’s Tuning Fork|tuning fork]]: **reveal** it beside the crank. ||It is tuned to the one note that the waltz never gets to.||
      - A piece of advice: ||“In a house like that, look in the mirrors first, and see who is missing.”||
      - The key to the stage door. The theater is yours, if you need somewhere to rest.

      ## If the Conductor is still on his feet
      ||He will not let her near the drum, and there is no ending until he is dealt with. You can go back to [[15. The Conductor]] now, or tomorrow before the party.||

      ## Before you sleep
      - The carriage went out tonight as well. **Add one.**
      - This is a good place to stop for today. Your level stays the same: tomorrow is not a night for swords.

      When you are ready, go on to [[What to wear]].
    `,
  },
  clothes: {
    chapter: FOURTH,
    title: 'What to wear',
    text: prose`
      > Philippa has a trunk of things that guests left behind. Mabel has three trunks, from people who did not know they were leaving them. By sunset, everyone in the Goose has an opinion about your collar.

      ## The invitation
      One line, one name. Write it down now: it matters.
      - **Your own.** ||It is polite, and it is honest. He will know it: in [[The last dance]], the roll to dance well has disadvantage.||
      - **An invented one.** ||The better idea. The first look of tonight does not count: they are looking for somebody who does not exist.||
      - **Nobody’s.** ||Leave it blank and keep it: a card like that can be good for something else. There is another way across, if you have read the [[Charter of the Eighth Bridge]].||

      ## Who goes with you
      Whoever has a nail, dressed up. Sergeant Pike looks like a cupboard with a bow. Judith looks better than you do. Sister Clemence is going as herself, and nobody will notice.

      ## The rule of the house: looks
      Tonight you are among people who must not notice you. Keep a second number, the **looks**. It starts at zero. When a page tells you to, add one. When it gets to **three**, stop whatever you were doing: ||somebody taps you on the shoulder. Read [[The last dance]].||

      ## Five minutes to midnight
      Go to the end of the quay, where the river is widest. Open [[17. The one that was missing]].
    `,
  },
  bridge: {
    chapter: FOURTH,
    title: '17. The one that was missing',
    text: prose`
      Click **See on the map**, below the title, to get to the new map.

      > Midnight. Behind you, very small, the orchestra begins. The fog lies down on the water and gets up again, and there is stone in it: a pillar, an arch, a railing with lamps that light themselves, one by one, away from you. In the middle of the river, all its windows bright, stands a house. Somebody in there is playing the same waltz.

      Before the house stands the black carriage, and before the carriage the empty coat, holding out a glove. ||If you pushed it into the river, there is still some weed on it, and it holds the glove a little closer to your face.||

      ## Crossing
      - **Give it the invitation.** ||It reads the name with a finger, bows, and lets you by.||
      - **Pay the toll.** ||One copper for each of you, as it says in the [[Charter of the Eighth Bridge|charter]]. The coat trembles from top to bottom. It has waited a hundred years for somebody to do that. It bows much lower than for the invitation, and tonight it will not raise a hand against you.||
      - **Climb along outside the railing.** Strength (Athletics) or Dexterity (Acrobatics) DC 14: ||you get to the kitchen window. Go to [[22. Supper]]. If you fail, you get there wet, 1d6 cold damage, and with **one look**.||

      The big door opens before you touch it: [[18. The hall]].
    `,
  },
  hall: {
    chapter: FOURTH,
    title: '18. The hall',
    text: prose`
      **Reveal** the hall, and the cloakroom to the south of it.

      > Black and white squares, red carpet, candles that do not drip. A footman bows with a small click. Beside him there is a sign, in violet ink: SWORDS DANCE BADLY. Behind the counter of the cloakroom another footman holds out a numbered ticket and points to what you have on your belt.

      ## Your weapons
      - **Leave them.** ||You get ticket 13 and give the footman something to do. You can come back for them whenever you like, but it takes a minute.||
      - **Keep them.** Dexterity (Sleight of Hand) or Charisma (Deception) DC 12: ||it is a cane, of course. If you fail you keep it anyway, but **one look**.||

      ## The coats
      Along the wall of the cloakroom hang the coats of everyone who is here. ||Count the new ones, and you have the number you have been keeping. The others are a hundred years out of fashion, and in their pockets there is only dust.|| One of them is a lamplighter’s, if Crispin was taken. ||In it there is a sandwich, still fresh. Time does not pass on this side of the door.||

      ## Where to go
      - Straight on, to the music: [[19. The ballroom]].
      - The door to the north, behind which it is very quiet: [[21. The gallery]].
      - The other rooms are on the far side of the ballroom.
    `,
  },
  ballroom: {
    chapter: FOURTH,
    title: '19. The ballroom',
    text: prose`
      **Reveal** the ballroom.

      > They dance beautifully, and all of them have their eyes closed. The baker’s apprentice in his apron, a judge in his nightshirt, a woman with one shoe. In the tall mirrors you can see every one of them, turning. In the middle a man in black turns alone, holding nobody, with his head to one side. In the mirrors, there is nothing in that place at all.

      It is [[Lord Ravenshaw]]. ||He nods to you, as one does to a guest one does not know yet, and goes on dancing. He never interrupts a waltz.||

      ## Waking a guest
      You can get **three** people out tonight, at the most. More would be noticed.
      - **With a nail.** ||If you have one left over, push it into a heel. They wake up, you put a finger to your lips, and they walk out like someone who needs some air. **Take one off.** The nail comes back to you at the end of the night.||
      - **With an invitation.** ||If you have a [[Blank Invitation]] that is still blank, write on it: “You are expected. At home.” Put it in a hand. No roll. **Take one off.**||
      - **With what they love.** Dance with somebody and talk to them, Charisma (Performance or Persuasion) DC 13. ||If it works, they walk out without opening their eyes, and wake up on the quay: **take one off**. If it does not, **one look**.||

      ## Who is who
      - **Crispin**, if he was taken, dances with an invisible ladder. ||**Reveal** him, and tell him that a lamp has gone out. No roll: he is off to see to it. **Take one off.**||
      - **Edgar**, a big man with a small beard, dances with his head bowed, as if he were looking at the shoes of the others through his eyelids. ||Tell him that a sole has come off. No roll. **Take one off.** Before he goes, he says that somebody in this house collects shoes: whoever wears out a pair gets a new one, and the old one gets a label.||
      - The others you do not know, except the boy with the hats, if he was taken. They need a nail, a card, or a dance.

      ## Where to go
      - To the musician: [[20. The music]].
      - South, to the smell of roast: [[22. Supper]].
      - Through the salon to the east, where there is glass and a white light: [[24. The glass garden]].
      - North of the salon there is a door that somebody has oiled with great care. That is [[23. The study]].
    `,
  },
  musician: {
    chapter: FOURTH,
    title: '20. The music',
    text: prose`
      > She plays with her back very straight, and does not look at the keys. Grey dress, grey hair, grey hands, and through the hands one can see the keys. When she gets to the end of the page she stops for less than a breath, and starts again from the beginning. She has been doing this for a hundred years.

      She is **Cordelia**, and the waltz is hers. ||She is a ghost, not a prisoner like the others: she died here, on the day of the hammers, in the middle of the last ball.||

      > “Don’t stop me,” she says, hardly moving her lips. “If I stop, he counts the guests. He wanted a waltz that nobody would want to leave, and I wrote it. But I gave it an ending, because people have to go home some time. He tore it out in front of me.”

      ## The ending
      For each [[Piece of the Last Page]] that you show her, take 3 off the DC. ||She plays the few bars that are on it, very softly, and somewhere behind you a judge in a nightshirt starts looking for his hat.||
      - **Finish the waltz for her.** Charisma (Performance) DC 15, or 12 for whoever plays an instrument: ||hum the last bars as you think they should go. She listens. “That isn’t how it went,” she says. “It’s better.”||
      - **Ask what she was thinking of.** Wisdom (Insight) DC 15: ||of her mother, who used to call out of the window when it was late. While she tells you, her hands find the last bars by themselves.||

      ||If you fail at one, try the other. If you fail at both, she shakes her head and goes on, and you get **one look**.||

      ## What she promises
      ||If either one worked: “Tomorrow I’ll play it to the end. Whatever he says.” Write it down: **Cordelia’s promise**.||

      ## And one more thing
      ||He tore the page in three. One piece blew out of the window, into the river. One stayed in the score. The third he kept. “He can’t throw anything away,” she says. “It’s in the gallery. Behind me.” She is sitting in the ballroom when she says that, with her back to a wall.||
    `,
  },
  gallery: {
    chapter: FOURTH,
    title: '21. The gallery',
    text: prose`
      **Reveal** the long room to the north of the hall.

      > Portraits, in gold frames, from one end to the other. The first ones have faces. Then come faces like something seen through a wet window. Then only the clothes, painted with great care, and above the collar nothing. At the far end hangs one that is much smaller than the others, under a black cloth.

      Between you and it, a frame is empty. ||Its portrait has got tired of hanging, and is standing on the carpet, flat and dark, without a wall behind it. It is a [[Shadow|shadow]].||

      ## Getting by
      - **With light.** ||Bring a lit lantern or a light spell close to it, and it goes back into the frame, as shadows do. No roll. It stays there while the light does.||
      - **Along the wall, like a portrait.** Dexterity (Stealth) DC 13: ||you stop when it looks, and go on when it does not. If you fail, it comes.||
      - **Fight.** ||It fights in silence, and so should you. Each round of it costs nothing, but if it lasts for more than four, **one look**. If your Strength drops to 0 you do not die either: read [[If you fall]].||

      ## Under the cloth
      ||A woman at a harpsichord, laughing so hard that the painter could not get the mouth right. It is Cordelia, on the evening when she played the waltz for the first time, with its ending. He had it painted himself. He covered it himself, too.||

      ||Behind the frame, folded very small, there is a [[Piece of the Last Page]]. **Reveal** it. The folds are almost worn through, as if somebody opened it every night, and closed it again.||

      ||Take it along even if you do not mean to sing. Whoever has a piece in their hand does not have to sit down when he says please: it is on his sheet, under “Not the Ending”.||

      Beside the small portrait there is a door with a brass plate: PRIVATE. It leads to [[23. The study]].
    `,
  },
  supper: {
    chapter: FOURTH,
    title: '22. Supper',
    text: prose`
      **Reveal** the dining room and the kitchen beside it.

      > A table set for thirteen, with the good silver. Everything is steaming, everything smells wonderful, and there is not one crumb on the cloth. Nobody has ever eaten here. In the kitchen a footman stirs an empty pot with great conviction.

      ## The table
      - **Eat something.** ||It tastes of the best supper of your life, the exact one. You sit there for a moment with your eyes closed. Wisdom saving throw, DC 12: if you fail, it was a long moment, and **one look**.||
      - **Take a spoon.** ||It is silver, and it is cold. Six of them are worth 12 gp, and if Judith is with you, she already has the other seven.||
      - **Read the little cards.** ||Thirteen places, each with a name. Those of the empty chairs are already written too. One of them is yours, spelled correctly, whatever you wrote on the invitation.||

      ## The kitchen
      The footman, a [[Skeleton|skeleton]], does not like visitors.
      - **Help him.** ||Take a spoon and stir. After a minute he shows you, with pride, the table with the polish.||
      - **Fight him.** ||It has to be quick: if he is still standing at the end of the second round, **one look**.||
      - **Leave him alone.** ||He leaves you alone too.||

      If you get to look around: ||**reveal** a tin of [[Silver Polish]] on the table and a [[Potion of Healing]] by the door, in the pocket of an apron that belonged to somebody alive.||

      The kitchen has a small door to the salon. Go back to [[19. The ballroom]], or on from there.
    `,
  },
  study: {
    chapter: FOURTH,
    title: '23. The study',
    text: prose`
      Thieves’ tools DC 13, or Judith, or walk in as if the room were yours: Charisma (Deception) DC 13. ||If you fail, the door opens anyway, and creaks: **one look**.|| **Reveal** the study, and the salon if you came that way.

      > A desk, a lamp, and shelves full of albums: menus, dance cards, pressed flowers, a hundred years of them, each with a date and a list of guests. There is a column for when they came. There is a column for when they left, and nobody has ever written anything in it.

      ||If Blackwood got away from you in the theater, he is here: **reveal** him behind the desk. He is not armed for a fight, only for an argument. He will let you look at the book for a promise: that you will say he helped. If you refuse, he calls out, and it is **two looks**.||

      ## The book on the desk
      It is [[The Guest Book]]. **Read the item.** ||With thirteen names the music never has to stop. Lord Ravenshaw does not want your death, nor the city. He wants the party not to be over.||
      - **Cross out a name.** ||You can, once: the ink is still wet. Choose anyone on the last page. In the ballroom somebody stops in the middle of a turn, and goes to look for their coat. **Take one off**, and **one look**.||

      ## The chest
      It is locked. The small key with the violet ribbon opens it, if you bought it. Otherwise, thieves’ tools DC 15, or Judith.
      - ||Inside there are 60 gp, a [[Potion of Healing]], one more [[Blank Invitation]], and a [[Cloak of Protection]], which is the cloak that a guest forgot in the year in which your grandmother was born.||

      The invitation is blank. ||Is there anybody in the ballroom who is expected somewhere else?||
    `,
  },
  garden: {
    chapter: FOURTH,
    title: '24. The glass garden',
    text: prose`
      **Reveal** the glass garden, and the salon if you have not been there.

      > A house of glass at the end of the bridge, where the bridge was broken. White roses in tubs, all of them open. Outside it is the middle of the night. And yet it is warm in here, like a stone wall in the evening, and the water in the little fountain shines from below.

      ## The fountain
      Look into the water. ||At the bottom there is no bottom. There is a blue sky, with a sun exactly in the middle of it, and dust, and very small, a great many people with hammers. It is **the noon on which the bridge fell**, and it is still here. The house has kept that hour as well. It just does not know what to do with it.||

      ## The roses
      They drink that water. That is why they are open. ||He never comes in here.||
      - **Pick one.** Dexterity (Sleight of Hand) DC 11, because of the thorns: ||**reveal** the [[Noon Rose]] at the fountain and take it. Read the item. If you fail, 1d4 piercing damage, and you have it all the same.||
      - **Pick a second one.** ||The whole bush lets its petals fall at once, with a sigh. There was only one. Somebody in the ballroom raises his head: **one look**.||

      ## Outside the glass
      The broken end of the bridge, and the river far below. ||From here you see the house from outside. There are cracks in the stone, from the water up to the roof, and out of the cracks comes the light of noon. It is not going to hold for much longer.||

      When you have seen enough, or when it is late, read [[The last dance]].
    `,
  },
  lastDance: {
    chapter: FOURTH,
    title: 'The last dance',
    text: prose`
      > “May I?” Lord Ravenshaw is standing in front of you, with one hand held out, as if he had always been there. Close up he is neither young nor old. He smells of violets and of river. “Open eyes, at last. You can’t imagine how dull it is, to be a host among sleepers.”

      Dance with him. It is only a waltz, and it is rude to say no. If you want to do it well, Dexterity (Acrobatics) or Charisma (Performance) DC 13: ||he laughs, out loud, surprised at himself, and in return answers one more question.||

      ## One question
      He answers it truthfully. Choose one, or make up your own.
      - **What happens to them?** ||“They give me an evening. A whole one, with everything that was in it. They’d only have forgotten it.”||
      - **What happens at thirteen?** ||“With thirteen, their feet keep the time by themselves. Nobody has to play, nobody has to wind anything up. No more mornings. Have you ever seen a morning do anybody any good?”||
      - **Why?** ||He misses a step. “Because they always leave,” he says. “You light all the candles, and at some point somebody looks for their coat.”||

      ## The pen
      He leads you to the desk and offers you the pen. The next line in the book is empty.
      - **Sign.** ||**Add one**. For a moment you have never been so rested. Then the nail gets so hot that you jump, and you are on the quay, with a pen in your hand.||
      - **Decline, politely.** ||“Another time, then.” He bows. Whoever came with an invitation, or paid the toll, may leave as they came: those are the rules. Whoever climbed in leaves by the window, with 1d6 cold damage.||
      - **Attack him.** ||Not tonight. In his own ballroom, during his own hour, nothing leaves a mark on him. He takes the weapon out of your hand, wipes it, and gives it back to you. You take 2d6 cold damage and are shown to the door.||
      - **Hum the ending**, if you have a [[Piece of the Last Page]]. ||The music goes on, but he does not. For three bars he is nobody’s host, only somebody in a big empty room, with all the candles still burning. “Get out,” he says. It is not a threat. He asks you.||

      ## Before you sleep
      - One o’clock, and under your feet there is suddenly only the quay. What you left in the cloakroom is beside you, wiped clean. The carriage had been out before you arrived. **Add one.**
      - Whoever lived through this reaches 4th level: open the sheet and choose **Go up to level 4**.
      - This is a good place to stop for today.

      When you are ready, go on to [[The last afternoon]].
    `,
  },
  afternoon: {
    chapter: LAST,
    title: 'The last afternoon',
    text: prose`
      > Rain, and then no rain. Around one table of the Sleeping Goose sit a woman with oil on her nose, a queen, an innkeeper who does not believe a word of it, and a goose. Somebody has drawn the eighth bridge on the tablecloth, with gravy.

      If Edgar is back, ||he is here too, under the table, mending everybody’s shoes without having been asked.||

      ## The plan
      ||Mabel’s people have carried the orchestra out of the theater and onto a barge. On the way only one horn got lost, and it has been given back. Isolde has set the ending: what you found of the page, and for the rest, what her fingers told her. At midnight the barge starts drifting toward the house, as fast as barges drift.|| You go ahead, in the boat that Mabel promised. Your part is to reach him, and to see that he stays until the end. If you never brought her the box, she lends the boat all the same, and complains.

      ||If the Conductor is still guarding the drum, the orchestra stays in the theater and plays what it always plays. Then you have only what you bring yourself.||

      ## What you have
      Go through this list, and write down what is true. You will need it in [[29. The last waltz]].
      - You have a [[Piece of the Last Page]], or two, or all three.
      - You have the [[Noon Rose]].
      - You have Isolde’s [[Isolde’s Tuning Fork|tuning fork]].
      - The Conductor is asleep or in pieces, and the **orchestra** is on its way.
      - You have **Cordelia’s promise**.
      - You have ticket 13 from the cloakroom, or at least one copper.

      ||None of them is needed to win. Each one of them helps. If you have none, sleep well and eat a lot.||

      ## Who goes with you
      Choose for the last time. ||Those who stay will be on the quay at midnight with blankets and with wax in their ears, all of them, even those you never woke up. Philippa has made soup, just in case.||

      ## If the count is at thirteen
      ||The sun goes down in the middle of the afternoon. Nobody seems to find it strange. A few people are already tapping their feet.||

      At midnight, in the boat: [[25. Midnight, in the boat]].
    `,
  },
  firstPiece: {
    chapter: LAST,
    title: '25. Midnight, in the boat',
    text: prose`
      Click **See on the map**, below the title, to get to the new map.

      > Midnight, in the middle of the river. The house comes out of the fog, as it did yesterday, with all its windows lit. Then there is a crack, like ice in March. And it goes on coming, but in pieces: a terrace, a room full of coats, a garden, a ballroom without a ceiling, turning slowly in the current. Light comes up between them. It is midnight, and it is the light of noon.

      ||He did not want to wait any longer, not after last night. He is trying to hold on to the hour with the guests he has. It is too heavy, and the house has remembered how it ended.||

      Your boat bumps against what is left of the terrace. On the biggest piece, they are still dancing.

      ## The boards
      From piece to piece somebody has laid boards. The footmen are nothing if not tidy. If you ever fall in, ||1d6 cold damage, and you climb out on the piece you came from.||

      ## Looking around
      - Wisdom (Perception) DC 12: ||to the south two violet coats are carrying other coats to where it is dry. To the north nobody is moving, and yet something is tapping, a hundred times over, always in time.||
      - In the boat, under the tarpaulin, you can still take tonight’s short rest, at the usual price.

      ## Which way
      - South, to the coats: [[26. Three hundred coats]]. From there the boards go on to the garden, where the light is strongest.
      - North, to the tapping: [[27. The shoes]].
      - Both ways lead to the ballroom, and there is time for both.

      This is also where you wake up, if you fall further in.
    `,
  },
  coats: {
    chapter: LAST,
    title: '26. Three hundred coats',
    text: prose`
      **Reveal** the piece with the coats.

      > The ceiling is gone, one wall is gone, and the river comes in over the carpet. Behind the counter stand two footmen, up to their ankles in water, very straight, waiting for the next guest.

      They are two [[Skeleton|skeletons]], and tonight they have been told not to be polite.

      ## What to do
      - **Show ticket 13**, if you left your weapons here last night. ||They look at it, look at each other, and begin to search. There are three hundred coats, and what belongs to that number is hanging from your belt. They will still be searching tomorrow.||
      - **Fight.** ||They fight back to back, behind the counter. Push over the rack of coats (an action, no roll) and for one round they do not attack: they pick everything up. They can’t help it.||
      - **Walk through as one of them.** Charisma (Deception) or Dexterity (Stealth) DC 13: ||a wet coat over your arm, a nod, and on you go. If you fail, fight.||

      ||If Blackwood got away and you did not make him a promise in the study, **reveal** him too, at the end of the first round. He comes over the boards with his shoes in his hand, sees how things are, and sits down on the chest until it is over. Then he asks who won.||

      ## The chest
      It stands behind the counter, open to anyone who can lift the lid: 75 gp, two [[Potion of Healing|potions of healing]], and the coppers of a hundred years. ||Take **one** of those. You will see why.||

      Over the boards to the east: [[28. The mirror]].
    `,
  },
  shoes: {
    chapter: LAST,
    title: '27. The shoes',
    text: prose`
      **Reveal** the piece to the north.

      > Yesterday this was the gallery. Most of the portraits are in the river, and in their place stands what he really collects: shoes. Rows and rows of them, with the soles danced right through, each pair with a label and a name. The new ones are in front. They are tapping along with the waltz, all by themselves.

      These are the evenings of those who are dancing over there. ||Tie the laces of a pair together, and it stops. Its owner stumbles, opens their eyes in the middle of a turn, and wants to go home.||

      ## Tying them together
      Each pair takes a moment, and it kicks.
      - The first **two** are easy. ||For each one, **take one off** the count, and [[Lord Ravenshaw]] starts with 3 hit points fewer.||
      - After that, as many as you dare. For each one roll 1d6. ||From 3 to 6 it works, just like the first two. With 1 or 2 the lace snaps: stop there. Whoever it belonged to has lost that evening for good, and the pair runs off over the boards to tell on you. **Reveal** one more footman among the coats, if you have not been there yet.||

      ## Your own
      In the front row there is a gap, and a label with your name on it, spelled correctly. ||Tear the label up. The shoes you still need.||

      ## Under the bench
      ||**Reveal** a tin of [[Silver Polish]]. Somebody has to do the buckles.||

      Over the boards to the east: [[29. The last waltz]].
    `,
  },
  mirror: {
    chapter: LAST,
    title: '28. The mirror',
    text: prose`
      **Reveal** the piece with the fountain.

      > The glass has fallen out of the garden, and the roses stand in the open. Where the little fountain was, noon comes straight up out of the ground, like a tree made of light. Beside it leans a tall mirror from the ballroom, on a stand that turns, and it is turned the wrong way.

      Next to the mirror stands somebody in the rags of a uniform, dripping. ||He is the last collector, a [[Zombie|zombie]]. This was his end of the bridge.|| When he sees you, he holds out his hand, more from habit than from hope.

      ## The collector
      - **Pay him a copper.** ||He closes his fingers around it. He looks at the light, looks at you, and puts his shoulder to the mirror before you have even asked. No roll.||
      - **Turn it yourself.** Strength (Athletics) DC 13, with advantage if somebody helps: ||it turns. If you fail, it turns as well, but he grabs you from behind first. Fight him, or pay up.||

      ## What the mirror does
      ||It throws the noon on which the bridge fell across the water and into the ballroom. From now on there is **noon light** over there. You hear somebody ask for the curtains to be drawn. There are no curtains anymore.||

      Over the boards to the north: [[29. The last waltz]].
    `,
  },
  lastWaltz: {
    chapter: LAST,
    title: '29. The last waltz',
    text: prose`
      **Reveal** the biggest piece, to the east.

      > The floor has four holes in it, and the chandelier has come down and is still burning. And they dance. They go around with their eyes closed, past the holes, past the lights, and nobody ever takes a wrong step. In the middle stands Lord Ravenshaw with his arms spread, as if he could hold the walls together that way. There are hardly any walls.

      > “You are late,” he says. “No. What am I saying? You are early. It isn’t over yet.”

      ## Before the first blow
      - **Show him the last page**, if you have at least one piece of it. ||Do not fight yet. Read [[The last page]].||
      - **Say nothing.** ||He straightens your collar, apologizes for the draft, and draws his cane. He would rather have danced.||

      ## The fight
      His sheet says how he fights. Alone, use his 45 hit points and one attack on each turn, and he regains 2 hit points at a time, not 5. Subtract 3 for each pair of shoes that you tied together, and add 15 if the count was at thirteen when this night began. He can feel the end coming, and holds on harder: add 5 for each of these that you have, the noon light, the rose, the tuning fork, the promise and the orchestra. The dancers are in nobody’s way.
      - **The floor**: at the end of each round, roll 1d4: 1 northwest, 2 northeast, 3 southwest, 4 southeast. ||That hole gets bigger. Whoever is next to it makes a DC 12 Dexterity saving throw, or takes 1d6 cold damage and needs half of the next movement to climb out.||
      - **The river**: if he is next to a hole, an action and Strength (Athletics) DC 14 push him in. ||He takes 3d6 radiant damage and climbs out on the same side.||
      - **The noon light**, if the mirror is turned: he takes 1d6 radiant damage at the start of each of his turns, and does not regain any hit points. An action at one of the mirrors on the wall, and Dexterity DC 13: ||it is thrown back at him once more, and from then on it is 2d6.||
      - **The [[Noon Rose]] and the [[Isolde’s Tuning Fork|tuning fork]]**: ||each does what it says on the item, once.||
      - **Cordelia’s promise**: ||at the end of the second round she gets to the end of the page, and does not go back. He turns his head to listen. He loses his next turn.||
      - **The orchestra**, if it is on its way: ||at the end of the third round, or of the fourth if the Conductor was in pieces, the barge comes out of the fog, and an orchestra of brass plays the ending. Everything trembles. He has no attack left but the cold hand, and does not regain any hit points.||

      ## When he has 0 hit points
      ||He stays on his feet, because one does not sit down while others are dancing. Then the music comes to its last bar. He bows, as deep as on the first evening, and noon goes right through him.|| Read [[The morning]].
    `,
  },
  lastPage: {
    chapter: LAST,
    title: 'The last page',
    text: prose`
      This page is only for whoever has at least one [[Piece of the Last Page]].

      ||You hold up what you have, so that Cordelia can see it. She looks at it for exactly three beats.||

      > ||“No,” says Lord Ravenshaw. And then, because he has been well brought up: “Please.” You hold out your hand to him. “May I?” you say.||

      ||The fourth line of the charter: when the music is over, everybody goes home, the host included. He signed it himself. In a hundred years nobody has asked him for the last dance.||

      ## Dance it with him
      Three figures, three rolls. The DC is 14 with one piece of the page, 11 with two, and 8 with three. Take off another 2 if you got him to laugh last night, and 2 if you have the [[Charter of the Eighth Bridge]] with you.
      - **The turn.** Dexterity (Acrobatics) or Charisma (Performance): ||past the four holes, faster and faster, until he has to look at his feet and not at the door.||
      - **The promenade.** Wisdom (Insight): ||arm in arm, past the dancers. Tell him who each of them is, and who is waiting for them. If you do not know, guess. He has never asked.||
      - **The bow.** Charisma (Persuasion): ||tell him that it was a lovely party. Say it the way one says it at the door, with one’s coat already on.||

      ## How it ends
      - **Two successes, or three.** ||Cordelia plays the last bar. It is very simple. He stands still, the music is over, and nothing bad happens. “Oh,” he says. “Is that all?” There is no fight. **Take two off**, and read [[The morning]].||
      - **Fewer.** ||He lets go of your hand. “From the beginning, please,” he says, and draws the sword without haste. Fight, in [[29. The last waltz]]. He has 10 hit points fewer, because his heart is not in it, and with half of them left he asks how that bow went. You may show him: it counts as two successes.||
    `,
  },
  morning: {
    chapter: MORNING,
    title: 'The morning',
    text: prose`
      > It is quiet. It has not been this quiet at this hour all summer. On the broken floor people open their eyes, look at each other, look at their nightshirts, and let go of each other’s hands. Somebody says, “Excuse me.” Over the roofs the fog turns grey, and then yellow.

      ## Getting home
      The pieces of the house drift to the quay, one after another, like boats that know the way. ||They last until the last guest has stepped off. If you have Cordelia’s promise, she closes the lid over the keys, looks at her hands, and then there is only the lid.||

      ||If the Conductor was still guarding the drum: at the last bar he lowered his baton of his own accord. He has been at the Painted Moon for forty years, and he knew that something was missing.||

      ## The host
      - **If you beat him:** ||what stays behind is a black tailcoat, very well brushed. In the pocket there is a list in his own hand: candles, flowers, ice. And below, crossed out many times: “Ask if somebody would like to stay for breakfast.”||
      - **If you danced it with him:** ||he goes ashore on your arm and says good night to everyone, one by one. On the first stone of the quay he stops. “Is it always like this?” he asks, and means the sky. “Every day,” you say. He looks for his hat, puts it on, and then there is only the hat.||
      - **If the hour ended without you:** ||the music ran down, as it does every night, and this time nobody wound it up again: Isolde has thrown the crank into the river. That saved you, all of you. He is still down there, in what is left of the house, and nobody has asked him for the last dance.||

      ## The drum
      Edgar pulls out the pins, four thousand of them, one by one, with a cobbler’s patience. ||By winter there is a bronze nail in every heel in Sevenbridge. Just in case.||

      Now read [[Who came back]].
    `,
  },
  whoCameBack: {
    chapter: MORNING,
    title: 'Who came back',
    text: prose`
      Look at your number one last time. If you have **Cordelia’s promise**, ||take two more off (not if the hour ended without you).||

      ## The count
      - **Up to five.** ||All of them. They stand on the quay in blankets and ballgowns and nightshirts, on very sore feet. The judge asks if he said anything foolish. Not one of them has lost more than an evening, and somebody has already started to play the waltz, with the last page.||
      - **From six to nine.** ||They came back, and each of them left something there. The baker’s apprentice has a grey lock at the age of nineteen. The woman with one shoe no longer remembers the name of her street. They laugh about it, and hold on to each other’s sleeves.||
      - **From ten to twelve.** ||They came back old. Not all of them. But this morning in Sevenbridge there are daughters who are the same age as their mothers, and nobody knows whether to cry or to make coffee. They make coffee.||
      - **Thirteen.** ||The music ended, but not everybody heard it. Three chairs at the Goose stay empty. And sometimes, around midnight, in thick fog, whoever stands very still on the quay notices that one of their feet is keeping time.||

      ## The others
      - **Crispin** lights the lamps again. ||All of them, and since that night one more: at the end of the quay, where there is no bridge, “in case somebody wants to come home”.||
      - **Blackwood**, ||if he got away, sends in his resignation, in triplicate and with no mistakes. If he is in a cupboard, somebody ought to let him out.||
      - **The Coachman**: ||Mabel has a new coat. She says that it is very warm, and that it sometimes holds the door open for her.||

      Finally, read [[What you take with you]].
    `,
  },
  rewards: {
    chapter: MORNING,
    title: 'What you take with you',
    text: prose`
      > Breakfast at the Sleeping Goose. All over the room people put their feet on the floor, very carefully, and wait. Nothing hurts. Philippa puts another plate on the table, and does not say for whom.

      ## What is yours
      - What you found on the way. The [[Bronze Nail|nails]] no longer tick, but your heel has never held so well.
      - The city finds **100 gp** for you in one of the secretary’s drawers. It had a label: “Unforeseen”.
      - Augusta, if you fed her, ||who has decided that you belong to her. Until you reach the edge of the city. She has an inn to run.||
      - Whoever lived through this reaches 5th level: open the sheet and choose **Go up to level 5**.
      - To play this character in other stories, choose **Keep among my characters** on the sheet.

      ## Another night
      The story changes with the choices. ||Did you pay the toll? Did you applaud? Did you see what is in the fountain? Did you find all three pieces of the page, and did he go home by himself, or did you have to see him out? If any answer is no, there is still something in the fog.||

      ## And afterwards
      On a mountain pass, a few days from here, there is a beacon with a keeper and a very good dog. It is a shorter story, for one to three as well, and it starts at 1st level. The longer ones ask for at least three players, and this character already has something to tell there.
    `,
  },
  truth: {
    chapter: MASTER,
    title: 'What is going on',
    text: prose`
      If you are playing alone, stop here: this page tells everything.

      ||A hundred years ago Sevenbridge had **eight** bridges, and in the middle of the eighth stood the house of **Lord Ravenshaw**, who gave the best balls in the city. He was a vampire, and a rather singular one: what he drinks is not blood, but **evenings**. People came out of his house older, and could not say what had been so nice.||

      ||What he could not bear was the moment when the first guest looks for their coat. So he ordered a waltz from the musician **Cordelia** that nobody would want to leave. She wrote it, and gave it an ending. He tore that page out, in three pieces, and she had to begin again, and again, for three days. On the third day, at noon, the city brought the bridge down with the house on it. Running water has kept him at the bottom ever since, in the hour he had not finished.||

      ||This summer the secretary, **Blackwood**, who reads old papers and is afraid of growing old, found the score. He gave it to the mechanical orchestra of the theater, together with bronze from the old bridge. Since then it plays at midnight, until it has run down. For that hour whoever hears it dances in their sleep, the house answers with the same waltz, and the bridge is there.||

      ||He sends for guests: hardly any in the first weeks, and now one or more each night. With **thirteen** in the ballroom, their steps keep the time by themselves: he no longer needs the orchestra, and the hour does not end. That is the number the players keep.||

      ||**Isolde** built the drum without knowing what it would do. **Edgar**, her husband, the cobbler of the theater, made three nails out of the bronze that was left over: whoever has it in their heel hears the machine, and not the waltz. He gave them to Crispin, who works at night. When Isolde wanted to stop, they took Edgar.||

      ## How it can end
      - ||**With a fight.** Everything they collected on the way helps in it.||
      - ||**With the last page.** One piece is in the collector’s box, one under the Conductor’s podium, one in the gallery. Whoever has at least one can ask him for the last dance, and with all three it is hard to fail. When the music is over, everybody goes home, the host included.||
    `,
  },
  who: {
    chapter: MASTER,
    title: 'Who is who',
    text: prose`
      If you are playing alone, stop here: you will meet all of them.

      ## Awake
      - ||**Crispin Ward**, the lamplighter, sixty. He apologizes to every lamp he puts out, and dances better asleep than awake.||
      - ||**Mabel**, Queen of Rags, seventy. She steals from everyone and lets nobody go hungry. Her grandmother held one of the hammers.||
      - ||**Isolde Marlowe**, who builds the machines of the theater, forty-five. She can make a storm out of three planks, and has not slept in three months.||
      - ||**Edgar**, her husband, the cobbler. He forgets faces and never forgets a foot.||
      - ||[[Augusta]], a goose. She is right.||

      ## The three in the square
      - ||**Sergeant Pike** follows the rules and is happy when there are any. He whispers louder than others shout.||
      - ||**Judith** robs only people who would not notice, and is offended when they do.||
      - ||**Sister Clemence** has waited forty years for something to happen on her night shift.||

      ## The house
      - ||[[Lord Ravenshaw]]. The most attentive host in the world, and afraid of an empty room. He never raises his voice and he never lies. He simply does not hear when somebody says good night.||
      - ||[[Secretary Blackwood]]. Not cruel, only thorough. He has made a form for the end of the world.||
      - ||**Cordelia**, the musician. A ghost with perfect posture. She has had a hundred years to think about four bars.||
      - ||[[The Coachman]] and the footmen. They carry people as one carries soup.||
    `,
  },
  running: {
    chapter: MASTER,
    title: 'How to run it',
    text: prose`
      If you are playing alone, stop here: the pages of each night are all you need.

      The pages from [[1. The common room]] on are for you too: read the passages aloud, and let the players choose. The choices marked in bold are only the most likely ones.

      ## The rhythm
      - One night, one session. At the beginning of each one, open its map under **Maps** and show it to the players.
      - Keep [[The count]] where everybody can see it. ||Do not explain what it counts until they ask, or until they read the footman’s list.||
      - The looks of the fourth night, on the other hand, work better in the open from the start.
      - Find a waltz. Play it at midnight, and stop it in the middle of a bar.

      ## If they get stuck
      - ||Isolde knows what has to be done, and Mabel knows who to ask. One of the two can turn up at the Goose at breakfast.||
      - ||The invitation can always be replaced by the charter, and the charter by the kitchen window.||
      - ||A piece of the page that they missed can float by: Mabel’s people fish everything out of the river.||

      ## If they are too clever
      - ||**They smash the orchestra at once.** Isolde stops them, with the hammer if she has to: Edgar is over there.||
      - ||**They go to the house on the first night.** Without an invitation or a copper, the empty coat closes the way. If they do have a copper, let them in, and move the rest: it is a wonderful mistake.||
      - ||**They stop up their ears with wax.** It works, as it does for Isolde. But whoever hears nothing does not hear footsteps either: whoever comes from behind always surprises them.||

      ## The tone
      ||The house is sad and beautiful before it is frightening, and the dancing city is funny before it is both. Nobody in the house is in a hurry. Let the players be the only ones who run.||
    `,
  },
  fights: {
    chapter: MASTER,
    title: 'Fights for one, two, or three',
    text: prose`
      If you are playing alone, stop here: what is on the map is already right for you.

      ## Who is on the map
      ||The creatures in plain sight are enough for **one** character and whoever goes along. For more, there are others, hidden: reveal **one** with two characters, and **both** with three.||

      - ||The kitchen: one [[Giant rat|giant rat]], and up to two more.||
      - ||By the bridge: one footman, a [[Skeleton|skeleton]], and up to two more.||
      - ||The old pier: one [[Zombie|zombie]], and up to two more. Each wants a copper.||
      - ||The quay: [[The Coachman]], and up to two footmen.||
      - ||The stage: the Conductor, an [[Animated armor|animated armor]], and up to two [[Flying sword|flying swords]], which are violin bows.||
      - ||The stalls: [[Secretary Blackwood]], and up to two footmen.||
      - ||The gallery: one [[Shadow|shadow]], and up to two more. Light stops all of them.||
      - ||The cloakroom, adrift: two footmen, and up to two more.||
      - ||The last waltz: [[Lord Ravenshaw]], and up to two empty coats, each a [[The Coachman|Coachman]]. His sheet says how many attacks and hit points he has.||

      ## With one player
      Use the rules under “A hero alone” in [[How to play alone]], and let the player command whoever has the nail. With two or three players leave those rules out.

      ## The nails
      ||Each character needs one. Those left over are what wakes guests in [[19. The ballroom]] without a roll, so with three characters that night is harder: accept good ideas.||

      ## The characters
      There are four ready ones. Each player chooses one on coming to the table. Remove the tokens of those left over from the maps. With 0 hit points, use the usual rules; if everybody falls, use [[If you fall]].
    `,
  },
} satisfies Record<string, PageText>;

export type PageId = keyof typeof PAGES;

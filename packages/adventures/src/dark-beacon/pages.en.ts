import type { PageText } from '../in-each-language.js';
import { prose } from '../prose.js';

const BEFORE = 'Before you play';
const EVENING = 'The evening';
const TOWER = 'The tower';
const DAWN = 'Before dawn';
const MASTER = 'For the game master';

export const PAGES = {
  start: {
    chapter: BEFORE,
    title: 'Where to start',
    text: prose`
      This is a short story for one to three characters of 1st level. It takes one to two hours, and all of it happens on a single map.

      ## Playing alone
      Read [[How to play alone]], and then [[At the inn]]. Nobody else is needed: these pages do the work of the game master. Open each one only when the story sends you to it.

      ## Running it for one to three people
      Read [[What is going on]] and [[Fights for one, two, or three]] first. They tell the whole story, so they are not for whoever is going to play alone.
    `,
  },
  alone: {
    chapter: BEFORE,
    title: 'How to play alone',
    text: prose`
      ## Get ready
      - Choose who you are when the map opens: one of the four characters, or your own. You can change later in **Characters**. Dandara and Anselm have an easier time; Nina and Ilan have to be clever.
      - The others stay at the inn, and leave the map by themselves.
      - Keep **See as a player** on, among the tools of the table: “Play alone” turned it on for you. The fog hides what you have not found yet.
      - The blurred passages give surprises away. Click one only after making that choice or going through that.
      - The dog is yours. It moves and fights right after you do.

      ## How it goes
      - Walk your token to a numbered pin and click on it to read what is there.
      - A page says **Reveal** when you get to see a room. Open **Fog**, choose “Reveal”, and drag over the whole room.
      - Read until something asks for a choice, decide, and only then go on.
      - When you roll, roll in the open: the story also goes on when you fail.

      ## In a fight
      - Click the token of an enemy and then the heart to open its sheet. Its attacks are under “Actions”, at the end.
      - The highlighted numbers in the text roll the dice: the first one is to hit, the second is the damage.
      - An attack hits if the total is equal to or higher than the AC of the target. Take the damage from its hit points on the same sheet.

      ## A hero alone
      - Once per fight, roll any one of your d20s again and use the better number.
      - With 0 hit points you do not die: read [[If you fall]].

      ## The marks of the mist
      The night does not wait. Write down a **mark** whenever a page tells you to, and also each time you take a short rest, which here takes ten minutes instead of an hour. The marks count at the end.

      ## When a page has no answer
      Ask a question that can be answered with yes or no, and roll 1d6. From 1 to 2, no. From 3 to 4, yes, but it costs something. From 5 to 6, yes.
    `,
  },
  inn: {
    chapter: EVENING,
    title: 'At the inn',
    text: prose`
      > The inn at Fogford is warm, smells of onion soup, and has gone quiet. Everyone is looking out of the same window. Up on the pass, where the beacon has burned every night for a hundred years, there is nothing. Only the mist, coming down.

      > Something scratches at the door. A big dog walks in, soaked, with a chewed rope around its neck. It passes by the fire and by the soup, sits down in front of the one person carrying a weapon, and waits.

      The innkeeper, **Agnes**, knows the dog: it is **Thunder**, and he never leaves **Benedicta**, the keeper of the beacon.

      ## What Agnes asks
      The salt wagons cross the pass tonight, and her daughter Lily is driving the first one. Without the light they will miss the road, and beside the road there is a cliff. Somebody has to light the beacon **before midnight**. She offers **30 gp**, which is all there is in the jar.

      ## What Agnes knows
      - Benedicta is seventy and as tough as a boot. If the light is out, somebody put it out.
      - Three strangers came through yesterday and bought rope. Their leader, a woman with a red scarf, paid and said thank you.
      - The tower is older than the village. Benedicta says that the first keepers are still down there, and that they are good company.

      ## Before going up
      Agnes packs a **backpack**. It is on the map, beside the path: open it and take what is inside. The [[Watcher’s Charm]] was her grandmother’s.

      Thunder is already at the door. Go on to [[1. The yard]].
    `,
  },
  yard: {
    chapter: TOWER,
    title: '1. The yard',
    text: prose`
      > The path ends in front of a round tower, black against the mist. No light at the top. The door is closed, and a thread of smoke comes out of the chimney. To the left stands a small stable, and from it comes a sound that is either a saw or somebody snoring.

      Thunder growls at the tower, not at the stable.

      ## Looking around
      Wisdom (Perception) DC 10: ||three pairs of boots went in, and the smallest came out to look at the cliff and went back. Between the stones of the wall there are old words, worn down by the wind: **“I keep the night.”**||

      ## Where to go
      - To the stable, to see who is snoring: [[2. The stable]].
      - Straight to the door of the tower: [[3. The hall]].
    `,
  },
  stable: {
    chapter: TOWER,
    title: '2. The stable',
    text: prose`
      **Reveal** the stable.

      > A young man sleeps on the hay with his mouth open, a crossbow in his arms like a doll. He was put here to keep watch.

      It is **Pip**, a [[Bandit|bandit]] for exactly nine days.

      ## What to do
      - **Leave him alone.** Dexterity (Stealth) DC 8 to go out as you came in.
      - **Take the crossbow and wake him.** ||He raises his hands at once and tells everything he knows, below.||
      - **Tie him up.** ||There is plenty of rope. He asks, politely, for a blanket.||
      - **Attack.** ||He wakes up and fights, and gives up with 5 hit points or less. The noise costs a **mark**.||

      ||If you fail to be quiet, he wakes up scared. Charisma (Persuasion or Intimidation) DC 10 calms him down; if not, he fights.||

      ## What Pip knows
      - ||There are two more in the tower: Bruno, down in the hall, and the boss, **Magpie**, up by the lamp.||
      - ||Whoever knocks and says **“salt and shadow”** gets in without a fight.||
      - ||They only wanted the wagons to stop. Nobody told him about the cliff. When he hears of it, he turns pale.||
      - ||The old woman is locked in the cellar, and something else is down there. It walks at night, since the light went out.||

      Go on to [[3. The hall]].
    `,
  },
  hall: {
    chapter: TOWER,
    title: '3. The hall',
    text: prose`
      The door is not locked. You can walk in, or knock and say the password, if you know it. **Reveal** the round hall.

      > A fire, a table, a stew somebody else made. A large man plays dice against himself, and he is losing. He looks up.

      It is **Bruno**, a [[Bandit|bandit]].

      ## Getting past Bruno
      - **With the password.** ||He thinks you are the new one and goes back to his dice. You can look around in peace.||
      - **Talking.** Charisma (Deception or Persuasion) DC 13. ||Tell him about the cliff or about Lily, and the DC is 10. Convinced, he takes his coat and goes down to the village without looking back.||
      - **Fighting.** ||He fights with a scimitar and gives up with 3 hit points or less.||

      ## What is here
      - On the table, under the dice, the [[Book of the Watch]]. **Read the item**: the last page matters.
      - On the bookshelf, the [[Key to the Cellar]].
      - The fire is good for a short rest. It costs a **mark**, as always.

      ## Where to go
      - Down the trapdoor, where somebody is knocking on something: [[4. The cellar]].
      - Up the spiral stairs, where somebody is walking from one side to the other: [[6. The lamp room]]. But a beacon needs fire, and up there everything is dark.
    `,
  },
  cellar: {
    chapter: TOWER,
    title: '4. The cellar',
    text: prose`
      Move your token to the cellar, on the right side of the map, at the foot of the stairs. **Reveal** the room.

      > It smells of apples and wet stone. Behind a row of bars an old woman is banging a tin mug, in no hurry, like someone who has been at it for hours. She stops. “That took you long enough,” she tells the dog.

      From behind the sacks comes a [[Giant rat|giant rat]], fat and offended. It attacks whoever comes closest to the apples. An apple thrown far away also solves it: Dexterity DC 10.

      ## Benedicta
      The key from the hall opens the bars. Without it, Dexterity with thieves’ tools DC 12 or Strength DC 15; failing costs a **mark**, and then it opens anyway.

      - ||“They threw water on the lamp, the fools. Water! Now it only takes the **First Flame**, the one that is down in the crypt.”||
      - ||“The ones who sleep there are the first keepers. They get up when the light goes out, and they do not know who is who. Tell them what is written on the wall of the tower. **I keep the night.** And mean it.”||
      - Her knee is swollen and she cannot climb. She stays, with the mug, in case the rat comes back.
      - ||Asked about the woman with the red scarf, she frowns. “I have seen that scarf before. Look in the book, twenty years back.”||

      ## What is here
      The chest holds what the keepers put away for bad days.

      The passage on the right leads to [[5. The crypt]].
    `,
  },
  crypt: {
    chapter: TOWER,
    title: '5. The crypt',
    text: prose`
      **Reveal** the crypt and the passage.

      > Two stone tombs, a clean floor, fresh flowers. At the far end an old lantern burns all by itself, with a small, steady flame. Between you and it, someone is standing. There is nothing left of them but bones, and they hold a sword the way one holds a post.

      It is a [[Skeleton|skeleton]], the first keeper. Thunder lies down and wags his tail.

      ## What to do
      - **Say the words.** ||Whoever says “I keep the night” out loud needs no roll. The keeper lowers the sword, steps aside, and stays there watching you, almost proud.||
      - **Go around.** Dexterity (Stealth) DC 13 to reach the lantern and come back. If you fail, it attacks.
      - **Fight.** ||It fights until it falls, and does not follow anyone out of the crypt. The noise costs a **mark**.||

      ## The First Flame
      Take the [[Lantern of the First Flame]] from the pedestal. It weighs almost nothing. The whole way up it leans forward, like a dog that knows the road.

      Now to the top: [[6. The lamp room]].
    `,
  },
  lamp: {
    chapter: TOWER,
    title: '6. The lamp room',
    text: prose`
      Move your token to the top of the tower, on the right side of the map, beside the stairs. **Reveal** the round room.

      > Up here the wind has teeth. The great lamp takes up the middle of the room, wet and dead. Leaning on the parapet, a woman with a red scarf watches the pass. Far below, very small, a line of lanterns is moving in the wrong direction.

      > “Do not come any closer,” she says, and draws her sword. “In an hour they stop, we take the salt, and nobody gets hurt.”

      It is [[Magpie]]. ||She does not know about the cliff.||

      ## Talking
      - **With the [[Book of the Watch]]**: ||show her the page from twenty years ago. No roll is needed. She reads it twice, and puts the sword away.||
      - **Without it**: ||Charisma (Persuasion) DC 14, or 11 if you tell her about the cliff. One try only. If you fail, she attacks.||

      ## Lighting the lamp
      Whoever has the [[Lantern of the First Flame]] lights the lamp with one action, standing next to it. It can be done in the middle of the fight. ||With the lamp lit, Magpie sees the wagons, sees the cliff, and lets go of the sword.||

      Without the lantern the lamp does not catch. It is down in [[5. The crypt]], and going to get it now costs a **mark**.

      ## Fighting
      ||She fights well, but not to the death: she gives up with 7 hit points or less.||

      When the lamp is lit, read [[When the light comes back]].
    `,
  },
  fall: {
    chapter: DAWN,
    title: 'If you fall',
    text: prose`
      > First the dark. Then a cold nose, a very wet tongue, and somebody grumbling.

      The mist decides, and tonight it is patient. Add **two marks** and wake up with half of your hit points, rounded up. Thunder is with you, even if he had fallen too.

      ## Where you wake up
      - **You fell to one of the bandits.** ||You are in the cellar, and Benedicta is bandaging you with a piece of her own coat. Your things are in a corner: nobody there wanted to be a murderer. Go on from [[4. The cellar]]. Whoever knocked you down has the hit points they had left.||
      - **You fell to the rat or to the keeper.** ||You are at the foot of the cellar stairs. The rat is gone. The keeper is back in place, as if nothing had happened.||

      If this is the third time, the night is over: ||read [[When the light comes back]] as if you had six marks. Thunder went up on his own, with the lantern between his teeth.||
    `,
  },
  light: {
    chapter: DAWN,
    title: 'When the light comes back',
    text: prose`
      > The flame hesitates, takes, and climbs. The light goes out over the mist like a hand over a tablecloth, and the mist lies down. Below, one by one, the little lanterns stop, turn, and find the road.

      ## Count your marks
      - **Up to two.** ||All the wagons arrive. Lily comes up the tower running, still holding the reins, and hugs the dog first.||
      - **Three or four.** ||The last wagon lost a wheel at the edge. Nobody is hurt, but half of the salt went down the cliff. The village will have a hard winter, and will talk about you all the same.||
      - **Five or more.** ||The first wagon was already hanging over the edge when the light came. Lily jumped in time. She limps, laughs too loudly, and does not want to talk about it today.||

      ## Magpie
      If she is alive, what happens to her is up to you.
      - **Let her stay.** ||Benedicta needs two good knees up here. Magpie asks if the bed is the same one.||
      - **Hand her over.** ||She goes down without a rope and without a word. Pip, if he is around, carries her scarf.||
      - **Let her go.** ||In the morning there is a small coin on the windowsill, and it was not there before.||

      Now read [[The way down]].
    `,
  },
  rewards: {
    chapter: DAWN,
    title: 'The way down',
    text: prose`
      > It is morning in Fogford. The soup is the same, the window is the same, and nobody is looking out of it.

      ## What you take with you
      - The **30 gp** from Agnes’s jar. With five marks or more she still wants to pay. Accept half, if it helps.
      - The [[Watcher’s Charm]], which is yours to keep.
      - The [[Lantern of the First Flame]] goes back to the crypt. The keeper was waiting for it.
      - Whoever lived through this reaches 2nd level: open the sheet and choose **Go up to level 2**.
      - To play this character in other stories, choose **Keep among my characters** on the sheet.
      - Thunder stays with Benedicta. He walks you to the bridge, though, and there he sits until you are out of sight.

      ## Another night
      The story changes with the choices. ||Did you find out what was written in the book? Did you hear the password? Did the first keeper lower the sword? If any answer is no, there is still something up there.||

      ## And afterwards
      In Waterstone, two days down the river, a mill is turning without any wind. And in Three Oaks they need people for something bigger. These are two other ready stories, for three players or more: this character can go along.
    `,
  },
  truth: {
    chapter: MASTER,
    title: 'What is going on',
    text: prose`
      If you are playing alone, stop here: this page tells everything.

      ||The mist of the pass is older than the road, and it likes to lead people astray. A hundred years ago the first keepers lit a flame that it cannot swallow, and swore to look after it. They still do: when the beacon goes out, they get up from their tombs.||

      ||**Magpie** leads a gang of three. She wants to stop the salt wagons in the dark, take the cargo, and pay what she owes. She put out the lamp with a bucket of water and locked up the keeper. She has no idea that, without the light, the road goes over the cliff.||

      ||She was here before. **Twenty years ago**, a girl lost in the mist followed the light to the door. Benedicta gave her soup, a bed, and a red scarf, and wrote it all down in the [[Book of the Watch]]. Magpie remembers the soup and the light, but she thought it was another tower.||

      ## Who is who
      - ||**Benedicta**, the keeper, seventy. She talks to the dog as if he were the one in charge.||
      - ||**Magpie**, thirty. Polite, tired, quick with the sword. She never wanted to hurt anyone.||
      - ||**Bruno and Pip**, her gang. One plays dice badly, and the other sleeps on duty.||
      - ||**Thunder**, a [[Mastiff|mastiff]]. He is braver than he is smart, and he is very smart.||

      ## How to run it
      The pages from [[At the inn]] on are for you too: read the passages aloud, and let the players choose. The ways out marked in bold are only the most likely ones.
    `,
  },
  fights: {
    chapter: MASTER,
    title: 'Fights for one, two, or three',
    text: prose`
      If you are playing alone, stop here: what is on the map is already right for you.

      ## Who is on the map
      ||The creatures in plain sight are enough for **one** character. In each room there are two more, hidden: reveal **one** of them with two characters, and **both** with three. The stable is the same for everyone.||

      - ||The hall: one [[Bandit|bandit]], and up to two more.||
      - ||The cellar: one [[Giant rat|rat]], and up to two more.||
      - ||The crypt: one [[Skeleton|skeleton]], and up to two more. The words on the wall stop all of them.||
      - ||The lamp room: [[Magpie]], and up to two [[Bandit|bandits]]. If she puts the sword away, so do they.||

      ## With one player
      Use the rules under “A hero alone” in [[How to play alone]], and let the player command Thunder. With two or three players leave those rules out. Thunder still goes along, but only fights to protect whoever has fallen.

      ## The characters
      There are four ready ones. Each player chooses one on coming to the table. Remove the tokens of those left over from the map.

      ## The marks of the mist
      Count them in front of everyone, with the same rule for a short rest: ten minutes, one mark. With 0 hit points, use the usual rules. If everybody falls, use [[If you fall]].
    `,
  },
} satisfies Record<string, PageText>;

export type PageId = keyof typeof PAGES;

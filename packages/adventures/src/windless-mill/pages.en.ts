import type { PageText } from '../in-each-language.js';
import { prose } from '../prose.js';

const BEFORE = 'Before you play';
const VILLAGE = 'The village';
const MILL = 'The mill';
const BELOW = 'Under the mill';
const ENDING = 'The ending';

export const PAGES = {
  happening: {
    chapter: BEFORE,
    title: 'What is going on',
    text: prose`
      Two hundred years ago, a thing without a name drank the river Meek down to its bed. Three families of Waterstone shut it behind a door of stone and built a mill on top, so that nobody would ever dig there. They called the thing the **Thirst**.

      The miller’s family kept one rule and forgot the reason: the small wheel in the cellar must never touch the big wheel.

      **Sister Miriam** grew up in the village. When she was twelve, her brother Davy drowned in the Meek, and the family moved away before the body was found. Last month she came back, slept at the mill, and heard Davy’s voice behind the door, asking to be let out. It isn’t Davy. It is the Thirst, which can only ask in the voice of someone who is missed.

      Miriam bound two dust mephits to the axle with a copper ring. They are the ones turning the sails without wind. The big wheel now scrapes the door, and the chain of buckets carries the stone dust up along with the grain. That is why the flour is gray, and why **whoever eats it dreams of the door**: they have eaten a piece of the lock.

      Whoever eats it for three nights starts to walk in their sleep. Some dig at the riverbank with their hands. Others, the **Awakened**, obey Miriam without knowing they are still asleep.

      The miller, **Thomas Rudd**, found it all out and tried to pull the wheels apart. Miriam locked him up down there. She doesn’t want to hurt anyone. She just isn’t going to stop.
    `,
  },
  running: {
    chapter: BEFORE,
    title: 'Running the night',
    text: prose`
      The adventure fits in one session of three to four hours, with three to five 1st-level characters.

      ## Getting ready
      - Under **Characters** there are four ready to play. To hand one out, open the sheet, choose to edit it, and pick the person under “Whose is it”. The token goes along with it.
      - Under **Maps** are the mill and the chambers. The monsters and the treasure are already in place; the players can’t see what the fog covers. Whoever stands beside something can take it, and the coins with it. The group opens the chests it reaches and sees at once what is inside. The one in the bedroom is locked, so you open it for them. What is buried is hidden: reveal it when they find it.
      - The numbered pins on the map open these pages. Only you can see the pins.

      ## Pace
      - The village: 30 minutes. A talk with Leah and a question or two around the place.
      - The mill: 1 hour. The riverbank, the house, and the ground floor.
      - Under the mill: an hour and a half. If time runs short, skip the armor in the gallery.
      - The door: 45 minutes, ending included.

      ## The Awakened are villagers
      None of this is their fault. When a melee blow brings one of them to 0 hit points, they can simply pass out, if the attacker wishes. **Cold water in the face** wakes one at once: it takes an action, and the Awakened makes a DC 10 Constitution saving throw. On a failure, they wake up confused and leave the fight. Drop hints about this early.
    `,
  },
  arrival: {
    chapter: VILLAGE,
    title: 'Arriving',
    text: prose`
      > You reach Waterstone late in the afternoon. There isn’t a breath of wind: the smoke from the chimneys goes straight up, the washing hangs still on the lines. And at the top of the hill, beside the river, the sails of the mill are turning. Slowly, without stopping, without a sound.

      > A young woman in a floury apron stands in the middle of the street, arms crossed, staring at it. She doesn’t turn around as you come closer. “Three nights,” she says. “You can see it too, can’t you?”

      She is **Leah Rudd**, nineteen, the miller’s granddaughter. Her grandfather went up on the first night to brake the sails and never came back. She went up on the second, heard people walking under the floor, and ran back down. She is ashamed of it.

      ## What she asks
      That they find Thomas and stop the mill. She offers the **40 gp** she had put aside for a new roof, and free bread for as long as the mill stands.

      ## What she knows
      - The flour of the last few days came out gray. Half the village ate it anyway, because it was what there was.
      - Whoever ate it dreams of a round door under the water. They all describe the same door.
      - Her grandfather used to repeat a family rule: “the little one never touches the big one”. She always thought it was about chickens.
      - A nun, Sister Miriam, slept at the mill last month. She was polite and asked a lot of questions about the cellar.

      When the group is ready, show the map of the mill.
    `,
  },
  people: {
    chapter: VILLAGE,
    title: 'Who is who',
    text: prose`
      **Leah Rudd**, the miller’s granddaughter. Talks fast, counts on her fingers, never cries in front of others. She wants her grandfather back, and she wants to stop being afraid of that house.

      **Thomas Rudd**, the miller, seventy years old. Stubborn and funny even when locked up. He was the one who pulled Davy’s body out of the river thirty years ago and buried him at the top of the graveyard, in a grave with no name, because the family had already left. He wrote letters that were never answered.

      **Sister Miriam**, forty-two. A quiet voice, and hands hurt from working on the gears. She calls everyone by their name. She believes she is saving a child.

      **Davy**, the brother. He was eight and had a tin whistle that never left his mouth.

      **Flint and Slate**, the mephits. They complain in chorus. They want to go back to a nice dry, dusty road.

      **The Thirst**. It has no face. It speaks in the voice of someone you have lost, always softly and always thirsty.
    `,
  },
  asking: {
    chapter: VILLAGE,
    title: 'Asking around',
    text: prose`
      Each character can look for one person before going up. Choose whatever suits the scene.

      - **The baker, with rings under his eyes.** He tried to bake the gray bread. “It won’t rise. It tastes of coins.” He has dreamed of the door twice. A DC 12 Wisdom (Medicine) check shows that he has neither fever nor poison: he is exhausted, like someone who has worked all night. His nails are full of clay.
      - **A fisherman’s wife.** Her husband walked out in his sleep yesterday, and she woke him with a bucket of water. “He came round at once, swearing.” Give this clue for free: it works on the Awakened.
      - **The gravedigger.** She remembers the grave with no name at the top of the graveyard, and the day Thomas dug it alone. “A child. Drowned. He never said whose.” She hasn’t connected it to Miriam.
      - **The children in the square.** They sing an old ring song: “Three hands shut it, three hands will open, the thirsty one can’t come out”. It is the key to the [[5. The gallery of the three hands|gallery]].

      A test of the flour, with [[detect magic]] or a DC 13 Intelligence (Arcana) check: there is dust of an enchanted stone in it, from a magic that imprisons.
    `,
  },
  river: {
    chapter: MILL,
    title: '1. The riverbank',
    text: prose`
      > Three people in nightshirts are digging at the bank with their hands. Their eyes are open and they don’t blink. The closest is a woman of about sixty with mud up to her elbows. She counts under her breath with every handful: “closer… closer…”

      All three are [[Commoner|sleepwalkers]] from the village. They don’t attack. If someone holds them, they keep moving their arms in the air. Water in the face wakes them, and there is a whole river right there.

      Once awake, they feel cold, embarrassed, and remember one thing: “there was a boy calling”.

      ## In the holes
      A DC 10 Wisdom (Perception) check, or anyone who helps the old woman up: in her hand she is clutching a crushed **[[Crushed Tin Whistle|tin whistle]]**, black with age, with a D scratched on it. It was buried in the bank.

      Take good care of this clue. The whistle is Davy’s, and it is the best chance of ending the night without a fight. Thomas recognizes it. So does Miriam.
    `,
  },
  house: {
    chapter: MILL,
    title: '2. The miller’s house',
    text: prose`
      > The fire is still burning. On the table are two plates: one clean, the other with a gray loaf broken in half. A thin layer of dust covers the whole house, and in it there is a single line of footprints, going out and not coming back.

      There is no danger here. It is a good place to catch your breath and find clues.

      - **On the shelf**: an [[The Miller’s Account Book|account book]] five generations old. On the first page, in old handwriting: “Rudd keeps the wheel. Palmer keeps the key. Layton keeps the name. The little one never touches the big one.”
      - **In the bedroom chest** (locked, DC 12 Dexterity with thieves’ tools): 12 gp, a **[[Potion of Healing]]** (regains 2d4 + 2 hit points), and a bundle of [[Returned Letters|returned letters]], all addressed to “the Layton family, wherever they may be”. They tell of a boy named Davy, found three days later, and of where he is buried.
      - **In the barrels**: good flour, from last month. And a very fat rat, running away.

      **Layton** is Miriam’s family name. Leah knows it, if anyone asks.
    `,
  },
  mill: {
    chapter: MILL,
    title: '3. Inside the mill',
    text: prose`
      > The millstone turns with nobody near it, and the floor trembles under your feet. The flour falls gray, fine as real ash, and gathers in waves on the ground. Two people in nightclothes carry sacks from one side to the other. One of them stops, turns her head, and asks, without moving her eyes: “Did you hear it too?”

      Two [[Cultist|Awakened]], the blacksmith and the baker’s daughter. They use harvest sickles as scimitars. If someone answers that yes, they heard it, they let the group pass. If anyone tries to stop the millstone or open the trapdoor without that, they attack.

      ## The place
      - The spiral stair climbs to the axle of the sails. It is hot, and the air around it smells of a dry road. Anyone who puts an ear to it hears someone grumbling in Terran: “left, Slate, LEFT”.
      - The sacks hanging from a hoist can fall. Whoever cuts the rope hits a 5-foot area: DC 12 Dexterity or 3 (1d6) bludgeoning damage, and the person falls prone.
      - Trying to hold the millstone: DC 20 Strength (Athletics). It stops for a round and starts again with a jolt.
      - The cloud of flour can catch fire. An open flame near the floor, without care: each creature on the ground floor makes a DC 12 Dexterity saving throw and takes 7 (2d6) fire damage, or half as much on a success. Give a warning first.

      The trapdoor is open. The ladder leads to [[4. The cellar]]. Switch to the map of the chambers.
    `,
  },
  cellar: {
    chapter: BELOW,
    title: '4. The cellar',
    text: prose`
      > The cellar is older than the mill. The stones here weren’t cut by the same hands. In the middle, a wooden wheel the size of a cart turns at the height of your chests, and a smaller, newer wheel meets it tooth to tooth. Something is moving among the sacks.

      Three [[Giant Rat|giant rats]], round from all that flour, defend the sacks. They are hidden: reveal the tokens when they attack. They too are walking in their sleep, and they fight until they drop.

      ## The wheels
      The small wheel is held by an **iron pin**. Pulling it out while the wheel turns takes a DC 17 Strength check and, on a failure, deals 3 (1d6) damage. If it works, the sails stop, but the door is still tied to the mephits below: Miriam notices, and the surprise is lost.

      ## Ways out
      - To the east, a wide door leads to the corridor of the [[5. The gallery of the three hands|gallery]].
      - To the south, a narrow door leads to the [[7. The dormitory|dormitory]]. Anyone who listens hears snoring.
    `,
  },
  gallery: {
    chapter: BELOW,
    title: '5. The gallery of the three hands',
    text: prose`
      > Two candles light a stone panel with three round hollows, each in the shape of an open hand. Above them are three worn sentences. In front of the panel stands a suit of armor covered in dry slime, its gauntlets resting on the hilt of its sword.

      The sentences read: **“Who keeps the wheel. Who keeps the key. Who keeps the name.”**

      The [[Animated Armor|armor]] is the last guard of the three families. It only attacks those who cross the room to the south or to the east **without laying a hand on the panel**. Miriam knew the way: she is a Layton.

      ## Passing in peace
      - Three people lay a hand on it at the same time. The ring song of the village children gives this clue.
      - Or a single person of the families. Davy’s whistle in the hollow of the name works too.
      - DC 12 Intelligence (Investigation): the dust is only disturbed around the panel. Nobody walks on the rest of the room.

      Whoever lays a hand on it feels, for a second, very thirsty. And then the relief of someone who has shut a door.

      ## Ways out
      - To the east, the [[6. The cell|cell]], locked.
      - To the south, a natural crack goes down to [[8. The door]]. Whoever arrives that way has advantage on going unnoticed.
    `,
  },
  cell: {
    chapter: BELOW,
    title: '6. The cell',
    text: prose`
      > “If it’s soup, leave it on the floor. If it’s a sermon, take it back.” The voice is hoarse but steady. A thin old man sits on the bed with his back to the door, mending his own boot with a thread from the blanket.

      He is **Thomas Rudd**. The iron door opens with thieves’ tools (DC 13 Dexterity), with a DC 16 Strength check, or with the key that is in the [[7. The dormitory|dormitory]].

      He hasn’t eaten for two days, because he recognized the flour. He is weak and doesn’t fight, but he wants to come along.

      ## What he tells them
      - The big wheel is scraping the door. When the last mark of light goes out, it opens.
      - **“There’s a pin on the small wheel, in the room with the door. Pull it down, not out.”** Whoever knows this jams the gears with an action, no check needed.
      - Miriam treated him well. She talked about her brother all night long. Thomas didn’t have the courage to say that he was the one who buried the boy.

      If he sees the whistle, Thomas goes quiet for a good while. “It was in his mouth. I thought I had buried it with him.”

      Taking Thomas to Miriam, with the whistle, ends the story without a fight: see [[8. The door]].
    `,
  },
  dormitory: {
    chapter: BELOW,
    title: '7. The dormitory',
    text: prose`
      > Three beds, a table, scraps of gray bread. Two men sleep with their eyes open. A third, in a brown habit, sits in front of a candle and copies the same sentence over and over in a schoolboy’s hand: “it won’t be long”.

      The man in the habit is **Brother Caldwell**, an [[Acolyte]] who came with Miriam and tasted the flour “to set an example”. The other two are [[Cultist|Awakened]].

      - Passing in silence: a DC 11 Dexterity (Stealth) check from each. Caldwell doesn’t look back of his own accord.
      - If there is a fight, Caldwell casts bless on the others and steps back. At half his hit points, he apologizes and surrenders.
      - Woken with water, he cries and says that Miriam hasn’t slept for nine days.

      ## Finds
      - In the chest: 18 gp, a flask of oil, **two potions of healing** (2d4 + 2 each), and the [[Key to the Cell|key to the cell]].
      - On the table: a [[Drawing of the Door|drawing of the door]] with 24 marks. Eighteen are painted black.

      The wide door to the east leads to a corridor that ends at [[8. The door]]. The noise of the gears covers any footsteps.
    `,
  },
  door: {
    chapter: BELOW,
    title: '8. The door',
    text: prose`
      > The room is round and the ceiling drips. On the floor, ringed by a channel of water, lies a stone disk as wide as a house, with three hands carved at its center. Marks of green light glow along the edge. A wooden wheel scrapes the stone, and with every turn one of the marks flickers. Two little creatures of dust, bound to the axle by a copper ring, push and curse.

      > On her knees upon the disk, a woman in a gray habit rests her ear against the floor. “I’m coming, Davy,” she says. “I’m coming.”

      [[Sister Miriam]], two [[Cultist|Awakened]], and two bound [[Dust Mephit|mephits]].

      ## The clock
      **6 marks are still lit**. At the end of each round in which the wheel turns, put one out. Say it aloud: “five”. If it reaches zero, see [[If the door opens]].

      ## Stopping the wheel
      - **By the pin**: an action at the small wheel, no check needed, for whoever talked to Thomas. Without that hint, a DC 15 Strength check.
      - **By the mephits**: opening the copper ring takes a DC 12 Dexterity check with thieves’ tools, or 8 damage to an object with AC 15. Once free, Flint and Slate say thanks with a sneeze and fly away. If someone hurts them first, they join the fight on Miriam’s side.
      - **By the wheel**: AC 13, 20 hit points, vulnerable to fire. A bench shoved between the teeth jams it for 1d4 rounds.

      ## Talking to Miriam
      She stops everything to hear about Davy.
      - Showing the whistle: DC 12 Charisma (Persuasion). With Thomas present, or with the letters from the house, **no check is needed**.
      - Without proof: DC 17, and one mark goes out with each attempt.
      - Once convinced, she asks the floor: “What were you afraid of, Davy?” The voice doesn’t know the answer. Miriam gets up by herself.

      ## If there is a fight
      Miriam stays on the disk, casts sanctuary on herself, and uses Breath of the River on whoever gets close to the wheel. The Awakened block the stone bridges. Whoever falls into the channel spends half their speed to climb out. She surrenders at 7 hit points or fewer.
    `,
  },
  open: {
    chapter: ENDING,
    title: 'If the door opens',
    text: prose`
      > The last mark goes out. For a moment nothing happens. Then the water of the channel starts running into the disk, without a sound, and a boy’s voice says, very close to the ear of each of you: “So thirsty.”

      The stone rises a hand’s breadth. One arm of the Thirst comes out through the gap: use a [[Shadow]], which appears at the center of the disk. It doesn’t want to kill, it wants to drink. Describe the dry mouths and the cracking lips.

      Miriam understands right away. If she is on her feet, she joins the group’s side.

      ## Shutting it
      - Three people lay a hand on the three marks, with an action each, in the same round. The door comes down.
      - Or someone pushes it: DC 18 Strength, with advantage if there is help.
      - While the door is open, each living creature in the room takes 2 (1d4) necrotic damage at the end of the round.

      If the group runs away, the Thirst drinks the channel, then the well, then the river. In the morning, Waterstone wakes up to a bed of mud and flapping fish. It is an ending, and a great start for another adventure.
    `,
  },
  rewards: {
    chapter: ENDING,
    title: 'Outcomes and rewards',
    text: prose`
      > The sails make one more turn, half a turn, and stop. The silence that follows has crickets in it, and the river, and far away someone laughing without knowing why. Then, for the first time in four days, the wind blows.

      ## Miriam
      - **Convinced**: she asks to see the grave. Thomas goes with her. The next day there is a name on the stone.
      - **Defeated**: the village wants to drive her out. Leah wants her to mend what she broke. Let the group decide.
      - **Dead**: Thomas buries her beside her brother.

      ## Rewards
      - Leah’s 40 gp, if they take it. She respects those who haggle more than those who refuse.
      - Free bread, which is good forever.
      - **[[Davy’s Whistle]]**, if Miriam gives it to someone. Blowing it wakes everyone asleep within 60 feet. Once per day.
      - Everyone reaches 2nd level, if they are going on.
    `,
  },
  after: {
    chapter: ENDING,
    title: 'If the campaign goes on',
    text: prose`
      A few threads were left loose on purpose.

      - **The Palmer family** kept the key. Nobody in Waterstone has been called Palmer for three generations. Where is the key, and what does it open?
      - **The flour has traveled.** Two gray sacks were sold last week to a merchant heading for the coast.
      - **The Thirst has learned names.** Months later, someone in the group hears a familiar voice coming out of a well.
      - **The road.** A week’s travel away is Threeoaks, where goblins have been robbing the wagons. It is the start of “The Dragon of Mount Ash”, another ready campaign, which also begins at 1st level: a group already at 2nd can skip the first chapter.
    `,
  },
} satisfies Readonly<Record<string, PageText>>;

export type PageId = keyof typeof PAGES;

import type { PageText } from '../in-each-language.js';
import { prose } from '../prose.js';

const BEFORE = 'Before you play';
const INN = '1. The Golden Boar';
const GOBLINS = '2. Goblins in the woods';
const CRYPT = '3. The knight’s crypt';
const GATE = '4. The orc gate';
const DRAGON = '5. The dragon';

export const PAGES = {
  story: {
    chapter: BEFORE,
    title: 'The story in one page',
    text: prose`
      Thirty years ago, a young red dragon came down from **Mount Ash** and burned half of **Threeoaks**. A knight, **Sir Aldric**, went up after it with a sword made to kill dragons. He opened a wound under the beast’s left wing and drove it back into the mountain, but he died of his burns on the way home. The village buried him in the hills, sword and all, and tried to forget.

      The dragon didn’t forget. **Emberwing** slept, grew, and woke up this spring, with a wing that still hurts and a hill of gold that looks too small.

      Now it sends others to do the work. An orc chief, **Ulric Stonefist**, has taken the old dwarven gate on the mountain road and gathers the dragon’s tribute there. A band of goblins, led by a “king”, **Grimshaw**, robs the wagons in the woods and sends its share up.

      Threeoaks has just received its own message: **all its gold by the full moon, or fire**. There are ten days left, and nobody in the village knows how to fight.

      ## The road of the heroes
      - They meet at the inn, clear the cellar, and hear the dragon’s message.
      - They free the prisoners of the goblins and find out who is behind it all.
      - They bring Sir Aldric’s sword out of his tomb.
      - They take the orc gate, the only way up.
      - They face Emberwing on top of its gold.
    `,
  },
  running: {
    chapter: BEFORE,
    title: 'Running the campaign',
    text: prose`
      It is made for **four characters, from 1st to 5th level**, and takes six to nine sessions. Each chapter has one map, except for the road between them.

      ## Getting ready
      - Under **Characters** there are four ready to play. To hand one out, open the sheet, choose to edit it, and pick the person under “Whose is it”.
      - Under **Maps** are the five maps, with the monsters and the treasure in place. The fog covers what hasn’t been explored: reveal each room when the group gets there. Whoever stands beside something can take it, and the coins with it. The group opens the chests it reaches and sees at once what is inside. What is on somebody or put away is hidden: reveal it when they find it.
      - The numbered pins open these pages. Only you can see them.

      ## Going up a level
      Don’t count experience points. Everyone goes up a level:
      - when they reach the goblin cave (2nd);
      - when they come back from it (3rd);
      - when they leave the crypt with the sword (4th);
      - when they take the orc gate (5th).

      ## More or fewer people
      - With three, take one common monster out of each fight, and give Emberwing 100 hit points.
      - With five, add one, and give Emberwing 150 hit points.

      ## Resting
      Each chapter is about one day of adventure: one short rest in the middle and one long rest at the end. The village is always a safe place, and the full moon only arrives when the story needs it to.
    `,
  },
  people: {
    chapter: BEFORE,
    title: 'Who is who',
    text: prose`
      ## In Threeoaks
      - **Bertha Langley**, the innkeeper. Loud voice, big heart, accurate accounts. She knows everyone and hears everything.
      - **Bram Hollis**, the blacksmith. He was a boy when the dragon came, and still has the burn on his arm. He wants to go with the group and is afraid of wanting it.
      - **Sister Helen**, who looks after the chapel. She is seventy and washed Sir Aldric’s body herself. She has kept his secret for thirty years.
      - **Oswin Reed**, the reeve. A good man in a job that has become too big. He is already collecting the gold to pay.
      - **Tobias Crane**, a wine merchant. Talks a lot, pays his debts. The goblins have him.

      ## On the other side
      - **Grimshaw the First**, King of the Woods. A goblin with a crown made of spoons and a bugbear for a bodyguard. Vain, cruel, and scared to death of the dragon.
      - **Fenn**, a goblin the others make fun of. He would rather be somewhere else.
      - **Ulric Stonefist**, chief of the orcs. He serves the dragon because he saw what it did to the last chief.
      - **Emberwing**, the young red dragon. Vain, greedy, and still in pain. It talks before it bites, because it loves to hear itself.
    `,
  },
  tavern: {
    chapter: INN,
    title: '1. A night at the inn',
    text: prose`
      > It is raining on the road, but inside the Golden Boar there is a fire, a smell of stew, and someone playing the fiddle badly. All the tables are taken. The innkeeper, a broad woman with four mugs in each hand, points at the last free one with her chin. “You lot will have to share. Nobody ever died of making friends.”

      The characters are strangers sharing a table, or old companions stopping for the night. Let each player say what theirs looks like, and what they were doing on the road.

      ## Things that can happen
      - A farmer challenges someone to arm wrestle: Strength (Athletics) against his, with a +3 bonus. The loser pays for a round.
      - The fiddler breaks a string and asks if anyone else can play.
      - [[Commoner|Bram]] is drinking alone and stares at any sword he sees. He asks how much it weighs.
      - Bertha charges 5 sp for a bed and gives the first bowl of stew for free.

      When the conversation slows down, a scream comes from the storeroom. A boy runs out, white as flour: “Rats! In the cellar! **Big** ones!”

      Bertha looks at the only armed people in the room. She offers **5 gp each** and a week of beds. Go on to [[2. Rats in the cellar]].
    `,
  },
  rumors: {
    chapter: INN,
    title: 'Talk at the tables',
    text: prose`
      Anyone who asks around, or buys someone a drink, hears one of these.

      - “Tobias Crane should have been here two days ago with the wine. He’s never late. Not when there’s money in it.”
      - “There are goblins in the woods again. They took my goat. They left the bell.”
      - “The mountain is smoking. My grandmother said it only does that when **she** is awake.” The old man won’t say who she is.
      - “Ask Sister Helen about the knight. She won’t tell you. But look at her face.”
      - “Orcs on the high road. My cousin saw them carrying chests **up**. Who carries gold up a mountain?”
      - “The reeve has been going door to door. He asks what we own and writes it down. Nobody knows why.”

      All of it is true. Oswin, the reeve, received a warning a week ago and is keeping it quiet so that nobody panics.
    `,
  },
  cellar: {
    chapter: INN,
    title: '2. Rats in the cellar',
    text: prose`
      > The stairs creak down into the smell of ale and wet fur. Kegs line the wall, and one of them has been chewed open. Something scratches in the dark, stops, and scratches again, closer.

      Four [[Giant Rat|giant rats]]: one here among the kegs, three in the back room, eating flour. Reveal the first room, then the second.

      ## The fight
      It is the first one, so keep it light. The rats go for whoever is alone or carrying food. When only one is left, it flees through the hole.

      - A keg can be rolled down the corridor: Strength DC 12, and each creature in the way makes a DC 12 Dexterity saving throw or falls prone.
      - The rats are afraid of fire. A torch waved with an action gives them disadvantage on their next attack against that person.

      ## The hole in the wall
      > Behind the sacks, the wall has been broken **from the outside**. The tunnel beyond is low and freshly dug, and there are small bare footprints in the mud, many of them.

      - Wisdom (Survival) DC 10: goblins, four or five, who come and go every night. Bertha’s missing ale isn’t the rats’ fault.
      - The tunnel comes out behind the inn and the tracks go into the woods. In the rain they are gone within a few minutes.
      - On the floor there is a **[[Red Scale|red scale]] the size of a hand**, on a cord, warm to the touch. A goblin dropped it.

      When the group comes back up with the news, the door of the inn opens. Go on to [[The dragon’s message]].
    `,
  },
  message: {
    chapter: INN,
    title: 'The dragon’s message',
    text: prose`
      > The door flies open and the rain comes in. A mule stands there, soaked, still harnessed to half a wagon. There is no driver. An arrow has been driven into the seat, and hanging from it is a strip of leather with letters burned into it.

      > “ALL THE GOLD OF THREEOAKS. AT THE OLD GATE, BY THE FULL MOON. OR I WILL COME AND GET IT.” Below, instead of a name, there is the mark of a claw, as long as a forearm.

      It is Tobias Crane’s wagon. Oswin, the reeve, sits down slowly and tells the truth: this is the second message. He has collected 312 gold pieces, some spoons, and a wedding ring. It isn’t enough. It never would be.

      Everyone starts talking at once. **Bram** asks who will go after Tobias. Nobody answers, and people start looking at the table where the characters are.

      ## What they are offered
      - The village has little: **100 gp** for the group if Tobias and the others taken on the road come back alive.
      - Bram will repair weapons and armor for free. Bertha gives everyone a [[Potion of Healing]] that has been under the counter since her father’s time. They are hidden on the counter of the map.
      - Sister Helen holds the red scale for a long time and says nothing. She will talk when they return: see [[Sir Aldric’s story]].

      The mule knows the way back to where the wagon was attacked. Go on to [[Ambush on the road]].
    `,
  },
  ambush: {
    chapter: GOBLINS,
    title: 'Ambush on the road',
    text: prose`
      > The other half of the wagon lies beside the road, picked clean. In the middle of the road, though, three barrels of wine stand in a perfect row, without a scratch, as if someone had left them there as a gift. The mule stops and won’t take another step. One of the barrels sneezes.

      There is a [[Goblin|goblin]] inside each barrel. The trick has worked four times this month. There is no map for this scene: describe it, or draw a road on an empty one.

      - Whoever goes to look without being suspicious is surprised when the lids fly off.
      - Whoever thinks of rolling, tipping, or nailing down a barrel does it with a DC 10 Strength check, and that goblin is out of the fight, complaining loudly.
      - The last one standing gives up. In exchange for its life, it tells them everything: the cave, the stream, the prisoners, and “His Majesty, who has a bodyguard as big as a door”.

      ## The trail
      Without a prisoner, Wisdom (Survival) DC 10 is enough: they dragged a wagonload of barrels. On a failure the group still gets there, but at night and tired, and the goblins at the mouth of the cave can’t be surprised.

      ## In the wagon
      Under the seat, where goblins don’t look: Tobias’s account book, 15 gp, and a bottle of very good wine.

      After an hour of walking along a stream, they see the smoke. **Everyone reaches 2nd level.** Show the map of the cave and go on to [[3. The mouth of the cave]].
    `,
  },
  mouth: {
    chapter: GOBLINS,
    title: '3. The mouth of the cave',
    text: prose`
      > The stream comes out of a hill, through an opening with rocks piled on both sides. Two goblins stand guard, if you can call it that: one is throwing pebbles at the other. From inside comes a smell of smoke, wet straw, and spilled wine, and now and then a bleat.

      Two [[Goblin|goblins]] at the entrance. In the cave to the south, behind a fence, are the animals stolen from the farms: four hens and a very offended [[Goat|goat]].

      ## Ways in
      - **Quietly**: Dexterity (Stealth) DC 11 from each one, thanks to the noise of the water. The guards are bored.
      - **With a trick**: they are waiting for more wine. Anyone who rolls a barrel up the stream and talks loudly gets their attention with Charisma (Deception) DC 12.
      - **By force**: if the fight goes past the second round, one of them runs to warn [[4. The goblin camp]].

      ## The goat
      She bleats at every stranger, and the goblins have learned to listen to her. Something to eat, or a DC 12 Wisdom (Animal Handling) check, keeps her quiet. Otherwise the [[4. The goblin camp|camp]] is awake when the group arrives.

      Let loose, she charges at the first goblin she sees. She has been waiting for this for a week.

      The stream is shallow. Walking in it costs double, and covers footsteps and scent.
    `,
  },
  camp: {
    chapter: GOBLINS,
    title: '4. The goblin camp',
    text: prose`
      > The cave opens up around a big fire. Barrels with the mark of the Golden Boar are piled against the wall, next to crates, sacks, and a wedding dress that somebody has been using as a blanket. The goblins are arguing about whose turn it is to cook.

      Four [[Goblin|goblins]]. Two sit by the fire and two sleep, unless there has been an alarm.

      ## The place
      - A bridge of planks crosses the stream. It can be pulled away with an action.
      - The barrels are full of stolen ale. Goblins who have been drinking all afternoon have disadvantage on Wisdom (Perception) checks.
      - Kicking the fire: each creature within 5 feet makes a DC 12 Dexterity saving throw or takes 3 (1d6) fire damage, and the cave goes dark.

      When two goblins fall, the others run to the [[6. King Grimshaw’s court|throne room]], shouting for their king.

      ## Stolen goods
      The ale and the wine (Bertha gives 20 gp for them), 34 gp in a [[Old Boot|boot]], and a [[Small Silver Mirror|small silver mirror]] worth 25 gp. The [[Wedding Dress|dress]] belongs to the reeve’s daughter, who gets married in a month.

      ## Ways out
      - To the south, a passage goes down to the [[5. The cages|cages]].
      - To the east, the “throne room”.
    `,
  },
  cages: {
    chapter: GOBLINS,
    title: '5. The cages',
    text: prose`
      > Iron bars close off the back of the cave. In one cage, a round man in a ruined velvet coat is explaining the price of wine to nobody. In the other sits a very small goblin with his arms around his knees. The jailer is asleep on a stool, keys on his belt, mouth open.

      One [[Goblin|goblin]] on guard, asleep. Taking the keys: Dexterity (Sleight of Hand) DC 12.

      **Tobias Crane** has bruises and an opinion about everything. He has seen the goblins send a chest “up to the gate” every week, and heard Grimshaw say that “the Big Red counts it herself”. Two farmers taken with him were sent up too, to work for the orcs.

      **Fenn** is in a cage because he let a prisoner drink water. If they are kind to him, he tells them that:
      - The king isn’t the dangerous one. His bodyguard, **Brock**, is. Brock hasn’t been paid since winter.
      - There is a back passage from here to the [[6. King Grimshaw’s court|throne room]]. Whoever comes that way arrives **behind** him.
      - The cape he wears is magic. It was meant for the dragon, and nobody has dared tell her.

      Fenn can go free, go to the village (Bertha puts him to washing mugs, and he is happy), or follow the group. He doesn’t fight, but he is very good at hiding.
    `,
  },
  grolk: {
    chapter: GOBLINS,
    title: '6. King Grimshaw’s court',
    text: prose`
      > A purple rug, a real bed, and a throne made out of half a barrel and a velvet cushion. On it sits a goblin in a fur cape three sizes too big, with a crown of bent spoons. Beside him, something enormous and hairy is cleaning its nails with a knife. “Kneel,” says the goblin. “Or Brock will help you kneel.”

      [[King Grimshaw]], his bodyguard **Brock**, who is a [[Bugbear|bugbear]], and one [[Goblin|goblin]] who holds the cape.

      ## The fight
      - Grimshaw gives orders from behind the throne and lets the others fight.
      - Brock hits hard. But if someone offers him **25 gp**, or simply asks when he was last paid, he sits down to think about it for a round. With a DC 13 Charisma (Persuasion) check, he goes home.
      - When he is alone, the king takes off his crown and offers it in exchange for his life, along with what he knows.

      ## What he knows
      “It’s a dragon, all right? A **dragon**. Red. I send the chest to Ulric, at the old gate, and Ulric sends it up. If I don’t, she eats me. If you go up there, she eats you. That’s politics. She’s got a bad wing and a worse temper, and nothing you’re carrying will even scratch her.”

      ## Treasure
      - In the chest: 85 gp, a [[Potion of Healing]], and a **[[Map of Mount Ash|map of the mountain]]** with the gate and the crater marked in charcoal.
      - The fur cape on his shoulders is a [[Cloak of Protection]]. He should have sent it up, and didn’t.

      Back in the village there is a party, and Tobias tells the story with twice as many goblins. **Everyone reaches 3rd level.** Late at night, Sister Helen comes to their table. Go on to [[Sir Aldric’s story]].
    `,
  },
  legend: {
    chapter: CRYPT,
    title: 'Sir Aldric’s story',
    text: prose`
      > The old nun sits down without asking and puts the red scale on the table. “I was forty when this fell on my chapel,” she says. “I know who it belongs to. And I know what hurt it.”

      ## What she tells them
      - The dragon is called **Emberwing**. Thirty years ago it was already as big as a horse and wagon.
      - Sir Aldric’s sword was forged to kill dragons. It opened a wound under the left wing that **never closed**. She heard the beast scream from here.
      - He died in her arms, and asked to be buried with the sword and that nobody be told, so that fools wouldn’t go up the mountain to die with it in their hands.
      - His six companions were buried with him. The youngest, his squire **Edric**, had run away from the dragon. He hanged himself the following week. She buried him there too, out of pity, and has wondered ever since if she did wrong.

      “I kept it quiet to save lives,” she says. “I think that now I have to talk for the same reason.”

      ## What she gives them
      The key to the crypt, two flasks of [[Holy Water (flask)|holy water]], and what is written over the statues, which she knows by heart: “**First we listen. Then we speak. Only then do we strike.**” It opens [[8. The three statues]]. The flasks are hidden on the group’s table, on the map of the inn.

      The crypt is half a day away, in the green hills. Show the map and go on to [[7. The hall of the dead]].
    `,
  },
  dead: {
    chapter: CRYPT,
    title: '7. The hall of the dead',
    text: prose`
      > The key turns as if it had been oiled yesterday. Beyond the stairs, torches light up on their own, one by one, with a blue flame that gives no heat. The hall has five stone coffins. The lids of three of them are on the floor. Someone in rusty armor turns around, very slowly, to see who has come in.

      Three [[Skeleton|skeletons]] and two [[Zombie|zombies]] in the colors of Sir Aldric. They are his companions, and they don’t rest because the one who should be guarding them is no longer what he was.

      ## The fight
      - The skeletons shoot first and use the pillars as cover. The zombies walk straight ahead.
      - Say Sir Aldric’s name out loud, or show the chapel’s holy symbol, and one skeleton hesitates and loses its turn. It works once.

      ## Ways out
      - North, a wooden door: [[8. The three statues]].
      - South, a swollen door that smells of earth: [[9. The bone room]].
      - East, two leaves of gray stone with no handle and no lock. They only open from the room of the statues. Forcing them takes a DC 22 Strength check, and wakes everything here.

      In the closed coffins lie two companions who do rest in peace, with 40 gp in old coins. Whoever takes them gets a cold look from Sister Helen, who will know.
    `,
  },
  kings: {
    chapter: CRYPT,
    title: '8. The three statues',
    text: prose`
      > Three stone knights stand side by side. The first has a hand behind its ear. The second has its mouth open. The third raises a sword. In front of each one there is a round plate in the floor, worn by use. Above them, in letters full of moss: “First we listen. Then we speak. Only then do we strike.”

      The plates must be stepped on in order: **the ear, the mouth, the sword**. The stone door to the [[10. Sir Aldric’s tomb|tomb]] opens with a rumble.

      ## If they get it wrong
      Darts fly out of the side walls. Each creature in the room makes a DC 13 Dexterity saving throw and takes 7 (2d6) piercing damage on a failure, or half as much on a success. Then the plates come up again, and they can go on trying.

      ## Hints
      - The moss can be cleaned off with one hand. If someone can’t read it, Sister Helen has told them the words.
      - Intelligence (Investigation) DC 12 finds the holes in the walls before anyone steps on anything.
      - The first statue is really listening: any question whispered in its ear gets a faint “yes” or “no”, once per person. It knows only what happened in the crypt.
    `,
  },
  charnel: {
    chapter: CRYPT,
    title: '9. The bone room',
    text: prose`
      > Bones up to your knees, bones up to the ceiling, all of them cleaned very recently. In a corner the floor has caved in, and from the hole comes a sound of chewing. It stops.

      Two [[Ghoul|ghouls]] dug their way in from the hills. They aren’t part of the story of this place: they are just hungry.

      ## The fight
      - Their claws paralyze. Remind the players that elves are immune, and that whoever is paralyzed can try again at the end of each turn.
      - The bones make the floor difficult terrain, except for the ghouls.
      - Thrown meat, even dried rations, distracts one of them for a round.

      ## What there is here
      - A [[Potion of Healing]] and 60 gp on the body of a tomb robber who wasn’t lucky.
      - In the robber’s hand, a [[The Tomb Robber’s Page|page]]: “the squire walks at night. He isn’t looking for gold. **He is looking for someone to forgive him.**” It helps a lot in [[10. Sir Aldric’s tomb]].

      This room isn’t on the way. A group that is badly hurt can leave the door shut.
    `,
  },
  tomb: {
    chapter: CRYPT,
    title: '10. Sir Aldric’s tomb',
    text: prose`
      > White light falls from nowhere onto a tomb of pale stone. The knight carved on the lid holds a real sword, without a spot of rust. In front of it someone is kneeling, with a rope around his neck. He stands up, and his eyes are two small cold lights. “He told me to stay,” the voice says. “I ran away once. I won’t run again. Nobody touches the sword.”

      [[Wight|Edric]], the squire. The guilt wouldn’t let him rest, and something evil took advantage of it.

      ## The fight
      Edric fights alone and well, and doesn’t leave the room. He draws his bow if they keep their distance. The four pillars give cover.

      ## Without a fight
      He listens to anyone who talks about Aldric, not about gold.
      - Telling him that the dragon has returned and that the sword is needed: Charisma (Persuasion) DC 15.
      - If someone **forgives** him, in any words, or says that Sister Helen buried him here on purpose, the DC drops to 10.
      - When it works, he unties the rope, puts it on the floor, and turns to dust with a sigh. It counts as a victory.

      ## The sword
      > When a hand closes on the hilt, a man’s voice, tired and kind, says only: “Under the left wing.”

      It is [[Sir Aldric’s Sword]], a [[Dragon Slayer]] longsword, and it is on the tomb for whoever takes it. Against Emberwing it is worth even more: see [[The fight with Emberwing]]. Inside the tomb there is also the [[Shield of the Three Oaks]], a **+1 shield**.

      **Everyone reaches 4th level.** Go on to [[The road up the mountain]].
    `,
  },
  climb: {
    chapter: GATE,
    title: 'The road up the mountain',
    text: prose`
      > Above the last pines there is only stone. The road was made by dwarves, wide enough for two carts, and has been falling into the abyss for two hundred years. The wind smells of sulfur. At night, the clouds over the peak are red from below.

      The climb takes two days. There is no map; use one or two of these scenes.

      - **The broken stretch.** Twenty feet of road have fallen. Strength (Athletics) DC 12 with a rope, or a good idea. Whoever fails slides and takes 7 (2d6) bludgeoning damage before the rope holds.
      - **The orcs’ wagon.** Two [[Orc|orcs]] and a cart with a chest of 120 gp, stuck in the mud. Whoever takes their cloaks and the cart gets advantage to deceive the guards of the gate.
      - **The shadow.** Something passes in front of the moon. Everyone lies down among the rocks and hears wings: one strong beat, one weak, one strong, one weak. Emberwing is flying, and flies badly.
      - **The survivor.** An old miner, Dunn, lives in a hole and eats lichen. He knows the gate: three guards, a wall, “and the big one, in the pen. They don’t feed him. He hates them.” See [[12. The ogre’s pen]].

      Show the map of the gate and go on to [[11. The gate]].
    `,
  },
  gate: {
    chapter: GATE,
    title: '11. The gate',
    text: prose`
      > The pass ends in a wall between two towers. The dwarves carved a phrase above the arch, and someone has painted a red eye over it. One leaf of the gate hangs from a single hinge. Behind it there are fires, laughter, and the sound of an axe being sharpened.

      Three [[Orc|orcs]] on guard: one in the north tower and two behind the gate. Two more eat by the fire and arrive in the second round of a noisy fight.

      ## Ways in
      - **Through the gate**, fighting. The one in the tower throws javelins and has three-quarters cover.
      - **Disguised**, with the tribute. Charisma (Deception) DC 14, with advantage for those who bring the orcs’ cart. They are sent to the hall at the back.
      - **Over the wall**, in the dark: Strength (Athletics) DC 13 and Dexterity (Stealth) DC 12. It leads to the tents, or to the pen of the ogre.
      - **Through the ogre**: let him out and wait.

      ## If the alarm is given
      Everyone in the yard comes. Ulric doesn’t: he closes the door of the hall and waits. Give the group time for a short rest in one of the towers, if they win.

      In the tents: 48 gp, dice made of bone, and a [[Potion of Climbing]].
    `,
  },
  ogre: {
    chapter: GATE,
    title: '12. The ogre’s pen',
    text: prose`
      > Behind a fence that wouldn’t hold a cow, an ogre sits in the straw with a chain around his ankle. He is thin, for an ogre. He is drawing in the dirt with a bone. It seems to be a chicken.

      His name is **Mason**. He is an [[Ogre|ogre]], and the orcs keep him hungry so that he fights better.

      ## Making a friend
      - Food for four people makes him listen. No check needed.
      - Charisma (Persuasion) or Wisdom (Animal Handling) DC 12, and he does one thing for whoever fed him. “Hit the orcs” is the thing he likes best.
      - The chain breaks with a DC 16 Strength check or 10 damage (AC 15).

      Set free, Mason fights on the group’s side in the yard, and then goes home, down the mountain, taking the straw. He doesn’t go into the hall: the ceiling is low.

      ## If they fight him
      The orcs let him out when the fight in the yard is going badly. He attacks whoever is closest, whatever side they are on. Being hungry, he can be stopped with a ham in the middle of the battle, and it is a scene to remember.
    `,
  },
  chief: {
    chapter: GATE,
    title: '13. Ulric’s hall',
    text: prose`
      > Stone dwarves hold up the ceiling, each with its face hacked off. At the end of a red carpet, on a chair too big for anyone, an orc with a gray stone hand is counting coins. He finishes the pile before looking up. “She said someone would come,” he says. “She said to keep the bones.”

      [[Ulric Stonefist]] and two [[Orc|orcs]]. It is the hardest fight so far: make sure the group is rested.

      ## The fight
      - Ulric gets up, shouts **Forward!**, and goes for whoever is carrying Aldric’s sword. He knows what it is.
      - The table can be turned over for cover. The banners burn.
      - When his two warriors have fallen and he has 20 hit points or fewer, he stops and listens. He serves the dragon out of fear, and can be offered something better: his life, and the road down.

      ## The prisoners
      Behind the bars to the south are four farmers and a young dwarf, **Rowena**, who came looking for the hall of her ancestors. She knows the way up: the door behind the throne leads to the **kobold tunnels**, and those to the lair.

      ## The tribute
      In the room to the north, ready to go up: 640 gp, [[Silver of the Tribute|silver]] worth 200 gp, two [[Potion of Healing|potions of healing]], and a [[Potion of Resistance|potion of fire resistance]]. It belongs to a dozen villages. What the group does with it says a lot about them.

      **Everyone reaches 5th level.** They can sleep here with the door barred. Go on to [[14. The kobold tunnels]].
    `,
  },
  kobolds: {
    chapter: DRAGON,
    title: '14. The kobold tunnels',
    text: prose`
      > The stairs end and the rock begins. It is hot. The walls are covered with small drawings in charcoal: always the same red dragon, always huge, always with little figures around it, arms raised. In some of the newer ones, the little figures are being eaten.

      Six [[Kobold|kobolds]]: four in the cave to the north, around a fire, and two in the larder to the south. They adore Emberwing, and lately they have been disappearing.

      ## Traps
      - In the main tunnel, a rope at ankle height: Wisdom (Perception) DC 13 to see it. It brings down stones: DC 13 Dexterity saving throw or 10 (3d6) bludgeoning damage.
      - The kobolds laugh when it works, and that gives them away.

      ## Talking
      Their leader, **Corwin**, is six years old and very serious. Charisma (Persuasion or Intimidation) DC 13, or Draconic spoken politely, and he shows them the **crawlway** in the north: it comes out behind the rocks of the lair, close to the bridge of planks. Whoever arrives that way isn’t seen.

      ## In the larder
      Smoked meat, barrels of water, and the armor of a knight nobody remembers. Whoever soaks themself with a barrel of water has advantage on the **first** saving throw against the dragon’s breath.
    `,
  },
  lair: {
    chapter: DRAGON,
    title: '15. The lair',
    text: prose`
      > The heat hits you like a door. The cave is as big as the whole village, split in two by a river of fire. On the other side there is a hill of gold: coins, crowns, plates, the bell of some church. The hill breathes. An eye opens in the middle of it, yellow, bigger than your head.

      > “Thirty years,” says the dragon, unhurried. “I smell that sword in my dreams. Come closer, little ones. Tell me which one of you is going to die first, and I’ll save that one for last.”

      ## The place
      - **The river of fire**: whoever falls in or starts their turn in it takes 22 (4d10) fire damage. Getting out costs half the movement.
      - **The stone bridge** is 10 feet wide and safe. **The bridge of planks**, to the north, holds one person at a time and burns if the dragon breathes on it.
      - **The large rocks** give three-quarters cover, which counts for saving throws against the breath as well.
      - **The gold** is difficult terrain, for everyone except its owner.

      ## Talking to Emberwing
      It loves flattery and hates being laughed at. As long as it is being entertained, it doesn’t attack: use this so that the group can take their positions. Charisma (Deception or Performance) DC 14 for each minute gained. It accepts no deal that leaves it with less gold.

      When someone attacks, touches a coin, or draws Aldric’s sword, go on to [[The fight with Emberwing]].
    `,
  },
  fight: {
    chapter: DRAGON,
    title: 'The fight with Emberwing',
    text: prose`
      Open the sheet of [[Emberwing]] and keep this page beside it.

      ## The first rounds
      - It opens with the **fire breath**, trying to catch at least two people.
      - Then it bites whoever is hurting it most. If the breath comes back, it uses it.
      - From time to time it flies over the river to split the group. It flies low and lands crooked: **describe the bad wing**.

      ## The old wound
      A critical hit, or any hit with Aldric’s sword, opens the wound again. From then on, **it can’t fly**, and roars so loudly that gold rolls down the hill.

      ## When it gets to half its hit points
      > The dragon steps back, and for the first time looks at the way out. Then it looks at the gold. It stays.

      It is too greedy to run away. The ceiling begins to shake: at the start of each round, choose a spot 10 feet across, and tell everyone. At the end of the round, stones fall there: DC 13 Dexterity saving throw or 7 (2d6) bludgeoning damage.

      ## If things go badly
      - Emberwing doesn’t finish off the fallen: it wants an audience.
      - Corwin and the kobolds may choose this moment to change sides and pull someone behind a rock.
      - If everyone falls, they wake up in the larder, without weapons, reserved for dinner. It isn’t the end.

      When it falls, go on to [[Coming home]].
    `,
  },
  home: {
    chapter: DRAGON,
    title: 'Coming home',
    text: prose`
      > The dragon falls onto its gold, and coins roll for a long time after everything else has gone quiet. The red light on the walls grows weaker. Far above, through a crack that nobody had noticed, there is a piece of blue sky.

      ## The treasure
      - 3,000 gp in coins, and [[Jewels of the Hoard|jewels]] worth another 1,000.
      - A [[Ring of Protection]], a [[Bag of Holding]], and a [[Wand of Magic Missiles]], somewhere among the coins. They lie in the gold on the map, hidden: reveal them to whoever searches it.
      - The [[Bell of the Threeoaks Chapel|bell of the Threeoaks chapel]], stolen thirty years ago. It is heavy. It is worth carrying.

      ## In the village
      > You see the smoke from the chimneys, and then the people, all of them, standing in the road. Nobody says anything. Then Bertha Langley climbs on a barrel, lifts eight mugs at once, and shouts so loudly that they must have heard it on the mountain: “**It’s on the house!**”

      - **Bram** hangs up a new sign: the boar is now riding a dragon.
      - **Sister Helen** rings the bell herself. She asks what Edric said, and listens until the end.
      - **Aldric’s sword** can go back to the tomb or stay with whoever carried it. She only asks that this time everybody knows.
      - The three oaks get a stone with names on it. The players choose what it says.

      Give each player a moment to say what their character does that night, and the next morning.
    `,
  },
  after: {
    chapter: DRAGON,
    title: 'If the campaign goes on',
    text: prose`
      The characters are heroes of 5th level, and the region has noticed.

      - **The hall of the dwarves.** Rowena wants to reopen it. The door at the bottom has been locked from this side, and something is knocking.
      - **The egg.** Under the gold there was an empty place, round and warm. Corwin and the kobolds left in the night, carrying something very carefully.
      - **The gold of a dozen villages.** Now everyone knows who has it. A baron with old papers says that it is his.
      - **The dragon’s teacher.** Someone showed Emberwing how to write, and how to ask for tribute instead of just burning. The handwriting on the leather is elegant.
      - **A night of rest.** A week away, in Waterstone, a mill has been turning without wind. It is “The Windless Mill”, another ready campaign. It was made for 1st level, so double the number of enemies.
    `,
  },
} satisfies Readonly<Record<string, PageText>>;

export type PageId = keyof typeof PAGES;

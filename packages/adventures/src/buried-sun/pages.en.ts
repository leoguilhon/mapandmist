import type { PageText } from '../in-each-language.js';
import { prose } from '../prose.js';

const BEFORE = 'Before you play';
const INN = '1. The Last Shade';
const CANYON = '2. The canyon of ropes';
const CITY = '3. The city under the sand';
const TOWER = '4. The tower of hours';
const STAIR = '5. The Stair of Noon';
const KING = '6. The king who drinks';

export const PAGES = {
  story: {
    chapter: BEFORE,
    title: 'The story on one page',
    text: prose`
      Nine hundred years ago the Hollow Sands were green, and **Tessaru** was their city. Its last king, **Osmund**, was loved until he got old. Then he swore that he, alone of all things under the sky, would not set. He had himself buried alive on an island in the lake that fed the city, with a promise: the water would keep him, and he would come back.

      It worked, which was the problem. His astronomer, **Evelyn**, saw the lake go down a little every night. She couldn’t kill him. So she hung a great golden disc over his bed and brought the sun down to it with mirrors. The **Sun Disc** isn’t an honor. It is a **lid**. Under its light, the king sleeps.

      Four months ago, tomb robbers paid by a water merchant from **Sevenwells** found the pyramid. The disc was too heavy, so they pried off its golden rim, in **three arcs**, and ran. The disc went dark. The king opened his eyes, and he was thirsty.

      Now he drinks the oasis through his old channels, **one well a week**. When the seventh well runs dry he will be flesh again, and he will walk out to find another country to drink.

      ## The path of the heroes
      - They meet at an inn on the night its well goes quiet, and climb down to see why.
      - They get the three arcs back: from a merchant, from a bandit captain, and from a dead man.
      - In an old observatory they learn how to lead the light, and make the rim whole.
      - They open the pyramid and bring the sun down, one mirror at a time.
      - They face Osmund on his island, and make him set.
    `,
  },
  running: {
    chapter: BEFORE,
    title: 'Running the campaign',
    text: prose`
      This is a classic adventure with sand in its shoes: an inn, bandits, ruins, a sphinx, a pyramid, a dead king. What is set apart like a quote is for reading aloud, or in your own words.

      Each chapter is played in a different way. The inn is a **defence**, the canyon is a **bargain** or a theft, the city is **exploration**, the tower is a **puzzle**, the pyramid is **traps**, and the lake is the fight that puts all of it together. If your table loves one of those, stay longer there.

      ## Getting ready
      - Under **Characters** there are four ready to play, all of them made for this story. Each person picks one when they join, or brings their own.
      - Under **Maps** are the six maps, with the monsters and the treasure in place. The fog covers what hasn’t been explored: reveal each part when the group gets there. What is buried, put away, or lying in wait is hidden: reveal it at its moment.
      - The numbered pins open these pages. Only you can see them.

      ## Levels
      Don’t count experience points. Everyone gains a level:
      - when they leave the inn (2nd);
      - when they leave the canyon with the arc (3rd);
      - when they leave the buried city (4th);
      - when the rim is whole again (5th).

      ## Fewer or more people
      - With three, take one ordinary monster out of each fight, and give the Cupbearer 55 hit points and Osmund 100.
      - With five, add one, and give the Cupbearer 95 hit points and Osmund 150.

      ## Rest
      One long rest between chapters, and a short one in the middle of each. The desert is crossed in the early morning and at the end of the afternoon. At noon, whoever is wise is under something.

      ## If somebody dies
      The water merchant pays for a new hero out of shame, the bandits lend one out of pride, and there is always one more traveler at the inn.
    `,
  },
  people: {
    chapter: BEFORE,
    title: 'Who is who',
    text: prose`
      ## In Sevenwells
      - **Jasper Holbrook**, innkeeper of the Last Shade. Fills every cup exactly halfway and calls it a philosophy. Generous with everything else.
      - **Talia Rowe**, warden of the wells, like her mother and her grandmother. She knows the depth of each one by heart. She sleeps badly, and lately not at all.
      - **Conrad Tate**, water merchant. Rich, polite, and sick with guilt. He paid for the disc, wanted a wall ornament, and got this.
      - **Joseph Sinclair**, the last of the tomb robbers. He drank one mouthful from the king’s lake. Since then he drinks all day, and it isn’t him who swallows.
      - **Duchess**, a camel. Rents by the day. She has opinions, and they are correct.

      ## In the desert
      - **Captain Rhea Calder**, who robs caravans of their water and nothing else. Her people are what was left of three villages whose wells died first.
      - **Noah**, a bandit who can sleep anywhere and does.
      - **Old Farrow**, a shopkeeper in Tessaru. Died nine hundred years ago and hasn’t closed.
      - **Minerva**, a sphinx. She guards the observatory, and she has read everything in it. Twice.

      ## Under it
      - **The Cupbearer**, who served the king in life and never got permission to stop.
      - **King Osmund**, who doesn’t think he is doing anything wrong. All of it was his: the lake, the wells, the people. He is only having what is his.
    `,
  },
  wells: {
    chapter: BEFORE,
    title: 'The seven wells',
    text: prose`
      The wells of Sevenwells have names, and people talk about them as if they were aunts. One dries every week. It is the clock of the campaign: whenever the group comes back, or meets somebody from the town, say which one is gone.

      - **The Miser** was the first. It never gave much. Nobody was surprised.
      - **The Twins** were the second and the third. They did everything together, with a week between.
      - **The Talker**, in the yard of the inn, is the fourth. It always gurgled. It goes quiet on the first night of the story.
      - **The Bride**, where people marry, dries while the group is in the canyon.
      - **The Blind One**, which has a roof, dries while they are in the buried city.
      - **The Grandmother**, the oldest and deepest, is the last. She holds until the end, if they don’t stop to admire the view.

      ## What changes in town
      With four dry, there are queues. With five, a guard at each well. With six, families load camels at night and don’t say goodbye.

      ## Couldn’t we just make water?
      Yes, and it is a kind thing to do. [[Create or Destroy Water]] fills the cups of a few families for a day. The town will remember it. The king drinks more than that before breakfast.

      ## Water on the road
      Don’t count every sip. Whoever crosses a day of desert without water makes a DC 10 Constitution saving throw at nightfall, or gains one level of exhaustion. Losing a waterskin should be frightening once, not every day.
    `,
  },
  disc: {
    chapter: BEFORE,
    title: 'The disc, the light, and the king',
    text: prose`
      Keep this page close. Everything the group learns ends up here.

      ## The three arcs
      - **Dawn** is under the bed of Conrad Tate, at the inn: [[5. What Conrad bought]].
      - **Noon** is in the chest of Captain Rhea, in the canyon: [[10. The captain’s roof]].
      - **Dusk** is on the body of Vance, who led the robbers, in the buried city: [[15. The dry baths]].

      Each is an [[Arc of the Sun Disc]]. In [[20. The eye of the tower]] the light of the first hour joins them into the [[Rim of the Sun Disc]].

      ## The road of the light
      The heart of the disc is still over the king’s bed. To light it, the sun has to get there. It goes in through the door of the pyramid, crosses the upper halls in a straight line, from mirror to mirror, goes down the stairs, and reaches the lake.

      - Three mirrors in the upper halls have to be set right: [[21. The door without a shadow]], [[23. Those who served]], and [[26. The Cupbearer’s table]].
      - Outside, somebody has to keep the sun on the door after noon. That is what [[The caravan of mirrors]] is for.
      - Down there, the last two mirrors are turned in the middle of a fight.

      ## If an arc is missing
      Nothing stops. If they left one behind, its owner turns up at the tower: Conrad out of shame, Rhea out of curiosity, or a very proud camel with something golden in her saddlebag.
    `,
  },
  inn: {
    chapter: INN,
    title: '1. One token, one cup',
    text: prose`
      > After four days of sand, a square house with four square towers, and palm trees that have seen better weeks. Inside, lamps, carpets, the smell of bread and mint. A round man with a tiny measuring cup on a chain looks at your boots, your faces, and your empty waterskins, in that order. “Welcome to the Last Shade. Food is cheap, beds are cheap, gossip is free. Water is one token a cup. I didn’t choose the week.”

      The characters came with the same caravan, or arrive from different roads at the same moment. The only free table is a low one, with four cushions. Let each person say what their character looks like, and what they are doing on this side of the world.

      ## What may happen
      - **Jasper** gives one [[Clay Water Token]] to each guest, stamped with a cup. Reveal them when he puts them on the table. After that they cost 5 cp, and tomorrow they will cost more. He hates every coin of it.
      - A salt trader plays dice for tokens instead of money. DC 11 Wisdom (Insight) is enough to see that he is losing on purpose, to a boy who looks thirsty.
      - [[Camel|Duchess]] is in the stable. She spits at one character, chosen by you, and from then on obeys only that one.
      - A woman with a coil of rope on her shoulder crosses the yard every hour, drops a stone in the well, counts under her breath, and leaves with a worse face than before. That is **Talia**.

      Let them settle in. Then somebody notices the man sitting by the well. Go to [[2. The man who drinks]].
    `,
  },
  rumors: {
    chapter: INN,
    title: 'What they say in the shade',
    text: prose`
      Whoever asks around, or shares a cup, hears one of these.

      - “Three wells in three weeks. And it isn’t the heat. In a drought the water gets low, gets dirty, gets old. This one was fine at dinner and gone at breakfast.”
      - “There are bandits in the red canyon who take only water. They left me my silver, my silks, and my dignity. I have never been so insulted.”
      - “My cousin saw a city out there after the last storm. Just the roofs. She went back with a shovel, and it had been covered again.”
      - “Conrad Tate has been giving away water to children. **Conrad.** Either he is dying or he has done something.”
      - “The old tower on the peak? There is somebody up there who pays for stories. No, not in gold. In letting you leave.”
      - “That thin man by the well arrived two months ago. He drank my whole week in one evening, and paid for it. I asked if he wanted food. He cried.”

      All of it is true, as usual. Nobody has put the pieces together, because each one thinks that theirs is only gossip.
    `,
  },
  thirsty: {
    chapter: INN,
    title: '2. The man who drinks',
    text: prose`
      > He is sitting on the ground with his back against the well, thin as a rake, with a row of empty cups lined up in front of him. He drinks one more, closes his eyes, and waits. Nothing happens. He puts the cup in line with the others. “It doesn’t stay,” he says, to nobody. “It goes in, and it doesn’t stay.”

      **Joseph Sinclair** spent all he had on water. He isn’t dangerous. He is terrified.

      ## If they help him
      - Wisdom (Medicine) DC 12: no fever, no wound. His lips are cracked like a lake bed. If somebody puts an ear to his chest, they hear water running, far away.
      - [[Detect Magic]] shows a thread of necromancy, thin as a hair, going from his throat down into the well.
      - A kind word, or a cup of their own, and he talks. There were five of them. They took something from under the sand. One of them, **Vance**, said it was like stealing a door. He, Joseph, was thirsty, and there was a lake down there.
      - He won’t say who paid. He looks at the lamp in the east room when he doesn’t say it.

      ## What breaks the evening
      > The well has been gurgling all night, like somebody who tells a story with their mouth full. You had stopped hearing it. Now it stops, and everybody in the yard turns around at the same time.

      Talia drops a stone. She counts to four. There is no splash. “The Talker,” she says. “That is number four.”

      Out in the dark, something laughs. Joseph gets up like a man who has been called by name. Go to [[3. The night of the jackals]].
    `,
  },
  jackals: {
    chapter: INN,
    title: '3. The night of the jackals',
    text: prose`
      > Eyes, beyond the fire of the caravan. Four, eight, twelve. The animals of the desert have found out that there is no more water anywhere else, and that here there are jars. The gate is open. The man who should have closed it is standing on a table.

      Four [[Jackal|jackals]] and two [[Hyena|hyenas]] come to the gate, hidden on the map until you reveal them. On the third round, when things calm down, a [[Dust Mephit]] crawls out of the dry well, coughing.

      ## The gate
      - It is stiff. Closing it takes a DC 12 Strength (Athletics) check as an action. Two people together have advantage.
      - Until it is closed, two animals get in per round. They aren’t after people: they want the jars in the yard and whoever stands in the way.
      - Every jar that breaks is a day of water for a family. There are three. Say it out loud when the first one goes.

      ## Other ways
      - Fire at the gate keeps them out for a round. The awnings burn very well, and Jasper will mention it.
      - A bowl of water put down **outside** the wall draws all the animals that aren’t hurt. It costs four tokens, and it is what Talia would have done.
      - Duchess, if somebody lets her out, kicks one enemy per round: +5 to hit, 5 (1d6 + 2) damage.

      ## The one from the well
      The mephit goes for Joseph, whispers “the king is thirsty,” and tries to drag him in. If it dies near him, it bursts: remember its death cloud.

      If the group falls, the town wakes up and drives the animals out with pans. All the jars are lost, and Talia climbs down alone. Somebody will have to go after her.
    `,
  },
  well: {
    chapter: INN,
    title: '4. The bottom of the well',
    text: prose`
      > The rope creaks for forty feet. At the bottom you expected mud, and there is a round room of cut stone, older than the town, with a thread of clean water still crossing the floor. Talia lowers the lamp and frowns. “Water runs down,” she says. “Down is **that** way.” The water is running the other way.

      Talia lowers whoever goes, and gives them two [[Potion of Healing|potions]] that she keeps on her table. Show the group on the right side of the map: it is what lies under the yard.

      ## What there is to see
      - A coil of rope, a broken crate, and the bones of the first digger, with a pouch and 12 gp.
      - Intelligence (History) DC 12: this is not a well. It is a cistern of a much larger city, and the other six must be the same.
      - Whoever puts a hand in the water feels it **pull**, softly, like a sleeper pulling a blanket.

      ## The sealed room
      At the end of the tunnel are four pillars, jars, and a grating between two golden suns. Two [[Zombie|zombies]], dry as leather, stand there with their backs turned. They are diggers from Talia’s grandmother’s time, and they are pushing the water along with their hands.

      - They don’t react until somebody touches the water or comes within 10 feet.
      - They are **the Thirsty**: they go first for whoever carries the fullest waterskin. One poured on the floor makes them kneel and lose a turn.

      ## The seal
      Under each sun the same mark is cut: a crowned head, drinking. Talia knows it from an old paper, the [[Plan of the Old Channels]]. It is the seal of Tessaru, a city that doesn’t exist. All seven lines on that paper go to it.

      Up above, a man in a silk robe is waiting by the well, very pale. Go to [[5. What Conrad bought]].
    `,
  },
  confession: {
    chapter: INN,
    title: '5. What Conrad bought',
    text: prose`
      > The water merchant closes the door of his room, turns the key, and then can’t think of what to do with his hands. “I have a house with eleven walls,” he says at last. “I wanted something for the twelfth.” He kneels and pulls a bundle from under the bed. It is gold, it is curved, and when the lamplight touches it, it hums.

      If the group doesn’t go to him, he comes to them. If they suspect him, the [[Contract without Questions]] on his table says it all.

      ## What he tells
      - He paid Vance’s band for a **golden disc** from a tomb. They brought him one piece and wanted three times the price for the others. He refused. He felt very clever.
      - The first well dried a week later. He did the sums that same night. He is good at sums.
      - The band split up. One arc paid the toll of **Captain Rhea**, in the red canyon. **Vance** kept the last one, and went back to the buried city to hide. Nobody has seen him since.

      ## What he gives
      The **Arc of Dawn**, an [[Arc of the Sun Disc]], and **150 gp** for the road. He will pay for camels, food, and a stone with his name on it, facing down. Whether the town hears about it tonight is up to the group. If they keep his secret, he tells it himself in chapter 4, in front of everyone, and that is better.

      ## What to do now
      Talia puts the plan on the table: the channels run west, past the canyon. If somebody opened something, somebody can close it. But first they need the pieces.

      **Everyone reaches 2nd level.** Duchess is already saddled. Nobody knows who did it. Go to [[Three days of sand]].
    `,
  },
  sands: {
    chapter: CANYON,
    title: 'Three days of sand',
    text: prose`
      > In the morning the desert is pink and looks like a promise. By ten it is white and has forgotten you. You walk with your shadow in front, then under you, then behind, and by the third day you catch yourself apologizing when you step on it.

      This road has no map. Give it half an hour, and let each person say how their character bears the heat. Then choose one or two of these.

      ## On the way
      - **The dry village.** Eleven houses, doors closed with care, and a well with a cloth over it, as if it had died. On a wall, in chalk: “Gone to Rhea.” They understand something about bandits here.
      - **The honest trader.** A man sells water at 5 gp the skin. DC 12 Wisdom (Insight): he fills them from Conrad’s stolen barrels. He folds if somebody says so, and throws in directions.
      - **The cold night.** Something walks around the camp and never comes into the light. In the morning, a circle of bare footprints, very dry, all pointing west. One set steps out of the circle and goes to where Joseph would have slept, if they brought him.
      - **Duchess stops.** She doesn’t take one more step. If they insist, the crust breaks: DC 12 Dexterity saving throw or 7 (2d6) damage and an hour of digging. If they trust her, they find the ring of an old cistern under the sand, with two skins of water in it.

      ## If they lose the way
      A failed DC 11 Wisdom (Survival) check costs a day, not the adventure. Mark one more level of worry on Talia’s face, and go on.

      On the third evening the ground ends. Go to [[6. The mouth of the canyon]].
    `,
  },
  mouth: {
    chapter: CANYON,
    title: '6. The mouth of the canyon',
    text: prose`
      > The desert has been cut with a knife. On the other side of a red gorge, tents and awnings; between here and there, two pillars of stone, standing alone in the air, and everything tied together with rope. A brass gong hangs at the edge. A man sits beside it on a stool, eating dates and counting the stones.

      A [[Bandit|bandit]] keeps watch at the north bridge, bored. A [[Scout|scout]] is hidden among the rocks, not bored at all: passive Perception 16 or more notices her.

      ## Ways to cross
      - **Announcing themselves.** Somebody hits the gong once, puts their water on the ground in plain sight, and waits. That is how neighbors do it, and Rhea’s people respect it. They are led over the north bridge to [[7. The rope market]].
      - **In silence.** The south bridge is older and nobody likes it. DC 12 Dexterity (Stealth) from rock to rock, and the bridge leads to [[8. Noah’s watch]].
      - **With a story.** Bandits always need a cook, a healer, or someone who can fix a pulley. DC 13 Charisma (Deception), with advantage if it is true.
      - **By force.** The gong rings in the first round, and in the third there are six people on the other side of the bridge, with a knife on the rope. They would rather talk. So should the group.

      ## The canyon speaks
      The echo here is famous. Anything said above a whisper is heard on the four banks. If the group makes its plan out loud, let Rhea quote it back to them later, word by word.

      ## Falling
      The bottom is 80 feet down. On a bridge, whoever fails badly doesn’t fall: they hang from a rope by one hand, and somebody has one round to do something about it. Falling comes only after that.
    `,
  },
  market: {
    chapter: CANYON,
    title: '7. The rope market',
    text: prose`
      > The first pillar is the size of a village square, and it is one. Under two striped awnings people mend sandals, argue about onions, and hang out laundry above eighty feet of nothing. A big man with a flat nose is turning a skewer. A little girl walks past on the handrail.

      Two [[Bandit|bandits]] and a [[Thug|thug]] called **Duncan**, who is the champion of the plank and tells everyone so. Nobody attacks a guest who came by the gong.

      ## What there is to do
      - **Eat.** It is goat with dates, and it is free. Water isn’t offered. Whoever offers some of theirs has made friends with everybody on this pillar.
      - **Trade.** They sell rope, sandals, awnings, and an honest map of the bridges. They buy anything that holds water.
      - **Listen.** DC 12 Charisma (Persuasion), or a shared cup: the captain has a pool in the cave, and it is **going down**. She says it isn’t. She measures it at night, when she thinks they sleep.
      - **Look.** On the table there is a coil of silk rope that moves a little by itself. It is a [[Rope of Climbing]], and it goes to whoever beats Duncan at [[9. The plank]].

      ## How to see the captain
      She sees whoever has a reason, and a robber’s gold is a very good one. But the rule of the canyon is that strangers cross the last bridge only after somebody falls off it, “so that everyone is calm.” Duncan is already taking off his shirt.

      ## If a fight starts here
      They fight in pairs and shove people toward the edge: Strength (Athletics) against Strength (Athletics) or Dexterity (Acrobatics). When Duncan goes down, the others put out the fire, cut the north bridge, and run east to their captain.
    `,
  },
  larder: {
    chapter: CANYON,
    title: '8. Noah’s watch',
    text: prose`
      > The second pillar is a storeroom with a view: crates, sacks, barrels with the marks of a dozen merchants. In the middle, a young man with a spear across his knees guards all of it. He is fast asleep. He is smiling.

      **Noah**, a [[Bandit|bandit]], has the south watch because there he bothers nobody. Passing him takes a DC 10 Dexterity (Stealth) check. If somebody fails, he mumbles “five more minutes” and rolls over. It takes two failures, or something falling, to wake him up.

      ## If he wakes up
      He doesn’t shout, because then he would have to explain. He asks them, very quietly, to please have come by the other bridge. For a promise not to tell, he answers three questions.

      - The golden thing is in the chest next to the captain’s chair. She sits on that chair. She has good ears.
      - Everybody else is in the cave at this hour, with the children. There are nineteen children.
      - The captain cries only over the pool, and nobody has seen it, and he hasn’t said so.

      ## In the crates
      Everything here was taken from caravans: empty barrels, mostly. The chest has 45 gp, a [[Potion of Healing]], and a dice set. Intelligence (Investigation) DC 12: the thefts are written down in a book, with names and dates, under the title **“To pay back.”**

      ## Ways on
      - The north bridge goes to [[7. The rope market]].
      - The east bridge comes out at the mouth of the cave. From there, a DC 13 Dexterity (Stealth) check goes around the tents to [[10. The captain’s roof]] without being seen.
    `,
  },
  plank: {
    chapter: CANYON,
    title: '9. The plank',
    text: prose`
      > In the middle of the longest bridge they take out the handrails and leave you a long pole wrapped in wool. The whole canyon has come to watch. Somebody passes around roasted seeds. “First one to sit down loses,” says Duncan. “First one to **fall** also loses, but there is a net.” He looks down. “There was a net.”

      There is a net. It is forty feet below, and it smells of fish.

      ## The duel
      One person from the group against **Duncan**. Each round both choose in secret, then show at the same time:
      - **Push** beats **stand**.
      - **Stand** beats **dodge**.
      - **Dodge** beats **push**.

      Then both roll: Strength (Athletics) or Dexterity (Acrobatics), Duncan with +4. Whoever chose better has advantage. The one who loses the roll loses their balance. At the third loss, they go into the net.

      ## Duncan has habits
      DC 12 Wisdom (Insight), or a chat at the market: he always pushes after losing a round, and he always looks at the feet of the other before he dodges. A friend on the bank may shout advice. The echo makes sure that Duncan hears it too.

      ## Afterward
      - **If they win**, the canyon goes mad, Duncan kisses them on the forehead, and the [[Rope of Climbing]] is theirs. The captain has watched it all, and she is in a good mood.
      - **If they lose**, they climb out of the net covered in scales, and everybody pats them on the back. They cross all the same. The captain is in an excellent mood, and that is worse for bargaining: DC +2.
      - **If they cheat**, Duncan doesn’t notice. The captain does. She says so, quietly, and likes them more.

      Go to [[10. The captain’s roof]].
    `,
  },
  rhea: {
    chapter: CANYON,
    title: '10. The captain’s roof',
    text: prose`
      > A carpet over the bare rock, a low table, a chair that came out of some palace. The woman in it has grey in her braids, two crescent moons tattooed under one eye, and one boot on a locked chest. “You came for the gold,” says Captain Rhea. “Everyone who comes for the gold brings a sword. You also brought a camel. Sit. Tell me about the camel.”

      **Rhea Calder** ([[Bandit Captain]]) and two [[Thug|thugs]]. The **Arc of Noon** is in the chest under her boot. She took it as toll from a robber who was drinking his own horse’s water. She doesn’t know what it does. Lately she dreams of it.

      ## What she wants
      Not gold. Water for sixty people, and to know why her pool is dying. The group is the first to have an answer.

      - **The truth.** Whoever tells her about the wells and shows the plan of the channels makes her stand up and go look at the pool. DC 12 Charisma (Persuasion), without a roll if they gave water to her people.
      - **A deal.** Conrad has barrels and shame. Offering his water in his name is brave, and he will honor it.
      - **A trade.** She accepts a magic item, a captured secret, or a serious promise, in writing, in the book called “To pay back.”

      ## If they steal it
      The lock is DC 14, and her chair creaks. If they get away, she comes after them with everyone, and arrives just in time for [[11. The dust comes up]].

      ## If they fight
      She fights with her back to the table and tells the thugs to protect the tents. At half her hit points she puts down her sword and says, out of breath, “Enough. There are children behind me.” She keeps her word if they keep theirs.

      When the chest opens, there is a [[Brooch of Shielding]] too, and 90 gp. She pushes the brooch over the table: “It belonged to somebody who wouldn’t listen.” Then the pool gurgles, and stops.
    `,
  },
  storm: {
    chapter: CANYON,
    title: '11. The dust comes up',
    text: prose`
      > In the cave, somebody screams. The pool is spinning. It goes down like a bath with the plug pulled out, and when the last of it is gone a voice comes out of the stone, dry, polite, and very old: “**Mine.**” Then the bottom of the canyon starts to rise. It is dust, and there are hands in it.

      The king has felt the arc. In a few minutes the canyon will be full of dust to the brim, and sixty people have to get to the west bank over two bridges that weren’t made for running. Rhea and her thugs are on the side of the group, whatever happened before.

      ## Five rounds
      Four [[Dust Mephit|dust mephits]] attack, hidden on the map: two in the first round, two in the third. They go for the **ropes**. Each bridge holds 15 damage (AC 11), and each round:
      - **1st round:** the families come out of the cave. Somebody has to say where to go. DC 12 Charisma (Persuasion or Intimidation).
      - **2nd round:** the south bridge loses its planks. DC 12 Dexterity saving throw for whoever is on it.
      - **3rd round:** the grandmother won’t leave without the jars. They can carry her, or the jars. Duchess can carry both.
      - **4th round:** nothing can be seen beyond 15 feet. Whoever has the gong can guide the others by sound.
      - **5th round:** the last ones cross, and somebody cuts the ropes behind them.

      ## How it goes
      For each round without a good idea or a passed check, one family is left hanging, and saving it costs somebody 7 (2d6) damage. Nobody has to die for this to be serious.

      ## On the other bank
      They count heads. Rhea counts twice. Then she takes the arc out of her own shirt, if it is still there, and gives it to them. “Find who said **mine**,” she says. “I have some questions about property.” She takes her people to Sevenwells, to knock on Conrad’s door. **Everyone reaches 3rd level.** Go to [[The road that isn’t there]].
    `,
  },
  road: {
    chapter: CITY,
    title: 'The road that isn’t there',
    text: prose`
      > West of the canyon there are no tracks, no bushes, and no birds. At noon a lake appears on the horizon, blue, with palm trees and white towers, upside down. Duchess looks at it with contempt and turns left.

      Vance’s last camp is easy to follow: he threw away everything he couldn’t drink. Two days of travel, without a map.

      ## The lake in the air
      It is a mirage, but a stubborn one. It shows **Tessaru** as it was: boats, bridges, people waving. Whoever stares for too long makes a DC 12 Wisdom saving throw or walks off toward it, happy, until somebody pulls them by the sleeve. What they saw is true. Give them one advantage in the city: they remember where a street was.

      ## Wings
      Two [[Giant Vulture|giant vultures]] follow the group for a day, and land when somebody looks weak. They would rather have the food bag than a fight. Loud noise, fire, or one of them hurt, and the other gives up.

      ## Vance’s camp
      A torn tent, a dead fire, and a circle of cups. In the ashes, a page that didn’t burn: “He calls Joseph at night. He calls me too. Joseph goes to the water. I will go where there isn’t any.” Wisdom (Survival) DC 11: one man, limping, went on toward the ruins. Something with **eight legs** went after him, later, without hurry.

      ## The city
      In the evening the wind drops, and they see it: flat roofs in a row, columns, the tip of an obelisk, all at the height of their feet, and a street between them that the sand has left open. Smoke rises from the middle. Somebody lives there. Somebody is laughing. Go to [[12. The street of rooftops]].
    `,
  },
  avenue: {
    chapter: CITY,
    title: '12. The street of rooftops',
    text: prose`
      > You walk in between two lines of columns that once held up shade. On both sides, houses buried to the eaves; you could step onto their roofs without lifting your foot much. The wind has swept the paving stones clean. It has also swept them clean of footprints, except the fresh ones.

      The gnolls are in the square, farther on, and the smoke comes from there. As long as nobody shouts, the group has this end of the city for itself.

      ## The roofs
      They are planks nine hundred years old with sand on top. Up to 100 pounds nothing happens. With more than that: DC 13 Dexterity saving throw, or fall 10 feet into the house, 3 (1d6) damage, with a noise that carries.

      ## Duchess goes shopping
      Somebody left a bag of dates on the biggest roof. Vance, probably. Before anyone can say anything, the camel is on it. Then she isn’t. A very offended sound comes out of the hole.

      She is fine. She is in a dining room. Getting out a camel that weighs as much as four people is a problem for the whole table:
      - Digging out the door from inside: two hours, and a DC 13 Strength (Athletics) check to not bring down the wall.
      - Ropes, a column as a pulley, and patience: DC 15 Strength, minus 2 for each good idea.
      - Bribing her to climb the stairs. There are stairs. Nobody thought of looking.

      ## In the house
      The table is still laid. In a drawer are 40 gp in coins with a crowned head on them, and scratched into the plaster, by a child: a big circle on top of a small king, and rays all around. The child drew it as a **lid on a pot**.

      ## Ways on
      - North, a shop with its lamps lit: [[13. Old Farrow’s shop]].
      - East, the smoke and the laughing: [[14. The fallen needle]].
    `,
  },
  shop: {
    chapter: CITY,
    title: '13. Old Farrow’s shop',
    text: prose`
      > The bell over the door rings, although there is no bell and hardly any door. Inside, not a grain of dust. Jars in a row, books in order of size, two candles. Behind the counter a small old man straightens his apron, and you can see the shelf through him. “Customers!” he says, with tears in his eyes. “Come in, come in. Mind the step. There used to be a step.”

      **Old Farrow** is a [[Ghost]], and the politest one there is. He died at his counter, on an ordinary day, with the books open. That day he had served ninety-nine customers. He always closed at **a hundred**.

      ## The goods
      They are real, and they have prices. He takes coins of Tessaru, a fair trade, or something he has never seen before. He refuses gifts, pity, and discounts.
      - [[Goggles of Night]], “for reading in bed.”
      - [[Necklace of Adaptation]], “for the dusty season.” It is good against everything the king breathes.
      - A [[Bronze Tray]] with a moon on the back. “A man in a hurry sold it to me, for two skins of water. Limped. Bad manners.” It is the fourth mirror of [[18. The hall of hours]].

      ## What he knows
      He talks about Tessaru as if it were outside. The king is poorly, they say. The astronomer goes up to her tower at dawn and comes down crying. There is a new disc for the royal tomb, very big. “A funny gift. You don’t give a man a **lamp** to sleep with.”

      ## The hundredth
      Whoever closes the first honest purchase is number one hundred. He writes it in the book, adds up the column, and it is right. He laughs. He unties his apron. The candles go out by themselves, and the bell rings once more, from outside.

      If they rob him or attack him, he only gets sad, and the shop is empty: the goods turn to dust in their hands. If they leave without buying, he waves. He will be here tomorrow.
    `,
  },
  gnolls: {
    chapter: CITY,
    title: '14. The fallen needle',
    text: prose`
      > In the middle of the square lies an obelisk as long as a ship, broken off at the base. Around it, a fire, two hides on sticks, and bones. Four creatures with the heads of hyenas are arguing over a boot. It still has laces. Something much larger, tied to nothing, lifts its nose and looks straight at you.

      Four [[Gnoll|gnolls]] and a [[Giant Hyena]]. They came following the thirst, and they are eating whatever comes out of the houses. They know that something lives in the round building to the north, and they don’t go there anymore. There used to be six of them.

      ## The fight
      - The hyena comes first and goes for whoever is alone. The gnolls shoot from behind the obelisk, and rush in when somebody falls.
      - The obelisk is half cover, and one can run along it. It rocks. DC 14 Strength (Athletics) from the uphill side makes it roll: each creature in its way makes a DC 13 Dexterity saving throw or takes 10 (3d6) bludgeoning damage.
      - They are afraid of the scorpion. Whoever imitates the clicking of its claws, DC 13 Charisma (Performance), makes two of them back off for a round.

      ## Without a fight
      - Around the square, over the roofs: DC 13 Dexterity (Stealth), and the roofs break as in [[12. The street of rooftops]].
      - Meat thrown to the north makes the hyena run to the baths. The gnolls run after her, and the scorpion does the rest.
      - They can’t be bargained with. They will accept what is offered, and then they will eat the one who offered it.

      ## What they have
      In the sack and the crate there are 65 gp, a [[Potion of Healing]], and an excellent left boot. On the obelisk, whoever cleans the sand can read, in the letters of Tessaru: “**He shall not set.**” Below, scratched in later with a nail, in another hand: “**Yes, he shall.**”
    `,
  },
  baths: {
    chapter: CITY,
    title: '15. The dry baths',
    text: prose`
      > A round hall, with no roof and a pool in the middle, tiled in blue. It must have been beautiful with water. It is full of sand up to the steps on one side, and on the other lie bones: old ones, white, and some that still have a coat on. The coat has a notebook in its pocket. The sand is very smooth. It is the only smooth sand in this whole city.

      A [[Giant Scorpion]] sleeps under it, hidden on the map. It feels steps. It wakes up when somebody walks on the floor of the pool, unless they move very slowly: DC 14 Dexterity (Stealth), once going and once coming back.

      ## Getting the coat without the scorpion
      - From the edge, with a rope, a hook, or [[Mage Hand]]: the notebook comes easily. The arc is heavy and drags on the tiles. One DC 12 Dexterity check, or the sand moves.
      - A stone thrown to the other side makes it come out there. Then they have two rounds.
      - Water. One skin poured on the far side, and it goes to drink. It is thirsty too. Everyone is.

      ## The fight
      - It grabs one and stings the same one, and drags the prey to the sand. Whoever is grabbed can be pulled out by a friend: DC 12 Strength.
      - The steps are the only way out of the pool in a hurry. The edge takes a DC 10 Strength (Athletics) check.
      - At a third of its hit points it digs itself in and doesn’t come back.

      ## Vance
      He came to the driest place he knew, so that the king couldn’t find him. It worked. On him are the **Arc of Dusk**, an [[Arc of the Sun Disc]], and [[Vance’s Notebook]]. Under a bench, from somebody much older: [[Boots of Striding and Springing]].

      The notebook says where the robbers read about the disc: on the walls of [[16. The hall of the kings]].
    `,
  },
  kings: {
    chapter: CITY,
    title: '16. The hall of the kings',
    text: prose`
      > The sand hasn’t come in much here. Six columns, two stone judges, and at the end a golden disc on the wall, only painted plaster when you get close. The walls are covered in pictures, all by the same patient hand. In one corner somebody left a lantern, a rope, and two bedrolls. Nobody slept in them.

      Two of Vance’s band stayed here. They are [[Specter|specters]] now, hidden on the map, and they come out of the walls when somebody reads the last picture, or at sunset.

      ## The three walls
      - **North.** A young king opens channels, and seven villages drink. Everyone smiles. He was good at it.
      - **South.** The king is old. He forbids mirrors, then sunsets. Boats carry him, alive, to an island under the ground. The lake in the picture gets smaller from one panel to the next.
      - **East.** A woman on a tower catches the sun with a mirror and sends it to another, and another, down a stair, to a disc over a bed. The king sleeps. Around the disc there are three figures: dawn, noon, dusk.

      Below it: “**While it shines, he sleeps. I am sorry. — Evelyn.**” Any character can work it out from there. If nobody does, a DC 11 Intelligence (History or Religion) check says it plainly: the disc was a lock. Light is the key.

      ## The fight
      The specters want the ones who are awake to stop being. They pass through columns and never stay in a line. **Sunlight hurts them**: near the west door, or in front of a mirror that catches the last sun, they have disadvantage. Let the group discover it here, because it is worth a kingdom later.

      If somebody says the names of the two, which are in [[Vance’s Notebook|the notebook]], Myra and Tucker, they hesitate and lose a turn.

      In the statue’s hand are 50 gp that nobody dared to take. On the last picture, a tower on a peak, with a star over it. It is still there: you can see it from the door. **Everyone reaches 4th level.** Go to [[A thousand and one steps]].
    `,
  },
  steps: {
    chapter: TOWER,
    title: 'A thousand and one steps',
    text: prose`
      > The stair goes around the mountain three times. Somebody numbered the steps. At two hundred, the desert is a carpet. At five hundred, you are above the vultures, and they look embarrassed. At eight hundred you go into a cloud, and it is wet. **Wet.** Duchess stands there with her mouth open, and nothing in the world will make her move.

      The climb takes a day. It has no map, and nobody attacks. Let them breathe, laugh, and talk about what they saw. Then ask each one a question and take the answer seriously: what would your character do with one more lifetime?

      ## On the way up
      - **Step 212.** A bench. Carved in it, small: “Too far. Going back. — I.” At step 213: “No. — I.”
      - **Step 480.** A gap of ten feet where the stair fell. An easy jump for some, and a rope for the others. DC 10 Strength (Athletics), and whoever falls lands on the turn below: 7 (2d6) damage.
      - **Step 777.** A stone bowl full of rainwater. Whoever drinks recovers all their Hit Dice. Whoever fills a skin with it has something that the king has never tasted: poured on one of the Thirsty, or on the Cupbearer, it does 10 (3d6) radiant damage.
      - **Step 1000.** “If you count one more, you are the kind of person I would like to meet. — I.”

      ## Looking back
      From the last turn they can see all of it: the canyon, the roofs of the city, and far away the green spot of Sevenwells. It is smaller than it should be. Three of the seven dots of the wells were still shining when they left. Now it is one. The **Blind One** has dried up.

      At the top are two pillars, a round terrace, and somebody lying on it. Go to [[17. The keeper of the door]].
    `,
  },
  keeper: {
    chapter: TOWER,
    title: '17. The keeper of the door',
    text: prose`
      > She lies between the pillars with her paws crossed, the body of a lion, folded wings, and the face of a woman who has just finished a book and didn’t like the end. “Visitors,” says the sphinx. “It has been a hundred and forty years. The last one wanted to know if I was real. Please be better than that.”

      **Minerva** is a [[Gynosphinx]]. She isn’t a fight. If somebody attacks her, she sighs, holds them down with one paw until they apologize, and asks for two stories instead of one.

      Evelyn asked her to let in only those who would know what to do with the light. She pays herself in stories, and she is very hungry.

      ## The price
      They choose one:
      - **A riddle.** “In the morning I go out with you, bigger than you are. At noon I hide under your feet. In the afternoon I start to boast again. In the house of the king I was forbidden.” The answer is **a shadow**. Three guesses. It is also the way into the pyramid, and she says so if they thank her.
      - **A story she doesn’t know.** Something that happened to them, told by one of the characters. Everyone at the table tells her one detail. No roll. If it has the camel in it, she wants to meet the camel.
      - **A truth.** One of them says something they have never told the others. She keeps it. It is the only price she calls expensive.

      ## One question back
      She answers one, honestly. She knows who Osmund is, that he bleeds only when the disc is lit, and that Evelyn died here, very old, looking west to check that the light was still on.

      ## Before they go in
      “The mirrors have two guards. They were told that nobody should touch the mirrors. **Nobody** is a very wide word. Oh, and the lamp in the library isn’t a lamp.” She closes her eyes. “I would have told you more if you had brought tea.”
    `,
  },
  hours: {
    chapter: TOWER,
    title: '18. The hall of hours',
    text: prose`
      > The floor is a sundial as wide as the hall, twelve hours in brass on blue stone. Through a slit in the wall comes one straight blade of light, and it lands on a bronze mirror on a stand. The mirror throws it nowhere, against the wall. In the center, under rings of brass, a glass eye the size of a cartwheel looks at the ceiling and sees nothing.

      Four stands: **dawn** (northeast), **noon** (southeast), **dusk** (southwest), and **midnight** (northwest). The last one has no mirror. On the rim of the dial: “**The day walks around the house once, and then sits down in the middle.**”

      ## The solution
      The light has to go from dawn to noon, from noon to dusk, from dusk to midnight, and from there to the eye. Turning a mirror takes an action. Getting it exactly right is a DC 13 check: Intelligence, Dexterity, or tinker’s tools. Failing sends the light somewhere silly, and shows which way is too far.

      ## The missing mirror
      - The [[Bronze Tray]] from the ghost’s shop has a peg that fits the hole. There is a moon on both.
      - A [[Steel Mirror]], a polished shield, or a breastplate held by hand also work. Whoever holds it has to stand still for the rest of the scene.

      ## The guards
      When the second mirror moves, the statues in the northwest and the southeast open their eyes. They are two [[Gargoyle|gargoyles]], hidden on the map, and they obey an old order.
      - They attack whoever touched a mirror last. They don’t leave the hall.
      - **Light turns them back to stone.** A gargoyle in the beam can’t move or act until the start of its next turn. Somebody turning mirrors is worth more here than two swords.
      - With both of them held in the light at once, or when somebody says “Evelyn is asleep, you can rest,” they go back to their places.

      It is the lesson of the last fight, with softer consequences. If they are enjoying it, let it go on. When the light reaches the middle, go to [[20. The eye of the tower]].
    `,
  },
  library: {
    chapter: TOWER,
    title: '19. The lamp that listens',
    text: prose`
      > No windows. Shelves all around, up to where the dark begins. The sun must never come in here: it is bad for the books. Over the table floats a small, steady, greenish light, just right for reading. When you open the door, it comes a little closer, like someone moving their chair.

      It is a [[Will-o’-Wisp]]. It has lived here for centuries, and it learned something from the astronomer: it likes to be **read to**. She did it every night. Nobody has since.

      ## The game
      Someone reads aloud, without stopping, while the others search. Any book will do.
      - The reader makes a DC 11 Charisma (Performance) check every ten minutes. On a failure, the light blinks, and comes closer. On the second, it attacks the reader.
      - Doing the voices gives advantage. The player has to do the voices.
      - Each of the others searches once per ten minutes. DC 12 Intelligence (Investigation).

      ## What there is to find
      In this order, one for each success:
      - [[Evelyn’s Diary]], open on the table. It says how to join the rim in the eye of the tower, and that the pyramid opens “**when the needle has nothing to hide**.”
      - A [[Gem of Brightness]], used as a bookmark.
      - A [[Pearl of Power]], in the pocket of a coat that hangs behind the door.
      - A greater [[Potion of Healing]], with the label “for the knees.”

      ## If it turns into a fight
      It puts itself out and strikes from behind the shelves. It doesn’t leave the dark, and won’t follow into the hall. Books that burn don’t come back. The sphinx will ask which.

      ## A happy ending for a lamp
      If they finish a story, the light dims, satisfied. If somebody promises to come back, or leaves the book open at the next chapter, it lights up the way to the door. In Sevenwells there is a school without a night teacher. Just an idea.
    `,
  },
  lens: {
    chapter: TOWER,
    title: '20. The eye of the tower',
    text: prose`
      > The light walks once around the hall and sits down in the middle. The glass eye fills up like a cup. Then the ceiling is gone: there is a sky there, an older one, and under it a green country with a blue lake. An old woman with ink on her hands looks down at you from very far away. “Oh, good,” she says. “Somebody counted the steps.”

      It isn’t a ghost. It is a message, and it doesn’t answer. It is nine hundred years old, and she practiced it.

      ## What Evelyn says
      - The king isn’t dead, and he isn’t alive. He is a man who refuses to finish. While the disc shines, he sleeps, and grows weaker. **In the dark, no wound will hold him.**
      - The light has to go in by the door, pass through his house in a straight line, and reach the bed. Three mirrors above. On the lake, others. “I put in more than I needed. I didn’t trust the floor.”
      - “He will offer you something. It will be something good. He was a good king, before.”

      ## The rim
      On the ring around the eye are three grooves. With the three arcs in place, the light runs along the gold, and there is one clear note, like a finger on the edge of a glass. The [[Rim of the Sun Disc]] is whole. It appears on the map when you reveal it.

      If somebody is touching it at that moment, they see for an instant what the disc sees: a dark lake, almost empty, and a thin hand trailing in the water. The hand has skin on it. It didn’t use to.

      ## Where to go
      The last beam goes out through the slit and lands on a dune like any other, half a day to the south. It has a very straight edge, for a dune.

      **Everyone reaches 5th level.** On the way down there is smoke at the foot of the mountain: a camp, and a big one. Go to [[The caravan of mirrors]].
    `,
  },
  caravan: {
    chapter: TOWER,
    title: 'The caravan of mirrors',
    text: prose`
      > Half of Sevenwells is down there, and all of the canyon. Tents, camels, children, a pot the size of a bath. Talia Rowe walks up to meet you with a face you haven’t seen on her before. She has slept. “The Grandmother is down to nine feet,” she says. “We could sit there and count. We thought we would rather come and be in the way.”

      ## The council
      Everybody talks, and the group decides. Let them say what they learned, and see who takes it badly.
      - **Conrad Tate** gets up on a crate and tells the whole truth, if nobody has done it for him. There is a long silence. Then **Captain Rhea** says that she once stole forty barrels from him, and that she takes back the apology she had prepared.
      - **Jasper** has brought every tray, pan, and basin of the Last Shade, polished. He cries a little over the big one.
      - **Joseph** can hardly stand. He can hear the king swallowing. He can tell them when he is awake, and where he looks.
      - **Noah** volunteers to hold a mirror. It is a job where one stands still.

      ## The plan
      At noon the sun falls on the door of the pyramid, for a few minutes only. With sixty people on the dunes, passing the light from one to another, the door has sun **until the evening**. It is what makes everything else possible.

      Ask each player what their character does to help before leaving: teach, polish, pray, tell a joke. Each of them gets a **[[Potion of Healing]]** from someone, with a name attached.

      ## The night before
      It is the last quiet moment. Somebody plays, badly. Duchess eats a hat. If any of the characters have something to say to each other, this is the place, and you can go and get more tea.

      In the morning they dig, all of them. At eleven, a shovel hits stone. Go to [[21. The door without a shadow]].
    `,
  },
  door: {
    chapter: STAIR,
    title: '21. The door without a shadow',
    text: prose`
      > They have cleared only the top, and it is as tall as a house. In the smooth golden wall there is no door, only its outline, thin as a hair. In front of it a needle of black stone stands on a round plate, and its shadow lies across the plate like the hand of a clock. Above, a line of old letters: “I open to whoever hides nothing.”

      The door opens when the needle **has no shadow**.

      ## Ways in
      - Wait for noon. In an hour the sun is right above, the shadow slips under the needle, and the stone sinks with a sigh.
      - A light straight above the needle does the same: [[Light]] on a stone held on a pole, or a mirror and somebody’s shoulders.
      - Whoever covers the needle with a cloth hears a click. It was hiding something, after all. DC 13 Dexterity saving throw, or 10 (3d6) piercing damage from the wall.

      ## The entry
      Show the map. A stair comes down into a square room with two stone judges, and the first **mirror of the house** stands in the line of the light. It is whole. It looks at the floor, politely.

      - Lifting it takes an action and no check. The beam crosses the room and hits the first door. It is made of wood, and it smells of cedar.
      - Behind the judge on the right, small and in chalk, is Vance’s mark, and an arrow. The robbers came by here. Below it: “4th tile. Ask Tucker.” He can’t be asked anymore.

      ## The rule of this house
      The light runs along the golden line in the floor. **Every door on that line has to stay open**, and every mirror has to look the right way. Doors here close by themselves, slowly, like someone listening. What keeps them open is in [[24. The sand clock]].

      Go to [[22. The cups and the eyes]].
    `,
  },
  corridor: {
    chapter: STAIR,
    title: '22. The cups and the eyes',
    text: prose`
      > A corridor, twelve square plates on the floor in two rows. On each there is a picture: a cup, an eye, a cup, an eye. The walls are painted with a long line of people carrying water. They all look at the floor. None of them looks up. Between the painted feet there are holes, thin as reeds.

      ## The rule
      “The king drinks. The king is not to be watched.” One may step on the **cups**, never on the eyes. The cups zigzag, one in each pair, so it takes long steps.

      - Passing without hurry: DC 10 Dexterity (Acrobatics). In heavy armor, with disadvantage. With a hand from the one ahead, with advantage.
      - Whoever steps on an eye makes a DC 14 Dexterity saving throw: 14 (4d6) piercing damage, or half on a success. The darts come from both sides, so whoever is on the next plate rolls too.

      ## Clues
      - The painted servants look at the cups. It is a DC 12 Wisdom (Perception) check, or it is enough that somebody says “where are they looking?”
      - DC 13 Intelligence (Investigation) finds the holes, and six darts lying on the floor. The fourth plate has a brown stain.
      - Thieves’ tools, DC 14: a wedge under an eye blocks it. There are six eyes, and time for three before the doors start to close.

      ## The light
      The plates only feel weight, so light passes. When the far door is open, the beam goes through the corridor at the height of the chest. Whoever walks in it sees their own shadow going ahead, very long. In a house where shadows were forbidden, that is a good feeling.

      The door at the end isn’t locked. It is only heavy. Go to [[23. Those who served]].
    `,
  },
  servants: {
    chapter: STAIR,
    title: '23. Those who served',
    text: prose`
      > Eight stone boxes stand along the walls, each with a face carved on the lid, and under each face a job: the one who combs, the one who tastes, the one who says yes. Six are closed. Two aren’t. In the middle of the hall a bronze mirror hangs crooked on its stand, like a man with a broken neck.

      Two [[Mummy|mummies]]: **the one who tastes** and **the one who says yes**. They wait until the group is in the middle.

      ## The fight
      - They are slow and stubborn. Each picks a target and keeps to it. Remember the rot in their fists: whoever has it doesn’t regain hit points until it is cured.
      - They are bandages and resin. Fire hurts them twice as much, and it lights up the hall too.
      - The one who says yes obeys any clear order given in the voice of a king: DC 15 Charisma (Deception or Intimidation), once, and it loses the turn doing it.
      - Beaten, they don’t get up again. In the light of the mirror, they even look relieved.

      ## The rot
      It can be cured with a [[Remove Curse]] or another spell that ends curses. Without that: rainwater from step 777, or an hour lying in the beam at the entry. Evelyn thought of the people who would come.

      ## The second mirror
      The neck is bent. Strength DC 14 puts it right by force. Tinker’s tools, DC 12, do it without the noise. If it breaks, the polished lid of a box works, with somebody to prop it up.

      ## Ways on
      - North, a door with a wheel carved on it: [[24. The sand clock]].
      - South, a door with a ribbon carved on it: [[25. The gifts nobody opened]].
      - East, a tall golden door without a handle. It opens only from the clock. Behind it, somebody is setting a table.
    `,
  },
  clock: {
    chapter: STAIR,
    title: '24. The sand clock',
    text: prose`
      > A wheel taller than you, with bronze teeth, and a smaller one beside it. In the wall, two round mouths. A lever with a shiny handle stands on a post, and it is easy to guess that it was shiny because everybody wanted to touch it. There is sand on the floor, not much. In the corner a skeleton sits with its arms crossed, buried to the waist, with the look of someone who had said it wouldn’t work.

      The clock moves the doors of the house. When it is wound up, **all of them open and stay open until the evening**. While it is being wound, sand pours in from both mouths, and the door of this room is closed.

      ## Winding it
      The lever starts everything. From then on, it takes **three successes** on the wheel: DC 13 Strength (Athletics), or tinker’s tools, once per round. Two people can try, each with their own roll.
      - **1st round:** sand up to the ankles.
      - **2nd round:** up to the knees. Difficult terrain.
      - **3rd round:** up to the waist. DC 12 Strength saving throw or restrained.
      - **4th round:** up to the neck. For small people, over it.
      - **5th round:** whoever isn’t out holds their breath.

      With the third success, the sand stops, the door opens, and the golden door in the hall swings wide without a sound.

      ## Being clever
      - The mouths can be plugged. A bedroll and a DC 12 Strength check hold one of them for two rounds.
      - From outside, the door gives way to 20 damage or a DC 16 Strength check, and the sand runs out through it.
      - The skeleton has a hammer in its hand. It was about to break the small wheel. It was right: with that one gone (AC 15, 10 hit points), two successes are enough.

      ## If they give up
      The doors can also be propped open with coffin lids, four of them, heavy and loud. The Cupbearer will hear, and will be standing right behind the last one.
    `,
  },
  gifts: {
    chapter: STAIR,
    title: '25. The gifts nobody opened',
    text: prose`
      > When he was a young king, people sent him presents, and he kept them all. Jars of honey, a chair for a very small child, a drawing of a boat. Then there is a shelf with nothing on it, and after that the gifts are more expensive, and all of them are still wrapped.

      A quiet room, for searching and for a short rest. The doors don’t close here. Even the servants avoided it.

      ## What there is
      - On the table, in a cloth, a greatsword polished like a mirror: [[High Noon]]. The note says: “For our king, so that he may see himself as we see him. The smiths of Tessaru.” He never opened it.
      - A chest with 180 gp, a greater [[Potion of Healing]], and two potions of necrotic resistance, which are going to be useful in about an hour.
      - Among the jars, 60 gp in a sock. A child’s savings. “For the king to buy something nice.”

      ## The other chest
      There are two. The one in the corner has a bow on it. It is a [[Mimic]], and it is nine hundred years hungry.
      - DC 14 Wisdom (Perception), or just common sense: dust lies on everything in this room, except on that one.
      - It attacks when touched. If somebody throws it food first, it eats, thinks about it, and lets them pass. It can even be led. Nobody recommends it.

      ## High Noon
      The blade catches light like the bronze mirrors do. Whoever holds it can use an action to **take the place of a mirror** for one round, in the beam. In [[The fight with Osmund]] that may be worth more than the edge.

      Somebody should read the notes on the presents. It makes the king more of a man, and it will be harder to hate him, and that is right.
    `,
  },
  feast: {
    chapter: STAIR,
    title: '26. The Cupbearer’s table',
    text: prose`
      > Two long tables, laid for forty. Golden plates, with dust served on them in neat portions. Four skeletons in aprons stand very straight. Between the tables waits a tall figure in gilded bandages, with a silver pitcher held to its chest. It bows. “You are late,” says the Cupbearer. “But the king has said that everyone is late, compared to him. Do sit down. Who will be having the water?”

      [[The Cupbearer]] and four [[Skeleton|skeletons]] who wait at the tables.

      ## A matter of manners
      It can’t attack a guest. Whoever sits down with a cup in front of them is safe as long as they stay seated and harm nobody. The skeletons obey the same rule. So the group can **talk** first, with their legs under the table.
      - It has poured for nine hundred years, and he never said thank you. It says so without any feeling, twice.
      - It won’t let anyone reach the stairs, or the mirror in front of them. “The light is bad for the king.”
      - If a guest gets up, takes the pitcher, and serves **it** a cup, it doesn’t know what to do. DC 15 Charisma (Persuasion), with advantage if it is the rainwater of the mountain. If it works, it drinks, sits down, and is dust before the cup touches the table.

      ## The fight
      - The Cupbearer goes for whoever has the rim. The skeletons hold on to people’s arms, to help it.
      - It uses Pour as soon as it catches two in the cone, and again whenever it can.
      - The **third mirror** stands before the stairs, black with soot. Cleaning it takes an action. Then a second action, DC 13 Dexterity or Intelligence, turns it. If the two others are ready, the light falls on the Cupbearer: see its traits.

      ## Afterward
      In a jar there is a greater [[Potion of Healing]]. A short rest is possible here, and wise. Down the stairs, the beam goes on without them, straight into the dark. Something down there says, very softly: “Who opened the curtains?”

      Go to [[27. The shore]].
    `,
  },
  shore: {
    chapter: KING,
    title: '27. The shore',
    text: prose`
      > The stairs end, and so does the ceiling. Your light goes out over a plain of cracked mud, with boats lying on it, and bones of fish as long as an arm. Six dry channels come out of the walls, and one that still runs. All of them lead to the middle, where there is a ring of black water, and in it an island with four pillars, a bed, and a dark golden disc.

      Show the map. This was the lake of Tessaru. The channel that still runs is the **Grandmother**.

      ## What can be seen from here
      - The causeway goes straight to the island. In the middle there is a gap of ten feet, with two stones to jump on: DC 11 Strength (Athletics) or Dexterity (Acrobatics). Below is only mud, up to the knee.
      - The **road mirror** stands on the causeway. If the three above are ready, the beam from the stairs hits it, and stops.
      - Two more, on the old shore: one north, one south. From either of them there is a clean line to the disc. From the road there isn’t: the king’s bed is in the way.

      So the light goes **from the road to one of the two shores, and from there to the disc**. Let them work it out, or let the wizard say it.

      ## If something above isn’t ready
      The beam flickers. At the start of each round, roll 1d6. With one mirror missing, there is light on a 3 or higher. With two missing, on a 5 or higher. If the doors were only propped open, the first 1 closes one, and somebody has to run.

      ## The mud
      It is difficult terrain, and it remembers: whoever walks there leaves tracks that slowly fill with water. Under it sleep four [[Zombie|zombies]], hidden on the map. A DC 14 Wisdom (Perception) check sees the fingers.

      On the island, someone who was lying down is now sitting. Go to [[28. The king’s offer]].
    `,
  },
  offer: {
    chapter: KING,
    title: '28. The king’s offer',
    text: prose`
      > He is thin, and tall, and almost alive. There is skin on his hands, new as a child’s, and gold where there isn’t skin yet. He scoops up some water, drinks, and holds out the cup to you across the dark. “Forgive the state of the house,” says King Osmund. “I am told I have been unwell.”

      He doesn’t attack first. He has manners, and he hasn’t talked to anyone in nine hundred years. As long as he talks, the group can **walk**: each good answer gives them time to move one person to a mirror. If they do it openly, he smiles and lets them. He doesn’t remember what the mirrors do. He will.

      ## What he offers
      - To each of them, what they want most, and he guesses well: a well that never dries, a sky with all its stars, the name of a lost mother. He can pay. It would even be true.
      - To the town, a deal: one well stays, forever. One. In return, someone has to come down every year and pour for him.
      - “I dug those channels with my own hands. I was twenty. Did they tell you that? They drank for nine hundred years. I am only asking for it back.”

      ## Answers that hurt
      - The notes on the presents he never opened. He asks to hear them again.
      - Evelyn’s name. “She was fond of me,” he says, and for the first time looks up at the disc.
      - A cup of the rainwater. He drinks it, and closes his eyes. **His first turn in the fight is lost.**

      ## No bargain
      If somebody accepts, let the others hear it, and let them have time to say something. The king doesn’t cheat. He simply doesn’t know how to stop drinking, and any well he promises will be dry in a year.

      When they refuse, or when somebody touches a mirror, he puts the cup down with care. “Then I will have to have you too.” Go to [[The fight with Osmund]].
    `,
  },
  fight: {
    chapter: KING,
    title: 'The fight with Osmund',
    text: prose`
      [[King Osmund]] on his island. Two [[Zombie|zombies]] get up from the mud in the second round, and two more in the fourth. In the dark, he gets back everything he loses. It isn’t meant to be won with swords alone. It is meant to be won with the sun.

      ## Lighting the disc
      Three things, in any order:
      - **The rim.** Somebody next to the disc puts the [[Rim of the Sun Disc]] in place, with an action. It jumps out of their hands and closes by itself.
      - **The road mirror.** One action, DC 13 Dexterity or Intelligence, turns it to the north shore or to the south shore.
      - **The shore mirror.** The same, toward the disc. Whoever solved [[18. The hall of hours]] has advantage on all of this.

      > The light crosses the cave once, twice, and strikes the gold. For a moment it is noon, in a place where it had never been noon. The disc sings. The king covers his face with his new hands, and for the first time in nine hundred years he has a shadow.

      From then on he doesn’t heal, loses his resistances, and can’t leave the island.

      ## How he fights
      - He starts with Thirst, on as many as he can. Then he goes for whoever carries the rim. He doesn’t chase people into the mud: he sends the zombies.
      - He understands the mirrors in the second round. From then on he spends his legendary actions on Breath of Dust, which turns one of them away. There are two shores. If he spoils one, use the other. [[High Noon]] can take the place of any of them.
      - With less than 40 hit points he stops being polite, and drinks the ring of water around the island. It is dry by the next turn, and anyone can walk across.

      ## Help from above
      Once each, when things go badly:
      - Rhea and Duncan come running down the stairs and take on two zombies.
      - Joseph, at the top of the stairs, shouts where the king is about to look: advantage on one saving throw.
      - The beam trembles, almost dies, and holds. Up there, somebody fell asleep on his feet with a tray in his hands, in exactly the right place.

      ## Winning and losing
      In the light, at 0 hit points, he doesn’t burn. He sits on the edge of the bed. “Is it evening?” he asks. Let somebody answer. Then he sets.

      If the group falls, they wake up at the door of the pyramid, carried by Rhea’s people. The Grandmother is dry. The king is on his feet, and walking to Sevenwells. The mirrors are outside, and so is the sun. They have until nightfall, and one more idea. Go to [[The water comes back]].
    `,
  },
  home: {
    chapter: KING,
    title: 'The water comes back',
    text: prose`
      > First, nothing. Then a drop. Then somewhere behind the wall a sound like a crowd coming home, and one after the other the six dry channels cough, spit out nine hundred years of dust, and run. The mud goes dark. The boats turn a little, as if they were waking up. You have about two minutes to find the stairs.

      In the king’s jar there is a [[Decanter of Endless Water]]. It was what he drank from as a young man, when he dug. In the stranded boat, a chest with 600 gp, a greater [[Potion of Healing]], and a [[Ring of Water Walking]] that would have been useful yesterday.

      ## Outside
      It is evening. Sixty people are standing on the dunes with pans on their arms, and nobody wants to be the first to put theirs down. **Noah** is woken up, congratulated, and never finds out what for.

      **Joseph Sinclair** asks for a cup of water. He takes one sip. He waits. Then he puts it on the ground, still half full, and laughs until he has to sit down.

      ## In Sevenwells
      - The Grandmother is the first to fill. The Talker is the last, and it has a lot to say.
      - **Jasper** fills a cup to the brim for each of them. His hand shakes. He has never done it before. He won’t do it again.
      - **Conrad Tate** opens the twelfth wall of his house and makes a door in it. His barrels belong to the town now. He keeps the books, and he is happy.
      - **Rhea’s** people stay. She crosses out the last line in the book called “To pay back,” and doesn’t know what to do with her hands. Talia needs a deputy.

      ## The eighth
      In the middle of the party Duchess leaves, walks a hundred steps into the sand, and lies down. She won’t get up. Talia knows about camels, and fetches a shovel. At six feet, the sand is wet.

      The town gives the group the [[Deed to the Eighth Well]], and lets them choose its name. The town will also have to change its own. Nobody is in a hurry.
    `,
  },
  after: {
    chapter: KING,
    title: 'If the campaign goes on',
    text: prose`
      The desert is large, and now it has water. Some threads to pull:

      - **A country wakes up.** With the lake full, grass grows on the roofs of Tessaru. Three towns say that it is theirs. The only one with a deed is a shopkeeper who has been dead for nine hundred years, if he hasn’t closed yet.
      - **The other customers.** Conrad wasn’t the only one to order from Vance. In his notebook there are four more names, four more tombs, and four things that were hanging over somebody like a lid.
      - **The sphinx on holiday.** Minerva has read everything twice. She turns up at the Last Shade, takes up the whole yard, and wants to see the sea. She needs an escort, or rather, the sea does.
      - **The night teacher.** The lamp from the library has moved into the school. The children have never read so well. One of them never seems to be at home at night.
      - **Whoever taught him.** Osmund learned how not to die from someone. On the back of the disc, where only the bed could see it, there is a name. It isn’t in the language of Tessaru, and it was written last.

      ## Sun and shade
      Whoever carries [[High Noon]] notices that it is never completely dark around them. Whoever held the rim when it closed sometimes knows, without looking, where the sun is. At midnight it is under their feet, and going the right way.

      ## The last page
      If this is the end, end at the well. Ask each player what their character drinks to. Then put a cup in the middle of the table for the king, who dug it, and ask who drinks that one.
    `,
  },
} satisfies Readonly<Record<string, PageText>>;

export type PageId = keyof typeof PAGES;

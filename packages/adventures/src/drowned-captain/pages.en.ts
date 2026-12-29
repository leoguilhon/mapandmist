import type { PageText } from '../in-each-language.js';
import { prose } from '../prose.js';

const BEFORE = 'Before you play';
const INN = '1. The Crooked Octopus';
const CAVE = '2. The green lamp';
const SHIPS = '3. The Stubborn Mule';
const ISLAND = '4. The island on no chart';
const TOWN = '5. The drowned town';
const CAVERN = '6. The Tithe';

export const PAGES = {
  story: {
    chapter: BEFORE,
    title: 'The story in one page',
    text: prose`
      Forty years ago the pirate **Balthazar Blacktide** was dying of a cough. He took a tenth of every cargo he met, so he named his ship **The Tithe**, and he thought that death could be paid the same way. In a ruin on an island that is on no chart he found something that listens: **the Deep**. It has no face and never speaks. It answers with tides. The bargain was simple: thirty lives, given on the water, and he would never die.

      He drugged the rum of his own crew. His first mate, the harpooner **Hester Hale**, didn’t drink. She threw her harpoon through him and into the mainmast, tied the line to her wrist, and held on while the ship went down. The count came out short, so he only got half of his bargain: he couldn’t die and he couldn’t live. He hung on that mast at the bottom of the sea for forty years, awake.

      Nine months ago a diver looking for gold pulled the harpoon out.

      The Deep gave the captain ten new moons to pay in full: **thirty living people in his hold when the tide turns**. Every month The Tithe rises in the fog and takes a boat with all hands. Nobody in the port of **Gullhaven** dares to fish or trade any more. Last night he took the Fair Promise, the ninth. He has twenty-nine. The tenth new moon is in twenty-eight days.

      ## The road of the heroes
      - They meet at the inn on the pier and save the only sailor who came back.
      - They find out who lights the green lamp that chooses the ships.
      - They sail after a living pirate who has the captain’s map.
      - They find the island, and the pearls that let people breathe under water.
      - They go down to a drowned town and ask a dead woman for her harpoon.
      - They board The Tithe on the night of the new moon.
    `,
  },
  running: {
    chapter: BEFORE,
    title: 'Running the campaign',
    text: prose`
      It is made for **four characters, from 1st to 5th level**, and takes seven to ten sessions. Each chapter has one map, and the trips between them are told in a page or two.

      ## Getting ready
      - Under **Characters** there are four ready to play, all of them made for this story. Each person picks one when they join, or brings their own.
      - Under **Maps** are the six maps, with the creatures and the treasure in place. The fog covers what hasn’t been explored: reveal each part when the group gets there. Some creatures and things are hidden, such as what waits under the pier: reveal them when they show themselves.
      - Whoever stands beside something can take it, and the coins with it. Chests show what is inside when somebody opens them.
      - The numbered pins open these pages. Only you can see them.

      ## Going up a level
      Don’t count experience points. Everyone goes up a level:
      - when they set out for the smugglers’ cave (2nd);
      - when they leave it knowing who lit the lamp (3rd);
      - when they leave the island with the pearls (4th);
      - when they are given the harpoon (5th).

      ## More or fewer people
      - With three, take one common creature out of each fight, and give Captain Blacktide 100 hit points.
      - With five, add one, and give the captain 150 hit points. There are six pearls.

      ## Resting and time
      Each chapter has room for one long rest, usually on board, and one or two short ones. The new moon only arrives when the story needs it to. If the group is taking it easy, let someone count the days out loud at breakfast.
    `,
  },
  people: {
    chapter: BEFORE,
    title: 'Who is who',
    text: prose`
      ## In Gullhaven
      - **Josephine Byrne**, landlady of the Crooked Octopus. One leg, loud laugh, no patience. The shark that took the other leg hangs over her fire. “It’s still in there,” she says, and pats it.
      - **Percival Norton**, harbourmaster. A thin man with a big book. He writes everything down because it stops his hands from shaking.
      - **Charlotte Marsh**, sixty, captain of the Stubborn Mule. Nine months in port with a hold full of onions. She talks to her ship and scolds it.
      - **George Garner**, cook of the Fair Promise. He is alive because he fits in a pickle barrel.
      - **Silas Finch**, ship chandler. Friendly, helpful, and wearing new boots in a town where nobody has sold anything since spring.

      ## At sea
      - **Anne Redmond**, captain of the Laughing Shark. A living pirate and proud of it. She robs people; she doesn’t drown them.
      - **Old Warwick**, seventy, castaway. He was the second person who refused to drink.
      - **Naomi**, eldest of the lizardfolk of the lagoon. She thinks Warwick is a large child who isn’t very bright, and she is fond of him.
      - **Samuel** and **Adela**, merfolk of Lower Haven: a messenger who was caught in a net, and the elder who sent him.
      - **Uriah the Tidecaller**, priest of the sahuagin. He thinks that the Deep loves him.

      ## On board The Tithe
      - **Captain Blacktide**. Polite, tired, and completely without shame. He calls people “hands” and means it as a number.
      - **The Purser**, who counts. He was a cheat when he was alive, and has had to be exact ever since.
      - **Hester Hale**, first mate, who is somewhere else. She is still holding the line.
    `,
  },
  sea: {
    chapter: BEFORE,
    title: 'The rules of the sea',
    text: prose`
      Most of what matters fits on this page. Tell the players the first part as soon as somebody in town would know it.

      ## What the drowned can do
      - They can only take people who are **on the water**: on a ship, on a pier, in a boat. Whoever has dry land under their feet is safe. They stop at the last plank and wait.
      - The count must be exact: thirty, not twenty-nine and not thirty-one. That is why they come back for a single man.
      - Those who are taken stay alive in the hold until the tenth new moon. **Nobody is dead yet.**

      ## Swimming
      - Without a swimming speed, each foot costs two. In rough water, Strength (Athletics) DC 10 to get anywhere.
      - A character in heavy armor makes that check with disadvantage.
      - Anyone can hold their breath for 1 minute plus 1 for each point of Constitution modifier, at least half a minute. After that they have as many rounds as that modifier, at least one, before they drop to 0 hit points.

      ## Fighting under water
      - With a [[Breath Pearl]] under the tongue, everyone breathes, talks, and swims as fast as they walk. **They fight hand to hand as they do on land.**
      - Without a swimming speed, attacks in melee have disadvantage, except with a dagger, javelin, shortsword, spear, or trident.
      - Ranged weapons only reach their normal range, and have disadvantage unless they are crossbows, nets, or something thrown like a javelin.
      - Everyone has resistance to fire damage. Lightning does what it always does.
      - Forget about height. Play it flat, and let people describe the swimming.
    `,
  },
  inn: {
    chapter: INN,
    title: '1. A night at the Crooked Octopus',
    text: prose`
      > The inn stands with one foot on the quay and the other in the sea. The floor creaks like a deck. Over the fire hangs a stuffed shark as long as a table, with a very satisfied look. There are thirty sailors in the room and not one of them is drinking to anything. “Sit,” says the landlady, stamping over on a wooden leg. “You’re the first people to walk **into** this town since spring. Soup’s hot. Don’t ask what’s in it.”

      Josephine puts strangers together at the middle table so that she only has to walk once. Let each player say what theirs looks like and why they came to a port where no ship sails.

      ## Things that can happen
      - A sailor bets 2 gp that nobody can put a hand in the shark’s mouth and leave it there while he tells a story. Wisdom save DC 10. The shark does nothing. The story is very good.
      - [[Commoner|Charlotte Marsh]] is losing at cards to herself. She asks if anyone wants to buy onions. She has four tons.
      - [[Spy|Silas Finch]] buys the group a round and asks, very kindly, where they are staying and for how long.
      - [[Commoner|Percival Norton]] comes in, goes to the slate behind the counter, and wipes off a name: Fair Promise, four hands. Everyone takes off their hats.

      If anyone asks about the slate, the room answers in pieces. Use [[What they say at the bar]].

      When the talk slows down, there is a crash under the floor, and then a scream of pure rage from the kitchen. “My POT!” Josephine comes out with a ladle. “They’ve got my pot! **Ten gold** and your beds for whoever gets it back!” Go on to [[2. Something under the pier]].
    `,
  },
  bar: {
    chapter: INN,
    title: 'What they say at the bar',
    text: prose`
      Anyone who asks around, or puts a mug in front of the right person, hears one of these.

      - “Nine boats in nine months. Always on the new moon, always in fog. No wreck, no bodies, not a plank.”
      - “It’s The Tithe. My father saw her in his time. Ten strokes on her flag, one crossed out. She went down forty years ago, so don’t tell me what I saw.”
      - “Blacktide always took a tenth. My grandmother said he was the only honest thief on the coast. Then one year he took everything.”
      - “They don’t come ashore. Old Brandon ran up the beach and they stood in the surf and looked at him. He sells hats now. Inland.”
      - “There was a light. Up on the cliff, the evening before. Green, like a cat’s eye. My wife says I was drunk. I was, but it was green.”
      - “Ask who’s doing well. Go on. Look at people’s feet.”

      All of it is true. The last one comes from a cobbler, who hasn’t sold a pair of boots since spring and has noticed that Silas Finch wears new ones.

      ## If they talk to Silas now
      He sells rope, tar, and lamp oil, and is sorry for everyone. Wisdom (Insight) DC 13: he asks how many people are on each ship, and he isn’t curious about anything else. He leaves early, “before the fog”. Tonight there is no reason to expect any.
    `,
  },
  crabs: {
    chapter: INN,
    title: '2. Something under the pier',
    text: prose`
      > The steps go down to a strip of wet stones that smells of weed and old rope. Lobster pots lie about like a town after an earthquake. One of the shapes among them is wearing a big iron cooking pot, and it is walking away.

      Four [[Giant Crab|giant crabs]]. Reveal the beach when the group goes down the steps. They came for the kitchen scraps, and one of them has found the perfect house.

      ## The fight
      It is the first one, so keep it light. A crab grabs an ankle and pulls toward the water. When two are down, the others leave sideways.

      - The crab with the pot has AC 19, can’t see where it is going, and gongs when it is hit. Two people can lift the pot off with a DC 12 Strength check.
      - A bucket of fish from the kitchen makes them forget everybody for a round. Josephine throws it from the window if someone shouts for it.
      - The nets on the stones hold a crab until it cuts itself out, which takes its whole turn.

      ## What else is there
      - Under an upturned boat there is a barrel lid with FAIR PROMISE on it, and it is still dry on one side. Wreckage always washes up. From these nine ships there has never been any, until now.
      - Wisdom (Perception) DC 12: the beach has gone quiet. No gulls, no waves. The end of the pier has disappeared.

      > The fog doesn’t roll in. It is simply there, as if it had always been, and out in the middle of it something wooden is knocking against the pier: slow, patient, three times.

      Go on to [[3. A barrel in the fog]].
    `,
  },
  barrel: {
    chapter: INN,
    title: '3. A barrel in the fog',
    text: prose`
      > A big barrel bumps against the last post of the pier. It smells of vinegar. When you touch it, a voice inside says: “Occupied!”

      Reveal the barrel. In it are ninety pickled cucumbers and [[Commoner|George Garner]], cook of the Fair Promise. He went in when the fog came, and he has been in there since last night. He is polite, green, and stiff as a board: he can’t walk.

      Give the group one minute with him. Then something wet takes hold of the pier.

      > A hand comes over the edge, then an arm in a rotten sleeve. The man who climbs up has weed in his beard and water running out of his mouth. He doesn’t look at your weapons. He looks at the barrel, and says, like a clerk: “Thirty. We have twenty-nine.”

      Three of the drowned, who fight like [[Zombie|zombies]]. Reveal them one by one, one each round.

      ## The fight
      They only want George. They walk past anyone who isn’t in the way, and strike whoever holds them back. Once two of them reach the barrel, they start to roll it off the pier.

      - **They stop at the edge of the planks.** If George reaches the stones of the quay, they stand in a row, count him once more, and let themselves fall backward into the water. Don’t explain it. Let the players try.
      - The barrel rolls: an action and a DC 10 Strength (Athletics) check move it 30 feet. It goes through zombies very well: 2d6 damage and they fall prone.
      - They can lie to the count. If someone else gets in the barrel, the drowned take that person instead, and are very confused in the middle of the bay.

      ## If it goes badly
      The drowned don’t kill. They carry people to the water, and Josephine arrives with a boathook and all her customers. If they take George, he comes back up an hour later: he floats too well. What matters is what he saw.

      Under the tongue of each of them is a [[Tithe Coin]]. Reveal the one on the pier.
    `,
  },
  council: {
    chapter: INN,
    title: 'The empty chair',
    text: prose`
      George gets a blanket, a brandy, and the chair by the fire. He tells it well, because he has been practising in the barrel.

      > “We saw a green light on the cliff, so the captain said: good, that’s the harbour. It wasn’t. Then the fog. Then a ship alongside, with no sound at all, and a gentleman in a fine coat who wished us good evening. They didn’t kill anyone. They **counted** us. And he said to a thin one with an abacus: ‘Is that thirty?’ And the thin one said: ‘Twenty-nine, sir. There’s one in the pickles.’”

      ## What the room makes of it
      - The crews are alive, or were last night. George heard people singing below, badly, to annoy the gentleman.
      - They can’t come ashore. That is why he is still here.
      - Someone lights that lamp, and it isn’t the dead. The dead don’t climb cliffs.

      Percival Norton opens his book. In twenty-eight days there will be another new moon, the tenth, and seven boats still lie in the harbour. He offers **100 gp now**, out of the harbour money, and 400 more if the ships can sail again. Charlotte Marsh says that whoever finds her someone to follow can have the Mule, with her on it, and the onions.

      One chair at the big table stays empty. Josephine notices it first. “Where’s Finch?” He left by the back door when George said the word lamp.

      ## Where to now
      - Silas Finch’s shop is locked and has been cleared out in a hurry. In the grate is half a tide table with the low waters underlined.
      - A boy saw him take the cliff path with a sack.
      - George knows the bearing of the green light exactly. Cooks look out of small windows a lot.

      Everyone goes up to **2nd level** when they set out. Go on to [[The cliff path]].
    `,
  },
  cliff: {
    chapter: CAVE,
    title: 'The cliff path',
    text: prose`
      > Above the town the wind has bent every bush toward the land, as if they were all leaving. The path is narrow, white with gull droppings, and trodden a good deal more than a path to nowhere should be.

      It is an hour on foot. There is no map: tell it, and ask each player what theirs does on the way.

      ## The lamp
      At the highest point stands an iron frame, big enough for a ship’s lantern. There is green wax on it and fresh oil under it. From here you can see every ship in the harbour, and read their names.

      - Wisdom (Survival) DC 11: boots with new soles, coming and going. They leave the path at a gorse bush.
      - Behind the bush is a hole in the ground with a ladder, and out of it comes a long, low, cheerful whistle. It is the wind in the cave below. People in town say it is a ghost. Silas started that.

      ## Two ways in
      - **Down the ladder.** It ends in the big hall, close to the fire: quick and quiet, but there are people sitting there. Dexterity (Stealth) DC 12, with advantage while the wind whistles. Put the group’s tokens at the foot of the ladder.
      - **By sea.** Charlotte lends a rowboat. The mouth can only be passed at low water, and the oars make noise. Start on the west side of the map.

      ## A third person on the path
      A goat-girl called Tina sells cheese to the smugglers. For a silver piece she tells how many there are (seven, “and Mister Finch, who doesn’t pay”), and that there is “a fish man” in the pool who cries at night. She wants him let out. She will hold the ladder, or call down that the customs are coming, whichever is funnier.
    `,
  },
  mouth: {
    chapter: CAVE,
    title: '4. The mouth of the cave',
    text: prose`
      > The sea goes into the cliff through a crack, breathes in, breathes out, and whistles. Inside there is a landing with two boats, a fire, and the smell of fried fish. Someone is losing at dice and saying so.

      Three [[Bandit|bandits]] at the fire: Marion, her brother, and a man they call Benson. They aren’t cruel. They unload boxes for money and have been told not to ask about the lamp.

      ## Ways through
      - **Quietly.** The north wall is in shadow as far as the store. Dexterity (Stealth) DC 13 past the fire.
      - **Loudly.** One of them runs over the bridge to warn the store unless somebody stops him. The bridge is two planks and wet: Dexterity DC 11 for anyone who runs on it, or they are in the channel, which pulls toward the pool.
      - **With words.** They believe the drowned are only a story. A [[Tithe Coin]] on the table changes that at once: Charisma (Persuasion) DC 11, and they leave with one of the boats. Marion says what she knows: Silas is in his office, behind the store, “packing his boots”.

      If the fight goes against them, they jump in the water and swim out. If the group loses, they wake up tied in the low room south of the landing. See [[How the tide comes in]].

      ## The low room
      Fish hang there to dry, and somebody hung there too long. The bones by the wall wear a diver’s belt, and one ankle is chained. His name was **Lawrence**, and he wanted more money for keeping quiet. In the belt is [[The Diver’s Notebook]], in waxed cloth. It is the most important thing in the cave: reveal it when they search him.
    `,
  },
  tide: {
    chapter: CAVE,
    title: 'How the tide comes in',
    text: prose`
      The cave is only dry for a while, and this is what makes it exciting. Put six coins on the table and take one away each time:

      - the group searches a room thoroughly, or rests for a few minutes;
      - a fight ends;
      - somebody fails at something that takes time.

      ## What each coin does
      - **Four left:** the crack at the mouth is under water. Nobody rows out any more.
      - **Three left:** the low room is knee-deep. The bridge is afloat on one side.
      - **Two left:** the big hall is ankle-deep and the fire goes out with a hiss. Everything there is difficult terrain. The octopus can leave its pool, and does.
      - **One left:** waist-deep in the hall and the low room. Whoever is chained there has to hold their breath.
      - **None:** only the store, the office, and the ladder are above water. The sea stays for five hours. Then it goes out again as if nothing had happened.

      > The whistle of the cave changes. It was a tune, and now it is one long note, getting higher.

      ## If they are prisoners
      They wake up with three coins left and their things in the hall above. The chain has a lock (Dexterity with thieves’ tools DC 13), the ring in the wall is rusty (Strength DC 15, two people can try together), and Lawrence’s knife is still under his bones. It is a bad place to be, but it isn’t the end.

      Say the number of coins out loud whenever it changes. It is no fun as a secret.
    `,
  },
  store: {
    chapter: CAVE,
    title: '5. The dry store',
    text: prose`
      > Up three steps the cave is dry and almost cosy. There are beds, a table, a candle in a bottle. And there are boxes to the ceiling, far too many, from far too many places.

      Two [[Bandit|bandits]] and a [[Thug|thug]] called **Bridget**, who guards the door to the office. If the noise at the fire was loud, they have turned the table over and wait behind it: half cover for them.

      ## The fight
      Bridget fights at the door and doesn’t leave it. The bandits throw things from the shelves: mostly crockery, once by mistake a lamp. When Bridget falls, or is talked round, the rest give up.

      - **Bridget’s brother was on the Fair Promise.** She doesn’t know that it was taken: Silas told her the ship had sailed. Anyone who says its name sees her face change. Charisma (Persuasion) DC 10, and she opens the door herself and holds it for them.
      - The barrels are lamp oil. Fire here is a very bad idea, which can be somebody’s plan: 3d6 fire damage to everyone near them, Dexterity save DC 12 for half.

      ## What is in the boxes
      Smuggled lace, tea, and wine. But also things that nobody smuggles: a child’s drum, wedding shoes, a ship’s bell, a box of letters. Each has a small number painted on it, from one to nine. Those are things from the ships. They washed up on the beach of the cave, one crate after each new moon, like a tip.

      - The potions are in the medicine box, under one of the beds: reveal it to whoever searches.
      - The wine can be sold for 50 gp. The letters should go home. Percival will cry.
    `,
  },
  pool: {
    chapter: CAVE,
    title: '6. The octopus pool',
    text: prose`
      > Behind a grating of iron bars the channel ends in a wide, dark pool. A net hangs in the shallows, and there is somebody in it: a thin young man with a fish’s tail, whose skin has gone dull. He puts a finger to his lips. Then he points down.

      **[[Merfolk|Samuel]]** is a messenger from the merfolk. He came to ask the harbour for help and swam into Silas’s net. Silas keeps him because he might be worth something, and keeps a [[Giant Octopus|giant octopus]] because it is cheaper than a guard.

      ## The octopus
      It is asleep on the bottom and it is not in a hurry. It wakes up if someone goes into the water noisily (Stealth DC 12), cuts the net without holding it (Dexterity DC 12), or bleeds.

      - It loves fish. The bucket on the ledge holds enough for one meal, and a full octopus lets people work for ten rounds.
      - It grabs one person and takes them down. Anyone who does 10 damage to it in one blow makes it let go.
      - At half its hit points it fills the pool with ink and goes out through the bars, thinner than anyone thought possible.
      - The bars are old: Strength DC 15, or a key that hangs in the office.

      ## What Samuel knows
      He speaks Aquan and a careful, bookish Common.

      - Nine months ago the current brought his people a dead woman with a rope on her wrist and a harpoon at the end of it. They buried her in white coral, as one of their own, for she looked like someone who had finished a hard job.
      - Soon after that the sahuagin came and took the town, **Lower Haven**. Their priest wants what is in that grave and can’t get near it.
      - No breather of air can go down there. “Except with the pearls. But they are on the island of the four shells, and that is on no chart.”

      If they free him, he gives them his word that his people will help, and swims home ahead of them.
    `,
  },
  office: {
    chapter: CAVE,
    title: '7. The office of Silas Finch',
    text: prose`
      > Three green lamps burn in a room with a good carpet. Behind the desk a man in splendid boots is trying to close a chest by sitting on it. “Ah,” says Silas Finch. “Customers.”

      **[[Spy|Silas]]** and one [[Bandit|bandit]], who would rather not. Silas talks for as long as he can, and moves toward the passage to the pool while he does.

      ## The fight
      He fights only if he is cornered: a crossbow, then the desk between him and everyone, then the passage. If the octopus is awake, it isn’t his friend. When he has 10 hit points or fewer he drops everything and says the magic words: “I can tell you where it’s **buried**!”

      ## What he tells
      He tells the truth, because it is all he has left to sell.

      - He sent Lawrence down for gold. Lawrence came back white as paper and spoke of a man on a mast. A week later The Tithe came to the cave. A gentleman stepped out of the water and offered work: a lamp, once a month, on the cliff, pointing at a ship with a good crew.
      - “I thought: they’re going to take someone. At least I’ll know who.” He waits for somebody to agree with him.
      - The captain can’t be killed. A whole crew tried. You cut him and he **runs out like water** and comes back the next night. “Only that iron ever held him. And I sold... no. I **lost** that.”
      - Blacktide buried his treasure on an island, and his logbook with it. He wrote everything down. If there is a way to undo his bargain, it is in there. Silas found the map among the captain’s old things and sold it to **Anne Redmond**, of the Laughing Shark. She sailed yesterday.

      ## Afterward
      The chest and the [[Silas Finch’s Ledger|ledger]] are evidence enough for any judge. The town wants to throw him off the pier; Josephine wants him to wash dishes until he dies. Let the group say what they think.

      Someone should take a [[Green Lamp]]. A lamp that calls The Tithe may be useful to other people too.

      Everyone goes up to **3rd level**. Go on to [[Onions and canvas]].
    `,
  },
  aboard: {
    chapter: SHIPS,
    title: 'Onions and canvas',
    text: prose`
      > The Stubborn Mule leaves Gullhaven in the morning, and the whole town stands on the quay to watch, because it has forgotten what that looks like. “Don’t you dare,” says Charlotte Marsh to the ship, quietly. The Mule creaks, thinks about it, and goes.

      Anne Redmond is two days ahead, but she stops to rob people. Charlotte has a crew of six, all of them older than they say. She gives every character a job. Let the players choose:

      - **Helm.** Dexterity or Wisdom, to feel what the ship is about to refuse.
      - **Sails.** Strength (Athletics) or Dexterity (Acrobatics), up where it moves most.
      - **Lookout.** Wisdom (Perception), and the best stories.
      - **Galley.** Anything they can justify. The ingredients are onions.

      ## Three days at sea
      Play one scene a day, and let a different person decide each one. DC 12; a failure costs something but never stops the trip.

      - **The becalmed boat.** A fishing boat without wind, with two brothers who aren’t speaking to each other. They saw red sails go south-west yesterday. They will only tell it through a third person.
      - **The squall.** Everybody has the job of their life for ten minutes. For each failure, something goes overboard: a sail, a barrel, someone’s hat, someone. Getting a person back takes a rope and a DC 12 Strength (Athletics) check.
      - **The song.** At night a voice sings under the keel, forty years out of fashion. The old sailors go below and shut the hatch. It is one of the drowned, walking on the bottom, going the same way. If somebody sings back, it stops, listens to the end, and leaves them a [[Tithe Coin]] on the rudder.

      On the third evening the lookout sees red sails. Go on to [[Red sails]].
    `,
  },
  chase: {
    chapter: SHIPS,
    title: 'Red sails',
    text: prose`
      > The Laughing Shark is long, red, and beautiful, and she is much faster than you are. On her stern somebody has painted a mouth with far too many teeth. A small figure in a big hat looks at you through a spyglass, and waves.

      The Mule can’t catch her, so somebody has to have an idea. Ask for a plan, and then for **three checks** from three different people. DC 13, and 10 for something clever. Use whatever ability fits what they describe.

      ## Some ideas, if they need one
      - **Look like prey.** Loose sails, a listing deck, barrels overboard. Anne turns round by herself. Deception, Performance, or carpenter’s tools.
      - **Use the shallows.** The Mule is flat as a tray and can cross the sandbank that Anne has to sail around. Wisdom (Survival) or navigator’s tools.
      - **Light the green lamp.** Every pirate on this coast has heard about it. Anne Redmond stops dead, puts out all her lights, and is in a terrible mood when she finds out.
      - **Send an invitation.** A bottle, a flag, a rude song about her hat. She is very proud of the hat.

      ## How it goes
      - **Two or three successes:** the group chooses the moment. The two ships come together on their terms: they act first in the first round, or they can talk before anyone draws a sword.
      - **One:** the hooks fly from both sides at once. Nobody has the advantage.
      - **None:** Anne chooses. The first volley breaks the Mule’s rail: each character makes a DC 12 Dexterity save or takes 1d10 damage from splinters.

      Whatever happens, they end up rail to rail. Open the map and go on to [[8. Side by side]].
    `,
  },
  boarding: {
    chapter: SHIPS,
    title: '8. Side by side',
    text: prose`
      > The hooks bite into the rail. The planks come down with a bang. Between the two ships the sea jumps up and down like a dog that wants to play, and there are fins in it. “Good evening, Mule!” calls a voice from under an enormous hat. “What are we carrying?” Charlotte Marsh draws herself up. “ONIONS,” she roars, and it sounds like a threat.

      **[[Bandit Captain|Anne Redmond]]**, four [[Bandit|bandits]], and a [[Thug|thug]] with a hook. The old sailors of the Mule keep the rest of her crew busy: don’t roll for them, but describe one of them each round.

      ## The fight
      Anne’s people come over the planks in twos. She waits on her own deck, looks for the best fighter, and asks for their name before she attacks. She is having a wonderful time.

      - **Planks.** Whoever stands on one and takes 5 damage or more makes a DC 10 Dexterity save or falls. In the water there are sharks: 2d6 damage at the end of each turn, and a DC 11 Strength (Athletics) check to climb a rope.
      - **Hooks.** Cut one of the three ropes with an action, and the ships begin to turn. With two cut, the planks fall.
      - **Onions.** They are everywhere on the Mule. Whoever runs there makes a DC 10 Dexterity check or falls prone. The Mule’s crew has got used to it.
      - **Ballista.** One action to turn it, one to shoot: +5 to hit, 2d10 damage. Or it can bring down a sail on top of everyone under it.

      ## How it ends
      Anne surrenders at 20 hit points, or when most of her crew is down: she likes her ship better than her pride. If the group is losing, she stops too, and locks them in her cabin until somebody makes her a good offer. That is a prison with the map in it.

      **Or nobody fights at all.** She hates the captain more than they do: he took her sister’s ship in the fourth month. Charisma (Persuasion) DC 14, or 10 for whoever shows her the [[Silas Finch’s Ledger|ledger]], where the ship is written down with its price.

      Go on to [[9. Anne Redmond’s cabin]].
    `,
  },
  cabin: {
    chapter: SHIPS,
    title: '9. Anne Redmond’s cabin',
    text: prose`
      > A red carpet, a real bed, a table with maps under four different daggers. On the wall hangs a small painting of two girls in the same enormous hat.

      Anne pours for everybody, enemies included. The chest at the back holds her share of the season, and the [[Blacktide’s Map|map]] is on top. If they fought her, she takes defeat well and the loss of the money less well.

      ## What she knows
      - She has been to the island twice. She has dug five holes at the cross and found sand, sand, water, a crab, and sand.
      - “It says: where the shadow drinks. There’s a rock like a tooth. I waited for its shadow to touch the lagoon and dug there. Nothing!” Intelligence (Investigation) DC 13, or a player who thinks about it: when the sun goes home is evening. In the evening the shadow falls to the east, away from the lagoon. **So the map is drawn upside down**, or the water it drinks from isn’t the lagoon.
      - There are people with scales on the island. They threw her back into the sea, quite politely, both times.
      - There are harpies on the wreck to the north. She lost a cook to them. “A bad cook. But still.”

      ## What she wants
      Her sister **Rose** back, and the captain at the bottom of the sea for good. If the group treats her decently, she promises to be near **Tooth Rock** on the night of the new moon with the Laughing Shark, and she will be. Pirates remember dates.

      ## If they took her ship
      Charlotte won’t have two ships. Anne’s crew can be put ashore on the next beach with water and onions, or locked in the hold, or simply let go for their word. All three work.

      From here it is one night to the island. Go on to [[10. The beach]].
    `,
  },
  beach: {
    chapter: ISLAND,
    title: '10. The beach',
    text: prose`
      > In the morning there is an island where the chart shows only water. White sand, palms, a lagoon behind the trees as blue as a painted plate. On the rocks to the north lies half a ship. And somebody on it is singing, and it is the most beautiful thing you have ever heard.

      The Mule stays outside the reef. The group rows in and lands on the west beach. Two [[Harpy|harpies]] have a nest in the wreck: reveal them when the first one sings.

      ## The fight
      One sings and the other waits on the rocks for whoever comes. Those who fail against the song walk through deep water to get there.

      - Wax, wool, or bread in the ears works. A friend who holds on works better: a grapple, or a rope around the waist.
      - Loud noise helps: a whistle, a drum, Thunderwave, or singing worse. Whoever drowns out the song with an action gives everyone near them advantage on the save.
      - When one harpy falls, the other flies off to the cliffs, swearing in Common.

      In the nest are a silver whistle, 45 gp in small coins, and the cook’s hat of the Laughing Shark. Reveal them when someone climbs up.

      ## Where the beach leads
      - A path goes east through the trees to the lagoon. It is swept, and at every turn there is a shell on a stick.
      - Wisdom (Survival) DC 12: bare feet with claws, large and small. And one pair of boots, very old, with odd soles.
      - Wisdom (Perception) DC 13: they have been watched since they landed. Something in the bushes sighed when they fell for the harpies.

      A yellow-green head comes out of the leaves, looks at them for a long time, and says in very old-fashioned Common: “You may now follow me, avast.” Go on to [[11. The people of the lagoon]].
    `,
  },
  lizards: {
    chapter: ISLAND,
    title: '11. The people of the lagoon',
    text: prose`
      > Three round huts, a fire, fish drying in rows by size. A dozen lizardfolk stop what they are doing. The eldest is sitting on a ship’s figurehead as if it were a throne, and has painted its eyes shut. “The last ones dug holes,” she says. “Are you people who dig holes?”

      **[[Lizardfolk|Naomi]]** and her people learned Common from a castaway, forty years ago, and he was a sailor. They think that “avast” means “please”.

      They aren’t enemies unless the group makes them so. There are more of them than there are tokens on the map, and in a fight they don’t kill: they carry the losers to the beach and point at the sea.

      ## What they want
      They guard the ruin in the north-east because a thing got out of it once. Forty years ago a man in a fine coat asked it a question, and since then the tide in the lagoon has been wrong. They let nobody in. To change that, the group can do one of these:

      - **Fill in the holes.** All five. It is an hour of work in the sun and it moves them deeply.
      - **Win at the plank.** Two people, one plank over the lagoon, two wet sacks. Strength (Athletics) or Dexterity (Acrobatics) against +4, best of three. The loser is cheered more than the winner.
      - **Tell the truth.** About the captain, the ships, the harpoon. Charisma (Persuasion) DC 13, or 10 if Samuel sent them.
      - **Ask Warwick to speak for them.** See [[12. Old Warwick]]. Naomi lets him have what he wants, so that he won’t cry.

      ## What the children sing
      While the elders talk, the small ones jump over a rope. Read it slowly and repeat it if asked. It opens the ruin.

      > “Pink wakes up and white stands tall, violet runs home, grey sleeps small. Blow them right and drink the sea, blow them wrong and it drinks thee!”

      Naomi warns them about the water in the middle. “It has an inhabitant. It is not a talker.”
    `,
  },
  wick: {
    chapter: ISLAND,
    title: '12. Old Warwick',
    text: prose`
      > Beside a hut that leans on a palm tree, a very old man is cooking a very small fish. The rock behind him is covered with scratches in neat rows of seven. He looks up. “Is it Thursday?” he asks, and his voice breaks in the middle.

      **[[Commoner|Warwick]]** was thirty and a cabin steward when he smelled something wrong in the rum. He told the first mate. She told him to be ready with a boat. The captain found out and left him here two days before the end, with a knife and a biscuit. He still has the knife.

      Give him time. He wants to know who is king, whether they still make that plum cake, and if Hester got away.

      ## What he knows
      - **What the captain did**, and with whom. He carried the lamp when Blacktide went to the house of the shells. “He asked, and the water went up. He asked again, and it went down. He shook hands with it. With the **water**.”
      - **Hester Hale.** The best harpooner on the coast. She said grace over her food and swore at the weather. If someone tells him how she was found, he is silent for a long time. “Holding on. Well, she would be.”
      - **Tooth Rock.** The ship went down there, and under the rock is a cave as big as a church. You can only get in at the lowest water: on the night of the new moon.
      - **The pearls.** They are in the ruin. The people of the lagoon used to dive with them, before.

      ## What he gives
      A grey woollen scarf, much mended. She threw it to him when they put him ashore. “Give her that. Tell her that I was ready with the boat.” It matters in [[19. The harpooner’s grave]]: write it down for whoever takes it.

      Does he want to go home? He is terrified of it. If the players ask him properly, he comes, and Naomi packs him a lunch.
    `,
  },
  dig: {
    chapter: ISLAND,
    title: '13. Where the shadow drinks',
    text: prose`
      > In a clearing stands a pointed rock, like a tooth. On the side of the lagoon somebody has dug five holes, each one angrier than the last.

      Nobody has to dig here to go on, but it would be a pity not to. Let the players work on it with [[Blacktide’s Map]].

      ## The riddle
      The captain drew north at the bottom, and laughed about it for years: Warwick remembers that he couldn’t read a map without turning it. With the map the right way up, the evening shadow of the tooth ends exactly on a **flat stone with a hollow in it**, on the far side of the rock from all the holes. When it rains, the hollow fills up. That is where the shadow drinks.

      - If nobody gets it, sit down with them until evening. The shadow crosses the stone, and the last light shines in the hollow like water.
      - Two hours of digging, or a DC 13 Strength check to do it in one.

      ## Who is under it
      Pirates don’t like to leave witnesses. Four [[Skeleton|skeletons]] in rags climb out of the sand on all sides when the spade hits wood. Reveal them together. They were the four who dug the hole.

      - They fight without anger, and they stand between the chest and the path.
      - They obeyed the captain when he was alive, and nobody has given them another order. Whoever says in a loud voice that the watch is over, with a DC 14 Charisma (Intimidation or Persuasion) check, sees two of them stop, salute, and lie down.

      ## The chest
      Reveal it. It holds 900 gp in old gold, [[Jewels in a Sock|a sock]], and the [[Log of The Tithe]]. Let somebody read the last page aloud. It gives them the bargain, the number, and the only person he was ever afraid of.

      Intelligence (Religion or Arcana) DC 12: it was a debt, and a debt that can’t be paid is broken. **If there aren’t thirty in the hold when the tenth new moon passes, he has nothing to pay with.**
    `,
  },
  shells: {
    chapter: ISLAND,
    title: '14. The house of the four shells',
    text: prose`
      > It has no roof, and maybe never had one. Four stone shells as big as wheels stand in the corners, and in the middle there is a round pool, so dark that it seems to look back. The whole house hums, very low, like someone who is thinking.

      The shells are of different stone: **white** in the north-west, **pink** in the north-east, **grey** in the south-east, **violet** in the south-west. Each has a hole to blow into, worn smooth.

      ## The puzzle
      They call the four parts of the tide. In the right order, the pool empties, and there is a step down to a niche in the east wall. The order is in the song of [[11. The people of the lagoon]]:

      - **pink**, the rising tide, which wakes up;
      - **white**, high water, which stands tall;
      - **violet**, the ebb, which runs home;
      - **grey**, low water, which sleeps.

      Blowing a shell takes an action. With the first three right, the water is already moving. With all four, it goes down with a sigh, and what lives in it goes down too, through a crack, looking offended.

      ## If they get it wrong
      A fist of water comes out of the pool. Everyone in the house makes a DC 13 Strength save, or takes 2d6 bludgeoning damage and is thrown against the wall. After the **second** mistake, the [[Chuul|chuul]] comes to see who is making that noise. Reveal it.

      It is a hard fight for this level, and nobody has to win it. It doesn’t leave the house. It drags whoever it catches toward the pool. Someone can go on blowing while the others keep it busy, and that is the best way to play this scene.

      ## The niche
      In a bowl of black stone lie six [[Breath Pearl|breath pearls]]. When someone picks up the first one, they all hear something: a very large, very patient silence, which has noticed them. That is the Deep. Nothing happens. If somebody laughs, write down who.

      Everyone goes up to **4th level** when they leave the island. Go on to [[Going down]].
    `,
  },
  descent: {
    chapter: TOWN,
    title: 'Going down',
    text: prose`
      > “Forty feet,” says Charlotte, and pulls up the lead. “I’ve been over this spot a hundred times. I never knew that there was a **town**.” She looks at the pearl in your hand. “And you put that in your mouth. Has anybody washed it?”

      Lower Haven was the first port on this coast. It sank in one night, three hundred years ago, and the merfolk moved in: the rent was good. It is half a day from the island, and Tooth Rock is half a day further on. Samuel knows the way. Without him, Warwick or Naomi does.

      ## The first breath
      Give each player this moment. The body doesn’t believe in the pearl. Ask what theirs does: do they jump, are they pushed, do they try it first in a bucket?

      - It feels like breathing cold soup. After a minute they forget it.
      - Voices go far and sound close. Whispering is impossible, and so is sneaking up on someone while wearing armor that rattles: disadvantage, as always.
      - Repeat the rules for fighting from [[The rules of the sea]]. With the pearl, almost nothing changes.

      ## On the way down
      Choose one, or let them choose what they look at.

      - **A wreck with a garden.** Someone has planted anemones in all the portholes. Seven old sea horses, tied to the rail, wait for riders.
      - **The bell.** It rings with the current, with no rhythm at all. Samuel says that his people used to set it right every morning. Nobody has for nine months.
      - **Marks on the sand.** Many webbed feet, always in fours, always round and round. Wisdom (Survival) DC 12: a patrol, which has just gone by. The group has a little time.

      Open the map. They arrive from the west, in front of the reef.
    `,
  },
  reef: {
    chapter: TOWN,
    title: '15. The reef gate',
    text: prose`
      > Two walls of coral, orange and violet, taller than houses, leave a gap in the middle as wide as a street. Beyond it there are roofs. In the gap three shadows turn in a circle, slowly, like someone walking up and down outside a door.

      A [[Hunter Shark|hunter shark]] and two [[Reef Shark|reef sharks]]. The sahuagin have trained them to stay at the gate and to eat what comes through it.

      ## Ways through
      - **Fight.** The big one goes for whoever is bleeding. The small ones stay near it. When the big one is hurt badly, all three lose interest in their job.
      - **Feed them.** They are fed every evening, by a sahuagin with a rattle. A sack of fish and any rattling noise will do: Wisdom (Animal Handling) DC 12.
      - **Go around.** In the north there is a forest of kelp. It is slow and full of eyes. Dexterity (Stealth) DC 12 for the group: let everyone roll, and half of them have to make it.
      - **Go below.** To the south the ground ends in a trench. Along its edge there is a ledge. Nobody bothers them there. But halfway along, each of them feels that someone is walking beside them in the dark, on the side where there is no ground. Wisdom save DC 12, or they begin the next fight frightened, for one round.

      ## A friend
      If they set Samuel free, he waits behind the first wall with a net bag. In it are two [[Potion of Healing|potions of healing]] and a sea cucumber, which is a present. He whispers, which carries for a hundred yards.

      From here they can see the square and the town hall north of it, where there is still light in the window. Reveal both. Go on to [[16. The square]].
    `,
  },
  square: {
    chapter: TOWN,
    title: '16. The square',
    text: prose`
      > The square is paved and swept by the current. Statues of forgotten mayors stand around it with crabs on their hats. In the middle hangs a great bronze bell in a ring of stone, and it speaks whenever it likes. Under it four figures with spears and too many teeth are throwing bones, and cheating.

      Four [[Sahuagin|sahuagin]]. They watch the door of the town hall, where the merfolk have shut themselves in. They aren’t expecting anybody from behind.

      ## The fight
      The smell of blood makes them wild, and they forget about each other. At two left, one swims for the temple to give the alarm. If it gets there, the temple is ready.

      - **The bell.** Whoever strikes it with an action makes everyone within 20 feet deaf and dizzy: a DC 13 Constitution save, or disadvantage on attacks until the end of their next turn. Friends who have been warned can cover their ears.
      - **The merfolk.** On the second round, a window of the town hall opens and a [[Merfolk|merfolk]] with a kitchen spear shouts something heroic. Two of them join in if the group is doing well. They haven’t won a fight in nine months.
      - The broken walls give cover, and there is always another way around a house without a roof.

      ## Without a fight
      - The four are bored and owe each other money. Someone who speaks their language, or gestures well, can start a quarrel: Charisma (Deception) DC 14, and two of them go off to ask the priest who is right.
      - The big shells on the roofs can be rolled down on them: Dexterity save DC 12, 3d6 damage.

      Once the square is free, somebody inside pulls away a cupboard, and then another one. Go on to [[17. The people who stayed]].
    `,
  },
  hall: {
    chapter: TOWN,
    title: '17. The people who stayed',
    text: prose`
      > Twenty merfolk live in a room made for a town council. Children sleep in giant shells. Someone has drawn the days on the wall and then stopped. An old woman with a silver tail floats up to you and looks at your legs, one after the other. “Two each,” she says. “How do you **decide**?”

      **[[Merfolk|Adela]]**, the elder, governs with a spoon in her hand. This is a place to rest: a long rest here is safe if the square is free.

      ## What she tells
      - The current brought **the woman with the line** in autumn. “We don’t have a word for what she was. She was dead and she was busy.” They made her the best grave they knew.
      - The priest **Uriah** says that the Deep is owed a debt, and that the iron could break the bargain. He wants to throw it into the trench. But nobody with hate in them can cross the white coral: they see her, and they go away weeping.
      - He has a hole in the floor of his temple, and it goes down all the way. He feeds it. “First with fish.” She doesn’t go on.
      - Adela’s own people won’t take the harpoon. It isn’t theirs. “But one could ask her.”

      ## What they can offer
      - Four merfolk who will fight if somebody goes first. In the temple they hold off the [[Sahuagin|sahuagin]] on one side: take one of them out of the fight.
      - The way in through the back. The south door of the temple is behind the kelp, and the priest never looks there, because it is beneath him.
      - The [[Conch of Lower Haven|conch]] of the town, if they bring it back from the temple. Its voice reaches every one of her people, wherever they are. They will come when they hear it, **once**, on any night, to any place in the sea.

      The grave is behind the temple, and the only path to it goes past the south door. Uriah has to be dealt with, or fooled, to get there.
    `,
  },
  temple: {
    chapter: TOWN,
    title: '18. The tidecaller’s temple',
    text: prose`
      > Eight columns, green banners, and a floor as clean as a plate. In the middle there is a round hole, and green light comes out of it, rising and falling, as if something down there were asleep. A tall figure with a crown of fins stands before it with open arms. “It has noticed you,” he says. “It told me so. It tells me everything.” It never told him anything.

      **[[Uriah the Tidecaller]]** and two [[Sahuagin|sahuagin]]. It is the great fight of the chapter.

      ## The fight
      Uriah stays near the hole and uses the tide to push people toward it. His guards protect his sides. When he is at half strength he whistles, and a [[Reef Shark|reef shark]] comes up out of the hole.

      - **The hole.** Whoever is pushed into it makes a DC 12 Dexterity save to grab the edge. Those who fall come back up at the end of their next turn, 2d6 cold damage poorer and unable to say what they saw.
      - **The columns** are cracked. Strength DC 15, or 15 damage, brings one down: 3d6 damage to whoever is under it, Dexterity save DC 13 for half.
      - **The banners** can be pulled down over someone’s head, which is as good as a net.

      Uriah doesn’t surrender. If he is about to lose, he turns to the hole and shouts for help. The green light goes out. He has just enough time to understand.

      ## Without him
      A lie can work as well: that the grave is empty, that the captain is calling, that the Deep has changed its mind. Charisma (Deception) DC 15, with advantage for whoever shows a [[Tithe Coin]]. He takes his guards and swims off to Tooth Rock, very proud. He will be back in a day, and he will be furious.

      ## The chest
      It holds 320 gp in pierced coins, a [[Ring of Swimming]], and the [[Conch of Lower Haven|conch]].

      When the last sahuagin leaves, someone in the square sets the bell right. It strikes the hour for the first time in nine months. It is wrong by twenty minutes, and nobody minds.
    `,
  },
  grave: {
    chapter: TOWN,
    title: '19. The harpooner’s grave',
    text: prose`
      > White coral grows in a ring here, so thick that it seems to be snowing upward. In the middle there is a plain slab. A woman is sitting on it with her back to you. She has short grey hair and shoulders like a door. A rope runs from her wrist into the stone. She doesn’t turn round. “Who’s holding the line?” she asks.

      **Hester Hale** is a [[Ghost|ghost]], and she isn’t an enemy. Reveal her. For forty years she has had one thought, and she is afraid of what happens if she lets go of it. If someone attacks her or tries to pull out the harpoon by force, she uses her Horrifying Visage once, and everyone who fails finds themselves outside the ring.

      ## Talking to her
      She doesn’t know that the harpoon has been taken out. Somebody has to tell her. This is the hardest part, and it needs no roll.

      Then she asks what they want it for. Listen to the players. If they say something true, that is enough. If you want a roll, it is Charisma (Persuasion) **DC 15**, or **DC 10** with one of these:

      - Warwick’s scarf, and what he said about the boat;
      - the names of the people in the hold, or some of them;
      - somebody who admits that they are afraid.

      If it fails, she shakes her head and asks something harder: what did you ever hold on to? Whoever answers gets a second chance. It always works in the end; what changes is how much it costs them.

      > She unties the knot, slowly, because she tied it well. She holds out the end of the rope. “It isn’t the iron that keeps him there,” she says. “It never was. It’s that somebody doesn’t let go.”

      ## What they get
      The [[Hester’s Harpoon|harpoon]]: reveal it. Read them what it does to the captain: **a hit with it pins him; pinned, he can’t heal, slip away, or come back; and he pulls it out more easily if nobody is holding the line.** Whoever takes it has to promise. Ask for the promise aloud.

      Everyone goes up to **5th level**. Hester stays where she is. She is only going to sit for a while with her hands empty.
    `,
  },
  moon: {
    chapter: CAVERN,
    title: 'The night of the new moon',
    text: prose`
      > There is no moon, and the stars look as if they had been put out one by one. The sea has gone down lower than anyone has ever seen it. Around Tooth Rock the reef stands dry, dripping, and in the foot of the rock there is an opening, as tall as a mast. It breathes out fog.

      The group has a day to prepare, on board the Mule or in Lower Haven. Ask everyone who they have on their side. Each friend is worth something tonight.

      ## Who comes
      - **Charlotte and the *Mule*** wait outside. They can take on forty people. Thirty, with the onions.
      - **Anne Redmond**, if they parted as friends. She lights the green lamp a mile away, and some of the drowned walk off to look for a ship that isn’t there: **take two zombies off the deck.**
      - **The merfolk**, with the [[Conch of Lower Haven|conch]]. They keep the two merrows in the black water busy, and pull anyone who falls in out again.
      - **Warwick**, who wants to row the boat. He has been ready with it for forty years.

      ## Two ways to win
      Say both aloud, if the players have found them out:

      - **Pin the captain** with the harpoon and finish him before he pulls it out.
      - **Spoil the count.** If there aren’t thirty people in the hold when the tide turns, the debt can’t be paid, and he becomes a man of ninety with a bad cough. He has twenty-nine, so he only needs one of the heroes. Get the others out, and even all of them won’t do.

      They can do one, the other, or both at once. The best plans split up the work without splitting up the group for long.

      ## How long they have
      From the moment they enter, the water rises. It is enough for the beach, the hold, and the deck, and one short rest if they hide well in a wreck. When someone wants a second one, the bell of the ship starts to ring. Go on to [[20. The drowned cavern]].
    `,
  },
  cavern: {
    chapter: CAVERN,
    title: '20. The drowned cavern',
    text: prose`
      > It is as big as a church and as quiet as one. Green lanterns hang in the fog. On a beach of black stones lie ships, one on top of the other, and you know their names from the slate in the inn. And behind them, in water without a single wave, lies The Tithe. She is much bigger than you thought. She is moving up and down a little. Like breathing.

      The boat lands on the beach in the west. Three of the drowned, who fight like [[Zombie|zombies]], are carrying boxes from the wrecks and setting them down again. They only notice people who come close, run, or carry a light that isn’t green.

      ## The beach
      - **The wrecks** offer cover all the way to the gangway. Dexterity (Stealth) DC 12, with advantage behind a [[Green Lamp]].
      - Wading with the drowned works as well, for those who can stop looking alive: arms down, mouth open, no talking. Charisma (Performance) DC 12. Play it out at the table.
      - In the northern wreck, the Fair Promise, George’s galley is untouched. Two [[Potion of Healing|potions of healing]] are in the flour. Reveal them if George told them where to look, or if they search.

      ## Two ways aboard
      - **The gangway** at the stern. It creaks. It leads to the high deck by the wheel.
      - **The holes in the hull**, for those who swim. In the black water live two [[Merrow|merrows]] who are paid in leftovers. They pull people off the ropes, one from each side. A gift of real food (George’s flour won’t do) buys a minute. On the other side, one crawls straight into the hold.

      ## The bell
      If there is a loud fight on the beach, the ship’s bell strikes once. The captain knows that he has guests, and he is glad. He is only one short. He will wait for them on his deck, with good manners.

      Reveal the deck when they are on the gangway, and the drawing of the hold below when someone goes down. Go on to [[21. The hold]] or [[22. The captain’s deck]].
    `,
  },
  hold: {
    chapter: CAVERN,
    title: '21. The hold',
    text: prose`
      > Somebody is singing in here, badly, on purpose. Behind a row of bars people sit on straw mats, pale and ragged and very much alive. On this side, at a small table with a candle, sits a thin man without lips. He pushes a bead across his abacus. He looks at you, and pushes four more.

      The **Purser** is a [[Wight|wight]] with three of the drowned, who fight like [[Zombie|zombies]]. Behind the bars are **twenty-nine people** from nine boats. They have been given water, ship’s biscuit, and no explanations. The token of each group stands for many.

      ## The fight
      The Purser protects his table before himself. He is very precise, and hits whoever has just been healed, “so that it comes out even”.

      - **He can’t leave a wrong sum alone.** Whoever knocks over the abacus, blows out the candle, or shouts numbers while he counts (an action, no roll the first time; after that Charisma (Deception) DC 13) makes him lose his turn. He puts the beads back and starts again.
      - The prisoners help as they can: a leg through the bars, a mat over a head. Once each round, give someone advantage.
      - The bars have a lock: the key hangs from his belt, thieves’ tools need DC 15, and a good crowbar needs a DC 17 Strength check.

      ## Without a fight
      He was a cheat once, and he misses it. Tell him that the captain has always kept back a share, or remind him that he was on the list of thirty himself, forty years ago, as number seventeen. Charisma (Persuasion) DC 15. He closes his book, puts the key on the table, and goes to look at the sea.

      ## Getting them out
      Twenty-nine people need **four rounds** to go up the ladder and over the gangway if the way is free, and somebody has to show them. Rose, Anne’s sister, takes charge of one half. The cook’s mates want to know if George is all right. In a corner Bridget’s brother has been teaching everybody a song with thirty verses.

      ## The tithe
      In the bow lies what he has collected: 2,200 gp, a [[Decanter of Endless Water]], [[Bracers of Defense]], a [[Javelin of Lightning]], and [[Nine Ships’ Worth|the valuables of nine crews]].
    `,
  },
  deck: {
    chapter: CAVERN,
    title: '22. The captain’s deck',
    text: prose`
      > The deck is wet and as clean as weed can be. At the wheel, with his back to you, stands a tall man in a coat that was once very good. Water runs out of its sleeves and doesn’t stop. In the mainmast in front of him there is an old, deep hole. “I used to look at that,” he says. “I could look at nothing else, you see. For forty years.” He turns round, and smiles as one smiles at guests. “I only need one of you, really.”

      **[[Captain Blacktide]]** talks before he fights. He has been alone with his crew for a long while, and they don’t say much. Reveal him.

      ## What he offers
      - **Work.** He needs people who can walk on land. Silas was a disappointment.
      - **A trade.** One of them walks down to the hold of their own free will, and the rest may row home and never see him again. He would keep his word. He doesn’t mention what happens to the thirty.
      - **Never dying.** He says it like someone selling a house that he wants to be rid of.

      ## What he doesn’t know
      - That Hester let go of the rope of her own accord. He thinks the harpoon is lost. When he sees it, he takes a step back. It is the first step back in his life. **For the first round he has disadvantage on attacks against whoever holds it.**
      - That Warwick is alive. If he is there and says good evening, the captain forgets what he was going to say.
      - That the hold is empty, if it is. The Purser doesn’t dare tell him.

      Let them talk as long as it is good. Then he straightens his cuffs. Go on to [[The fight with Captain Blacktide]].
    `,
  },
  fight: {
    chapter: CAVERN,
    title: 'The fight with Captain Blacktide',
    text: prose`
      Three of the drowned are on deck with him, and act at the end of the round. Everything he can do is in his stat block: [[Captain Blacktide]].

      ## How he fights
      - He begins near the wheel and enjoys himself. He uses the **Black Tide** as soon as three people stand close together, and it washes people down the steps.
      - Every time he is surrounded he **slips away** through the planks and comes up somewhere else: behind the caster, on the hatch, at the rail.
      - He heals while he isn’t pinned. The players should see it: the wounds close like water. Say so, clearly, in the first round.
      - At half his hit points he calls for all hands. Any of the drowned who are still in the hold come up the ladder.

      ## The harpoon
      - Any hit with it pins him, thrown or held. If it misses, the line brings it back into the hand: it costs a bonus action.
      - Pinned, he can only fight what comes close, and uses his **Undertow** to drag people to him. On his turn he tries to pull the iron out if he is losing.
      - **Whoever holds the line** gives him disadvantage on that. He knows it too, and goes for them with everything he has. If they fall, someone else has to pick up the rope. Let that be a moment.

      ## The deck
      - The holes lead to the hold: 1d6 damage and half a turn to climb back.
      - The ballista still works: two actions, +5 to hit, 2d10 damage.
      - A sail can be cut loose: Dexterity save DC 13 or he is under it and blind until his next turn.
      - If the prisoners all get off the ship during the fight, the tide turns without them: his coat goes grey and his hair white. He loses **Made of the Sea**, **Slip Away**, and the **Black Tide**, and looks at his hands.

      ## The end
      > The water runs out of him, and this time nothing comes back. For a moment there is only an old man holding on to a mast. “Hale,” he says. “Is that you?” The rope goes tight. Somebody pulls it, three times, from very far down: all well. Then it is just a rope.

      ## If they lose
      He doesn’t kill anyone. They wake up behind the bars, among twenty-nine people who know the ship well by now, with an hour to go until the tide turns. The captain is in high spirits. The Purser is trying to explain to him that it is too many now, and that this won’t do either. The key is where it always is. The harpoon is on the captain’s table, and he sits there and can’t take his eyes off it.
    `,
  },
  home: {
    chapter: CAVERN,
    title: 'Back in harbour',
    text: prose`
      The Tithe breaks up as the sea comes back in: first the sails, then the green lights, then the rest, like someone who may finally sit down. There is just enough time for everyone to get into the boats.

      > Gullhaven sees them at dawn. Not one ship: a red one, a fat one, and behind them everything that floats, full of people. Nobody cheers at first. On the quay Percival Norton has opened his book, and he is reading out names, very quietly. After every one, somebody out on the water shouts back: “**Here!**”

      Twenty-nine times. Let it take a moment. Then the noise begins.

      ## What happens to everyone
      - **Josephine** takes the slate off the wall and cooks with it. Twenty-nine people who have eaten ship’s biscuit for months get soup. It is George’s recipe. There are pickles in it.
      - **Percival** pays the 400 gp, and then asks if somebody could hold his book for a minute.
      - **Charlotte** has sold her onions. All of them, to Josephine. She doesn’t know what to do with herself.
      - **Anne Redmond** and Rose are gone before anyone thinks of the reward on their heads. On the pier is a very large hat, for whoever fought best.
      - **Warwick** gets the chair by the fire. It is a Thursday. Somebody has baked a plum cake.
      - **The harpoon.** The merfolk would hang it over their door; Josephine would hang it over the fire, next to the shark. Or it stays with the one who promised. At the next low tide there is a white branch of coral at the end of the pier, where no coral grows.

      ## The last question
      Whoever held the line at the end hears it once more, half asleep, that night: “Who’s holding it now?” Ask that player what the character says.
    `,
  },
  after: {
    chapter: CAVERN,
    title: 'If the campaign goes on',
    text: prose`
      The characters are heroes of 5th level, and there is a port full of people who owe them a favour.

      - **The Deep is still there.** It was cheated twice in the same bargain and didn’t get angry. It only remembers names. One of the players laughed in the house of the shells.
      - **The hole in the temple** goes on, and something has begun to push things **up** through it: a button, a shoe, a letter from last week, addressed to one of the characters.
      - **The thirtieth voice.** Percival read twenty-nine names on the quay. He is a careful man, and he counted the answers too. There were thirty.
      - **The other partners.** The captain’s log names two more captains who asked for the way to the house of the shells. One of them is an admiral now, and in excellent health.
      - **A ship.** The Mule needs a new captain: Charlotte wants to plant something that isn’t onions. She will only sell to people whom the ship likes.
      - **Mountains instead.** Dry land has its problems too. Far inland, a mountain that has slept for thirty years is smoking. It is “The Dragon of Mount Ash”, another ready campaign. It starts at 1st level, so double the number of enemies and give Emberwing company.
    `,
  },
} satisfies Readonly<Record<string, PageText>>;

export type PageId = keyof typeof PAGES;

import type { PageText } from '../in-each-language.js';
import { prose } from '../prose.js';

const BEFORE = 'Before you play';
const VILLAGE = '1. The night of the last log';
const STONES = '2. The stones and the owlbear';
const RAVINE = '3. The ravine of webs';
const COURT = '4. The drowned court';
const HOUSE = '5. The house of Mother Briar';
const TREE = '6. The heart of the wood';

export const PAGES = {
  story: {
    chapter: BEFORE,
    title: 'The story in one page',
    text: prose`
      A very long time ago, a small and hungry hag knocked at the edge of the **Oldwood**. The oldest tree in it, an oak that everybody calls the **Grandfather**, let her in. He asked for three promises, and the lady of the elven court had them carved in stone: take only what a hand has given, harm no guest who has eaten your bread, answer to the name you came with.

      She has kept every word, and that is the trouble. **Mother Briar** has never stolen anything. She sells: a supper, a bed, the way out of the wood. The price is always years. Two hundred years ago she asked the elves, very politely, to promise that they would leave their doors open on midsummer night. They promised. Then she talked the river into coming.

      Last spring **Clara**, the daughter of a woodcutter, was lost in the wood for three days. Her father, **Garrick Thorne**, met a kind old woman who offered to help. She gave him a black thorn as long as a sword and asked him to hammer it into the oldest tree he could find. He did. A hand gave it, so she could take it: the eight hundred years of the Grandfather have been dripping into her jars ever since. The paths go where she likes. The trees walk.

      But the tree is pushing the thorn out, and only a hand of the same blood can drive it the last inch. Mother Briar has sent for Clara. When the heart of the Grandfather stops, the whole wood will be hers, and it has already begun to walk toward the valley.

      ## The road of the heroes
      - They defend the village of **Last Stump** on the night the trees come for Clara.
      - They find a way through a circle of stones, past an owlbear in pain.
      - They cross the ravine of the spiders over the bridges of the elves.
      - They learn the old name of the hag at a court that drowned and is still dancing.
      - They sit down to supper with Mother Briar, or come in through the pantry.
      - They pull the thorn out of the heart of the oldest tree.
    `,
  },
  running: {
    chapter: BEFORE,
    title: 'Running the campaign',
    text: prose`
      It is made for **four characters, from 1st to 5th level**, and takes seven to ten sessions. Each chapter has one map, and there is a page for each stretch of forest between them.

      ## Getting ready
      - Under **Characters** there are four ready to play, all of them made for this story. Each person picks one when they join, or brings their own.
      - Under **Maps** are the six maps, with the creatures and the treasure in place. The fog covers what hasn’t been explored: reveal each part when the group gets there. Whoever stands beside something can take it, and the coins with it. The group opens the chests it reaches and sees at once what is inside. What is on somebody or put away is hidden: reveal it when they find it.
      - Some creatures are hidden too. Each page says when to reveal them.
      - The numbered pins open these pages. Only you can see them.

      ## Going up a level
      Don’t count experience points. Everyone goes up a level:
      - when they leave the village (2nd);
      - when the stones let them through (3rd);
      - when they leave the ravine (4th);
      - when they leave the drowned court (5th).

      ## More or fewer people
      - With three, take one common creature out of each fight. Mother Briar has 100 hit points and one root fewer.
      - With five, add one. Mother Briar has 150 hit points and one root more.

      ## Cunning before strength
      Mother Briar is too much for anyone who walks up and hits her. The group wins with what it learned on the way: her three promises, her name, how the thorn went in, and what the horn does. If the players have forgotten one, let their characters remember.

      ## Resting
      Each chapter is about one day: a short rest in the middle and a long one at the end. There is a safe place in each of them, and its page says which.
    `,
  },
  people: {
    chapter: BEFORE,
    title: 'Who is who',
    text: prose`
      ## In Last Stump
      - **Audrey Crawford**, innkeeper of the Blunt Axe. Sixty, round, and unhurried. She feeds people first and asks questions afterwards. She has knitted since the spring and can’t say why.
      - **Garrick Thorne**, master of the woodcutters. The strongest man in the valley, and he has not slept since April. He knows what he did. He hasn’t told anyone.
      - **Clara**, his daughter, twenty years old. Funny, stubborn, a good climber. Since she was lost she hums under her breath, very slowly, and doesn’t notice.
      - **Young Ned**, who was twenty-two last week and is seventy now. He still climbs onto tables, and it hurts.

      ## In the Oldwood
      - **Barnaby**, a woodcutter up a pine. He believes he has been there for an hour.
      - **Lucian**, an elf on watch at the high platform. He is waiting to be relieved, and he is two hundred years late for supper.
      - **Tess**, who went for firewood in the summer, and a **peddler** who sells to anybody.
      - **Lady Evangeline**, who gave the last ball of the elven court and hasn’t let it end.
      - **Laurel**, the dryad of the Grandfather. She said no to Mother Briar.
      - **The Grandfather**, the oldest tree. He sleeps, and the whole wood listens to him breathe.

      ## In the house with the smoke
      - **Mother Briar**, a hag. Clean apron, good manners, beautiful handwriting. She is proud of never having broken a promise. She was once called **Ivy**, and would rather nobody knew.
      - **Sable**, her cat. He doesn’t talk. He nods.
    `,
  },
  forest: {
    chapter: BEFORE,
    title: 'How the Oldwood behaves',
    text: prose`
      The Oldwood isn’t evil. It is asleep, and somebody else is giving the orders. Use these rules on every road.

      ## The paths
      Paths move when nobody is looking. A path with something along it stays where it is: a thread, a row of lanterns, a person who watches. That is what Audrey’s [[Ball of Red Wool|red wool]] is for. If the players say that they are leaving it behind them, make a note. It matters at the end.

      ## The time
      A day in there may be an hour outside, or a week. Use it for strangeness, never as a punishment: when the group comes out, it has been as long as the story needs.

      ## The years
      Whoever eats at the table of Mother Briar pays **sixteen years for each spoonful**. The years only change how someone looks and how the knees sound; no number on the sheet changes. They sit in a jar with the person’s name, and go back to the owner when the lid is opened.

      ## The fire and the axe
      Fire frightens the wood, and it remembers who lit it. A campfire on bare ground is fine. A burning tree brings 1d4 [[Awakened Shrub|awakened shrubs]] before the next hour is over, with wet moss and bad intentions.

      ## The heartbeat
      > You feel it in the soles of your feet before you hear it: one beat, low and very far down. You wait for the next one. It takes its time.

      It is the Grandfather. In the village there is one beat for every breath. Tell the players each time it gets slower: at the stones, two breaths; at the ravine, five; at the court, ten. Nobody has to be told what happens if it stops.
    `,
  },
  feast: {
    chapter: VILLAGE,
    title: '1. The feast of the last log',
    text: prose`
      > The road ends at a palisade, and tonight its gate stands wide open. Inside there is a bonfire as tall as a house, two long tables, and the smell of onion pie. A log lies on trestles in the middle of it all, decorated with ribbons like a bride. A round woman puts a mug into your hand before you have said a word. “Strangers! On **Log Night**! That’s good luck. Sit. Eat. Then we’ll put you to work.”

      Once a year Last Stump saws the last log of the season, burns it, and leaves the gate open for whoever comes. The founders swore never to cut past the last stump. The forest never came past it either.

      Let each player say what theirs looks like, and why they are at the end of the road tonight.

      ## Things that can happen
      - **The big saw** takes two. Pairs race through a trunk: Strength (Athletics) against a +3 bonus, best of three. The winners get a wreath and the first slice of pie.
      - Children count each other out with a rhyme. Read it when somebody listens.
      - [[Commoner|Clara]] asks someone to dance. She is good, but always half a beat late, as if she were following other music.
      - [[Commoner|Garrick]] sits with his back to the forest. He is the master of the woodcutters and should start the saw. He says that his shoulder hurts.

      > “One for the hand that gives you, two for the bread you share, three for the name you came with, and out goes the fox from the lair!”

      ## The last log
      A stranger always has the first pull. When the group is ready, two of them take the saw.

      > The blade goes in, and the log bleeds. The sap runs down the trestles, thick and red. The fiddle stops. In the silence everyone hears it, from under the ground: one slow beat. Then another. The ribbons on the log are moving, and there is no wind.

      Somebody screams at the gate. Go on to [[2. The trees come]].
    `,
  },
  talk: {
    chapter: VILLAGE,
    title: 'What people say by the fire',
    text: prose`
      Anyone who asks around, or passes the onion pie, hears one of these.

      - “The last stump moved. I sat on it last autumn to eat my lunch, on this side of the brook. Now it’s on the other side. So where did we cut that log?”
      - “Barnaby went to look for his good axe two days ago. He’s not worried, he told me. He told me that two days ago.”
      - “Young Ned came back. Don’t stare when you see him. And don’t call him Old Ned, he cries.”
      - “Clara was lost for three days in spring. Garrick went in with a hammer and brought her back by dinner. A **hammer**. Who looks for his daughter with a hammer?”
      - “There’s smoke in the forest some evenings. A chimney, I’d say. Nobody lives in there. It smells of baking.”
      - “My grandmother knew the counting rhyme. So did hers. She said it isn’t for counting, it’s for remembering. She didn’t remember what.”

      All of it is true. The log was cut a hundred steps past the place where the last stump used to be. Nobody noticed, because the forest had moved.

      ## If someone asks about the rhyme
      Intelligence (History) or Charisma (Performance) DC 12: it is older than the village, and it has a tune that the elves used for oaths. It isn’t a game. It is a contract, and somebody has worn it smooth.
    `,
  },
  trees: {
    chapter: VILLAGE,
    title: '2. The trees come',
    text: prose`
      > Beyond the gate, where there was a field of stumps an hour ago, there is a forest. You can see it doing it: when a cloud covers the moon, it is thirty steps away. When the moon comes back, it is twenty.

      Reveal the four [[Awakened Shrub|awakened shrubs]]. Everyone in the village is running, and the children are under the tables.

      ## The fight, wave by wave
      - **First**, the shrubs rush in like dogs. They go for the torches and the bonfire and throw earth on them. They only scratch people who are in the way.
      - **In the second round**, a [[Briar Root|briar root]] breaks out of the ground beside the tables and grabs the sawyer. When it is cut down, or two rounds later, the other one comes up beside Clara. It holds her by the wrist, gently, and pulls toward the gate.
      - **In the fourth round**, the [[Awakened Tree|awakened tree]] arrives. It walks slowly and doesn’t look at anyone. It stops in the gate and starts to put down roots. If it is still there after three rounds, the gate will never close again.

      ## The village helps
      Once a round, a player chooses what the villagers do: throw torches at one plant (1d6 fire damage, no roll), pull someone out of a root (escape with advantage), or hold a rope.

      ## Getting rid of the tree
      - **Ropes.** Two people get a rope around it, and then everyone pulls: Strength (Athletics) DC 13, with advantage because of the villagers. Two successes and it falls outward.
      - **Fire.** At half of its hit points it turns around and leaves, smoking.
      - **The log.** It came for what is lying on the trestles. If someone drags the log to it, the tree lifts it like a child, stands still for a moment, and walks away. The rest goes with it.
      - **The gate** has stood open every Log Night for ninety years, and the hinges like it that way. Strength DC 15 to close it, with advantage for whoever thinks of the butter on the table.

      ## The letter
      > A piece of paper is tied to a branch, with string, in a neat bow. The handwriting is beautiful. “Dear Garrick, it is coming loose. Send me the hand that drove it in, or the one most like it, before the moon is new. Otherwise we shall all come to supper. Kind regards, M. B.”

      Garrick reads it, says nothing, and goes home. Clara watches him go. If the trees win, nobody is killed: they take the log, tear down the palisade, and leave the letter on the table.
    `,
  },
  ned: {
    chapter: VILLAGE,
    title: '3. Young Ned',
    text: prose`
      > An old man sits at the window with a blanket over his knees. His trousers are too short and his shirt is too wide. When he sees you he jumps to his feet, regrets it, and holds on to the table. “You went and fought them! I’d have been there. I’m the fastest runner in Last Stump. I **was**. On Tuesday.”

      [[Commoner|Ned]] went in at seven in the morning, twenty-two years old, to look for a straight ash for a handle. He came out at four in the afternoon. He is happy to tell it, because nobody else dares to ask.

      ## What he tells
      - The path went where it wanted, and it wanted to go to a house. It has a garden with not one weed in it, and smoke in the chimney.
      - A nice old lady had the table laid **for one**. She knew his name. The soup was the best he ever had. He ate three spoonfuls. Then he saw his hand.
      - “She never touched me. I asked if she was going to eat me, and she was **offended**. She said nobody who eats her bread comes to harm by her. She only charges.”
      - She wrote something on a label, tied it to a jar, and put it on a shelf with the others. There were a lot of others.
      - The cat walked him to the door. It nodded.

      ## What he can give
      [[Young Ned’s Lunch|His lunch]] is still on the table, in its cloth. He can’t bring himself to eat it. “Take it. If you have to sit down there, eat **this**.” It is good advice, and better than he knows: page [[21. Supper is ready]].

      ## What he asks
      That they bring back his jar. If they laugh at him, he laughs too, a moment late. If someone asks him what he would do with forty-eight years, he says that he had been meaning to talk to the girl who sells candles.
    `,
  },
  bench: {
    chapter: VILLAGE,
    title: '4. The hammer on the bench',
    text: prose`
      > The house of Garrick Thorne is the tidiest in the village. Every tool hangs on its own nail, with its shape drawn on the wall behind it. One shape is empty: a big hammer. Something heavy lies on the bench, under a cloth.

      Garrick is standing in front of the cold hearth. Clara is upstairs, or pretends to be. The door isn’t locked, and he doesn’t turn around.

      ## What there is to find
      - Under the cloth is [[Garrick’s Hammer]]. Reveal it. Intelligence (Nature) DC 12: the black splinters in the iron come from no tree in the valley.
      - A splinter held in the hand beats, in time with the sound from under the ground.
      - On the wall, in pencil, are Clara’s height on each birthday and **three lines** in April, one for each day she was gone.

      ## What he did
      He tells it to anyone who is kind, or who puts the hammer in front of him. Charisma (Persuasion) DC 13 if the group is neither.

      > “I’d have given anything. She said she never takes anything, dear, I only ask for a favour. A nail to be driven in. A black one, as long as my arm. I knew it was wrong with the first blow. The tree… it **breathed in**. I gave it nine more. And Clara was home by dinner.”

      ## What he knows
      - The tree has a hollow under its roots, big enough for a cart, and inside there is a heart. The nail is in it.
      - He couldn’t find the way again. He has tried eleven times.
      - The old woman could have done it herself, he thinks. She was strong. But she held the thorn out to him and **waited until he took it**.

      ## What to do with him
      He offers to go. He would be lost by noon: the paths know him. If the group makes him tell the village, there is shouting, and then Audrey puts a plate in front of him, and it is over. If the group keeps his secret, he owes them. Either way, someone should ask him to look after the **end of the red thread**. Go on to [[The girl on the path]].
    `,
  },
  dawn: {
    chapter: VILLAGE,
    title: 'The girl on the path',
    text: prose`
      The group gets a long rest. Then a door closes softly, just before the sun comes up.

      > There is mist in the field of stumps. A girl walks through it in her good boots, with a small bag over her shoulder. She doesn’t run. In front of her the trees are stepping aside, one after the other, like people who hold a door open.

      Clara has read the letter. She told the wood yes, out loud, from her window: she goes, and the village is left alone.

      ## The chase
      The path closes behind her. Everyone who follows makes three rolls, and may choose each time: Strength (Athletics) to break through, Dexterity (Acrobatics) to slip between, or Wisdom (Survival) to see where the path will be. DC 12.

      - **Two or three successes in the group’s best runner:** they reach her and can talk while walking.
      - **Fewer:** they see her turn around once and wave. She leaves her red scarf on a branch.

      ## If they reach her
      She isn’t under a spell. She is twenty, and she has done the sums: one person or sixty. Ever since the spring she has heard the tree, and it is **in pain**. She thinks she can help it. She doesn’t know that she is meant to hammer the thorn in deeper.

      Let the players win if they win: Charisma (Persuasion) DC 15, or a better plan than hers. Then she waits at the inn, and you leave her out of the last two maps. Otherwise the trees step between them, politely, and she is gone.

      ## What the village gives
      Audrey brings out what she has behind the counter. Reveal it on the map: four [[Potion of Healing|potions of healing]] and the [[Ball of Red Wool]]. “It was going to be a blanket. Tie one end to my door and don’t let go of the other. A path can’t wander off if it’s **tied down**.”

      The village promises 100 gp for Clara and has 60. **Everyone reaches 2nd level.** Go on to [[A path that changes its mind]].
    `,
  },
  thread: {
    chapter: STONES,
    title: 'A path that changes its mind',
    text: prose`
      > After ten steps you can’t see the field any more. After twenty you can’t hear it. The trunks are as wide as houses, and the light comes down green, as if through water. Behind you the red thread runs back between the ferns. It is the only straight thing in here.

      It takes a day to reach the stones, or it takes the same hour several times. Choose two or three of these.

      ## The stile
      A stile stands in the middle of the path, without a fence. Whoever walks **around** it comes out behind the group, ten steps back, and has to start again. Whoever climbs over it, with a polite word, goes on. After the third person has done it, somebody should ask who it was built for. ||The path only wanted to be asked.||

      ## The signpost
      It has five arms, and all of them say **LAST STUMP**. The moss on the post was scraped off by claws. Intelligence (Investigation) DC 12: under the paint of the lowest arm there is an older word, in Elvish: “court”. It points east.

      ## The wolves
      Three [[Wolf|wolves]] come trotting down the path toward the group, look at it, and run past on both sides. They are not hunting. They are leaving. Something large snaps a tree in the distance.

      ## The clearing for the night
      A bare patch with a ring of old ash: other people have slept here. If nobody keeps watch, in the morning the trees stand in a tight circle around the camp, close enough to touch, all of them **leaning in**. They do nothing. It takes an hour to squeeze out.

      ## Finding the way
      Whoever leads rolls Wisdom (Survival) DC 12. With the thread, a failure costs an hour. Without it, the group meets its own footprints, and everyone finds that one thing is missing from their pack: a spoon, a candle, a sock. Mother Briar didn’t take them. They were **dropped**, and nobody noticed.
    `,
  },
  pine: {
    chapter: STONES,
    title: '5. The man up the pine',
    text: prose`
      > A log lies across a stream, and someone has cut steps into it. On the other side a tall pine stands alone. A boot hangs down from its branches, with a foot in it. “Psst!” says the pine. “Is it gone?”

      It is [[Commoner|Barnaby]], who went to look for his good axe. He has been up there for two days and is certain that it was an hour. He is wondering why he is so hungry.

      ## Getting him down
      He won’t move until somebody convinces him that the beast is gone. It isn’t.

      - Climbing up: Strength (Athletics) DC 10. The branches are good; Barnaby’s grip is better.
      - Talking: Charisma (Persuasion) DC 12, or a piece of pie from last night without any roll at all.
      - He slips on the last branch. Someone may catch him, with a DC 12 Strength saving throw. If nobody does, he limps, complains, and is fine.

      ## What he knows
      - “It’s the owlbear. I’ve known her for years! She’s grumpy, but she’s a **neighbour**. You go around, she goes around. This time she came straight at me, screaming.”
      - Something black is sticking out of her neck.
      - She ran against one of the elder stones and knocked it over. “Those stones have been standing since before there was anybody to count them.”
      - The path used to end at the stones. If you walked around them the right way, it went on. His father knew the right way. “Something about how a tree lives. I wasn’t listening. I was six.”

      ## After that
      [[Battleaxe|His axe]] is in the ferns, a few steps south. It is a very good one, and he gives it to whoever got him down. Then he follows the red thread home. If there is no thread, he comes along, carries things, and talks. In a fight he climbs a tree.
    `,
  },
  stones: {
    chapter: STONES,
    title: '6. The elder stones',
    text: prose`
      > The trees stop, as if they had been told to. In the clearing there is a ring of pale mushrooms, and around it five grey stones, taller than a man. Four are standing. One lies on its face in the grass. Each has a picture cut into the side that looks at the middle, worn soft by the rain.

      Two [[Briar Root|briar roots]] have wound themselves around the ring. Until someone touches a stone, or fails a DC 13 Dexterity (Stealth) check, they are just roots. They strike at the nearest person and don’t leave the clearing.

      ## The pictures
      - **At the top**, a tree with a full crown.
      - **On the right**, a seed.
      - **At the lower right**, a fallen trunk.
      - **At the lower left**, the stone on the ground. Its picture is underneath.
      - **On the left**, a sprout with two leaves.

      ## The puzzle
      Someone has to touch them in the order of a life: **seed, sprout, tree, fallen trunk**, and then the last one, a **mushroom**, which feeds the next seed. Whoever speaks Druidic or Sylvan can read the edge of the mushroom ring: “Go round as the wood goes round.” Wisdom or Intelligence (Nature) DC 10 gives the same idea.

      The last stone must be **standing**. Strength (Athletics) DC 18, with advantage for a lever or a rope over a branch. Up to three people can help, and each lowers the DC by 2. Whoever lies down and feels underneath finds the mushroom without lifting it.

      ## If they get it right
      > You touch the last stone, and the wood breathes in. In the north-east two trunks that stood shoulder to shoulder lean apart, creaking. Between them there is a wide old road, and the light on it is different.

      The ring is safe for the night, and a short rest in it counts as a long one, once.

      ## If they get it wrong
      Each wrong stone gives a dull thud, and the grass rises. The first time, the third root comes up: reveal it. After that, whoever touches the wrong stone takes 1d6 bludgeoning damage from a sulking stone. Cutting a way through with axes also works. It takes four hours and costs everyone a sore back, and the wood remembers.
    `,
  },
  owlbear: {
    chapter: STONES,
    title: '7. The owlbear’s hollow',
    text: prose`
      > It smells of wet feathers and old meat. Under the roots of a fallen giant there is a hollow lined with moss, and something the size of a hay cart is turning around in it, again and again, as if it wanted to get away from its own neck. It sees you. It makes a sound that is half a hoot and half a scream.

      The [[Owlbear|owlbear]] has a [[Black Splinter|black splinter]] behind her left ear, where she rubbed against the wrong tree. It hurts with every beat of the Grandfather’s heart.

      ## How she behaves
      She attacks the closest person and doesn’t change her mind until that person is down or out of reach. She doesn’t follow anyone past the ring of stones. Below 20 hit points she backs into the hollow and only defends it. She never attacks someone who has fallen.

      ## Without killing her
      - **Wait for the beat.** Each time the heart beats, she freezes for a moment: advantage on the next check against her for whoever noticed. Tell them if they watch for a minute.
      - **Calm her.** Two successes on Wisdom (Animal Handling) DC 14, with an action each, before two failures. Food gives advantage. A song counts, with Charisma (Performance).
      - **Hold her.** A rope, a net, or [[Entangle]] gives enough time for one attempt.
      - **Pull the splinter out.** Dexterity (Sleight of Hand) or Wisdom (Medicine) DC 13, with an action, next to her. When it comes out, she sits down, looks very surprised, and falls asleep.

      ## What there is to find
      - The [[Black Splinter]]. Reveal it. It fits the scratches on [[Garrick’s Hammer]], and it beats in the hand.
      - A [[Backpack]] that belonged to somebody who made maps, with 35 gp, a potion, and [[Boots of Elvenkind]]. His last map has the same clearing on it nine times.

      ## Later
      If they helped her, she turns up once more, when things look bad: on the road to the marsh, or in the garden of Mother Briar, where she walks straight through a hedge. If they killed her, the hollow has two eggs in it, still warm. That is for the players to solve.

      When the stones have opened the way, **everyone reaches 3rd level**. Go on to [[The elk road]].
    `,
  },
  elk: {
    chapter: RAVINE,
    title: 'The elk road',
    text: prose`
      > This road was made for something bigger than people. The roots have been bent into arches over it, by hand, a very long time ago. Your steps make no sound. From time to time there is one deep beat under the ground, and you have counted five breaths before the next one.

      It is a day’s walk to the ravine. The elves rode here, on elk, and one of the elk is still about.

      ## The toll
      A [[Satyr|satyr]] named **Burke** sits on an arch and asks for a toll: a song nobody has ever sung to him, or a joke. Charisma (Performance) DC 13, or a good joke at the table, which is always enough. He laughs too loudly. All his friends have left the wood, and he has been sitting there alone for a week.

      He pays for good company with good advice:
      - “The spiders got fat this summer. Go over them, not under. Go quietly.”
      - “There’s an elf up there. I shout good morning. He shouts, **who goes there**. Every day. For as long as I can remember, and I’m older than I look.”
      - “If you smell baking, turn around.”

      ## The great elk
      At dusk an [[Elk|elk]] the height of a cottage stands on the road, with moss on its antlers, and doesn’t move. It is looking at the end of the thread. If somebody lets it smell the red wool, it walks beside the group until morning, and nothing comes near. If somebody tries to ride it, let them: Wisdom (Animal Handling) DC 15, or a short flight and 1d6 bludgeoning damage.

      ## The trees at night
      If they light a fire, they hear a slow creak all night, going past. In the morning there are holes on both sides of the road, as deep as wells, in a row. The trees that stood here have gone. All the tracks lead **west**, toward the village.

      The road ends at a cliff: [[8. The edge of the ravine]].
    `,
  },
  edge: {
    chapter: RAVINE,
    title: '8. The edge of the ravine',
    text: prose`
      > The ground stops. In front of you the ravine is full of mist and white threads, some of them as thick as your arm. Out of it rise five trees so big that the elves built on them: round platforms, one after another, with rope bridges between them. A long way off, on the fourth, a small light is burning.

      There are two ways across, and neither is good.

      ## Over the bridges
      The first one starts here. It is the way to the sentry, to a chest, and to page [[9. The bridges of the elves]].

      ## Along the bottom
      South of the road, the path leads to some steps cut in the rock, down to a stream. It is dark, and it is where the spiders keep their food: [[11. The pantry]]. If someone in the group stops and listens, Wisdom (Perception) DC 13: a voice down there is humming. It sounds bored.

      ## The two at the top
      Two [[Giant Spider|giant spiders]] are hanging under the bridges. Reveal them when the first person is on the second bridge, or when somebody shakes a web.

      - They wait until the group is stretched out, and then each takes someone who is alone. They shoot a web first and bite afterwards.
      - A web can be cut with an action. Whoever is caught on a bridge doesn’t fall.
      - When one is dead or on fire, the other goes down on a thread to tell the family.

      ## The webs
      They burn like paper, and so do ropes that are two hundred years old. Each web that is lit burns out in one round, and does 1d6 fire damage to whoever is in it. If it touches a bridge, that bridge burns through in **three rounds**. Say so before they do it, and then let them.
    `,
  },
  bridges: {
    chapter: RAVINE,
    title: '9. The bridges of the elves',
    text: prose`
      > The planks are silver with age and soft at the edges. The rope hums under your hand. Below your feet there is nothing for thirty feet, and then there is something white.

      ## Crossing
      - Walking slowly is safe. Whoever runs, fights, or carries somebody rolls Dexterity (Acrobatics) DC 11 once for each bridge. With a failure a plank breaks, and a leg goes through: stuck until the next turn.
      - Falling from a bridge or a platform: 3d6 bludgeoning damage, or half of it for whoever lands in a web and stays there, restrained, DC 12 to get out.
      - **The bridge from the third platform to the fourth** hangs by two ropes. It carries two people. When the third steps on it, it gives a warning, and it is quite clear.

      ## The first platform
      Hooks for forty cloaks, all empty. Children’s names are scratched into the railing, in Elvish, with little drawings of a teacher.

      ## The second platform
      A [[Chest|chest]] with the leaf of the court stands against the trunk, wrapped in web but not locked. Inside are 60 gp in old silver, a [[Cloak of Elvenkind]], a [[Rope of Climbing]], and a potion. On the east side a broken bridge hangs over nothing. It used to be the short way.

      ## The third platform
      A loom stands here, and somebody else has been using it. The cloth on it is spider silk, grey and very fine, and shows the whole wood from above: the village, the stones, the ravine, a round lake that is not on any map, a house, and a tree. **All the threads run to the tree.** Whoever studies it for ten minutes has advantage on the checks to find the way as far as the marsh.

      ## The fifth platform
      Only the wind, a nest of owls and, under the boards, where nobody sees them from above, steps that go down the trunk to the stream. This is the way out. From up here one can see the big web in the south-east, and what lives in it: [[12. The nest of the weavers]].

      The light on the fourth platform is a lamp. Somebody is standing beside it: [[10. The sentry who did not come down]].
    `,
  },
  sentry: {
    chapter: RAVINE,
    title: '10. The sentry who did not come down',
    text: prose`
      > An elf in green stands at the railing with his back to you, very straight. His lamp is burning, and the oil in it is full. There is half an apple on the table, still white. “You’re late,” he says without turning around. “I was starting to think that they had forgotten me. Password?”

      [[Scout|Lucian]] took over the watch two hundred years ago and has been standing here for what he believes to be five hours. On this platform there is no time. The Grandfather gave it to the elves so that no sentry would ever get tired.

      ## The password
      Nobody alive knows it. It was “midsummer”, because of the ball. Things that work:
      - The word itself, from the embroidered banner behind him: Wisdom (Perception) DC 14.
      - A good lie: Charisma (Deception) DC 13. He wants to be relieved.
      - The truth. He laughs. Then he looks at the bridge behind the group, and at the state of it, and stops laughing.

      ## What he knows
      - The court lies to the south-east, where the stream ends. Tonight is the ball of **Lady Evangeline**. He is sorry to miss it.
      - “A little old woman came by at sunset. She sells herbs. She asked us to promise to keep the doors open tonight, because of her bad knees, and my lady gave her word. Nice manners.”
      - From up here he sees smoke in the east. There was no house there yesterday.

      ## Three rules for the court
      If the group is going there, he looks at their boots in despair and teaches them: **say who you are before you are asked; bring the lady something that grew; never say what day it is.**

      ## Relieving him
      Somebody has to say the words: “The watch is mine. Go home.” He takes off the [[Horn of the Last Watch|horn]], and hands it over. Reveal it. Then he steps onto the bridge.

      > He takes three steps, and his hair turns white. He looks at his hands for a long time. “That,” he says, “was a long watch.”

      An elf of four hundred isn’t dead, only stiff. He wants to go to the court. He can come along and keep to the back, or follow later. If he is told roughly what happened, he sits down on the steps and says nothing until evening. If he is told kindly, he does the same, and then says thank you.
    `,
  },
  pantry: {
    chapter: RAVINE,
    title: '11. The pantry',
    text: prose`
      > A hollow log lies beside the stream. White bundles hang from it in a tidy row, from small to large. One of them is humming. Another one says: “I told you, Tess, not **that** one again.”

      This is where the weavers keep what they caught. An [[Ettercap|ettercap]] looks after it, with two [[Giant Wolf Spider|giant wolf spiders]] that it treats like dogs.

      ## The fight
      - The ettercap stays near the stream and throws webs at whoever comes first. It pulls its catch behind the log.
      - The wolf spiders hunt in a pair. One jumps, the other waits for the second person.
      - If one of the bundles is cut open, the ettercap forgets everything else and goes for whoever did it. Below 15 hit points it runs to the nest.

      ## By stealth
      The ettercap goes on its round every ten minutes, as far as the steps and back. Dexterity (Stealth) DC 13 to use the gap. The spiders notice every thread that is touched, so somebody should keep them busy: a stone thrown into another web works every time.

      ## In the bundles
      Reveal the two who are alive. They come out with an action and something sharp.

      - [[Commoner|Tess]], who went for firewood in the summer. She believes that it is still summer. She has sung every song she knows, twice.
      - A [[Commoner|peddler]], fat, cheerful, and not even ashamed. His [[Sack|sack]] is behind the log, with 45 gp, a potion, and two flasks of [[Antitoxin (vial)|antitoxin]]. He offers half of it. If they insist, all of it.
      - The others are a deer, a very old boot, and a boar that is **not** grateful.

      ## What the peddler knows
      > “The house with the chimney? A good customer! Four dozen jars, with lids. She paid in advance. But she’s peculiar. I put the box on the table and she wouldn’t touch it. ‘Hand it to me, dear.’ Every jar, one by one, from my hand into hers. Forty-eight times!”

      Both of them can follow the red thread home. Without it, they go up to the sentry’s platform and wait there, where nobody gets hungry.
    `,
  },
  nest: {
    chapter: RAVINE,
    title: '12. The nest of the weavers',
    text: prose`
      > The webs come together here, layer over layer, until they look like the inside of a cloud. In the middle is a dark hollow in the rock. There are round white things in it, in rows. The threads under your feet are trembling. You are standing still.

      Nobody has to come here. The way out is on the fifth platform, or along the stream, forty feet to the north. Those who come do it for the treasure, or so that Last Stump can sleep. **It is the hardest fight of the chapter**: say so by means of the size of the bones.

      ## Who lives here
      A [[Phase Spider|phase spider]], old and enormous, and her second [[Ettercap|ettercap]], who is asleep until the third round.

      - She comes out of nowhere, bites, and is gone again. She prefers whoever carries a light.
      - **Being ready for her** is the trick: those who hold their attack until she appears hit her. She always appears in a place where the threads tremble a moment before: Wisdom (Perception) DC 13 tells which.
      - At half of her hit points she leaves for good and takes the grudge with her. She is not going to die for a hole in the ground.
      - The ettercap defends the eggs. If someone holds a torch over them, it stops, drops everything, and backs away.

      ## What there is to find
      - A [[Pouch|pouch]] with 110 gp from people who weren’t as quick. Reveal it.
      - A [[Pearl of Power]], in the last row, among the eggs. Reveal it for whoever counts them, or for a DC 14 Wisdom (Perception) check. It is the only one that is **warm**.
      - Silk: with an hour of work and patience, two ropes of it.

      ## The eggs
      Burning them takes one torch. Leaving them there takes a bad conscience. The spiders have always lived here, and before the thorn they were the size of a hand.

      When the group leaves the ravine, **everyone reaches 4th level**. The best place for a long rest is the platform of the sentry: eight hours there last as long as they need, and outside it is still the same evening. Go on to [[Where the stream forgets to flow]].
    `,
  },
  marsh: {
    chapter: COURT,
    title: 'Where the stream forgets to flow',
    text: prose`
      > The stream gets slower and wider, and then it stops being a stream. Black water stands between the trees. It is cold here, and very quiet, and from somewhere, over the water, comes the music of a dance.

      ## The cat
      On a stump, dry and clean, sits a black [[Cat|cat]]. He looks at each of them, one after the other, and nods, as if he were counting. Then he walks away over the water, from root to root. It is **Sable**. From tonight on, Mother Briar knows how many plates to put out.

      If someone gives him something to eat, he takes it, thinks about it, and remembers. He is a cat, but he is a fair one.

      ## The eel-fisher
      A [[Lizardfolk|lizardfolk]] called **Tobin** lives here in an upturned boat. He doesn’t care about people, and for him that is a compliment. He trades:
      - **Mud shoes** made of reeds, a pair for each: they walk on the marsh as if on a road. He wants a story with a fish in it, or 5 gp.
      - **Smoked eel**. It is excellent.
      - **Advice**, free of charge: “Lanterns are held by a hand. Look for the hand. No hand, no lantern.”

      He won’t go near the court at night. “They dance. If you stop, they look at you. I don’t like it when they look.”

      ## Crossing the marsh
      One group check, Wisdom (Survival) DC 13. If it fails, the group arrives wet to the waist and cold: everyone starts the next page with one level of exhaustion, unless they take the time to light a fire, an hour. An hour here is ten beats of the heart. Say it aloud.

      Then the trees open, and there are white walls in the moonlight: [[13. The causeway]].
    `,
  },
  causeway: {
    chapter: COURT,
    title: '13. The causeway',
    text: prose`
      > White slabs lead out over the water, some of them a hand below it. At the other end stand the walls of a great hall without a roof, with trees growing out of the windows. Music. Laughter. To the left and to the right of the path, two lanterns are swaying, as if somebody were coming to meet you.

      ## The lanterns
      They are [[Will-o’-Wisp|will-o’-wisps]], and on the map they look like lanterns. Wisdom (Insight) DC 14, or Tobin’s advice: there is no hand.

      - They don’t attack. They **invite**. They move away slowly, over deep water, always a little farther. Whoever is alone or stares at them makes a DC 12 Wisdom saving throw or takes ten steps in their direction, off the slabs.
      - The water is deep to the chest, and there are guests in it who arrived too late: reveal the two [[Zombie|zombies]] when somebody falls or wades in. They grab and hold. They are slow, and don’t climb onto the slabs.
      - A wisp attacks only somebody who is already at 0 hit points or being held. If it is hit even once, it goes out and doesn’t come back until the group leaves.

      ## Getting across
      - **Over the slabs**: Dexterity (Acrobatics) DC 10, one by one, or no roll at all with a rope or a hand to hold.
      - **With the boat** that lies to the south. It holds three and leaks. Two trips are fine. The third is a race.
      - **In mud shoes**, laughing.

      ## A light in a bottle
      Whoever holds an empty jar or bottle toward a wisp and looks somewhere else, humming, may catch it: Dexterity (Sleight of Hand) DC 16. It is a very angry lamp. It can be exchanged with the toads for something: [[15. The flooded vault]]. Or let go in the pantry of Mother Briar, which would be a dirty trick.

      The door of the hall is open. It has been open for two hundred years: [[14. The hall of the guests]].
    `,
  },
  guests: {
    chapter: COURT,
    title: '14. The hall of the guests',
    text: prose`
      > They are dancing. Some of them are only light, with long hair that floats as if they were under water. Some are bones in silk. They turn around the great stone flower on the floor, in pairs, without a sound except for the music, and one musician has no head and is playing very well. Nobody has noticed you yet.

      Two [[Specter|specters]] and four [[Skeleton|skeletons]] are the last guests of the ball. To them, this is still the evening on which the river came. They only want it to go on.

      ## Dancing through
      The way to the throne is on the other side of the dance floor. A courtier holds out a hand to each of them. It takes three dances to cross:
      - Each dance, everyone rolls Dexterity (Acrobatics) or Charisma (Performance), DC 12. Whoever leads a friend who can’t dance may roll for both, with disadvantage.
      - A failure is a cold foot on yours: 1d6 cold damage, and a look.
      - With **three failures in the same dance**, the music breaks off, and everybody turns around.

      ## What they say while dancing
      - “Isn’t it warm? They say it will rain.”
      - “Did you see who is at the door? The little herb woman. She asked so **prettily** whether we would leave it open.”
      - “My lady knew her when she was new here. A thin little thing. She had such a silly name! No, no. One doesn’t say it. She made us promise. Ask my lady, or ask the table.”

      ## If there is a fight
      It starts when the music breaks off, when somebody draws a weapon, or when somebody says that they are dead.
      - The specters go for whoever said it. The skeletons form pairs and drive people toward the pools.
      - If somebody takes up an instrument and goes on playing, Charisma (Performance) DC 14 with an action, the skeletons go back to dancing.
      - They don’t leave the hall. Whoever has [[Lady Evangeline’s Ring]] or comes with Lucian isn’t attacked at all.

      To the south some steps go down into water: [[15. The flooded vault]]. To the east is the lady: [[16. The throne of Lady Evangeline]].
    `,
  },
  vault: {
    chapter: COURT,
    title: '15. The flooded vault',
    text: prose`
      > The steps go down into green water, and don’t come up again. It is clear enough to see the bottom: a floor of white stone, a scatter of coins, and a chest with a leaf on the lid. Two mossy boulders lie beside it. One of them blinks.

      Two [[Giant Toad|giant toads]] moved in when the elves moved out. Reveal them when somebody puts a foot in the water, or looks at the boulders for long enough: Wisdom (Perception) DC 12.

      ## The fight
      - The water is chest-deep on the steps and over a tall person’s head by the chest. Whoever doesn’t swim fights with disadvantage here.
      - The toads swallow what fits and then **sit still**, pleased. While one has somebody in its stomach, it doesn’t bite anyone else. Two good hits in the right place, and it changes its mind.
      - They don’t follow anyone up the steps. It is dry up there.

      ## Without a fight
      - They eat everything that shines and moves. A will-o’-wisp is their favourite food: if someone leads one here or lets it out of a bottle, both toads go after it, through the door and out into the marsh.
      - Smoked eel buys one toad for a minute.
      - With a [[Rope of Climbing]], nobody has to get wet: it takes the chest by the handle.

      ## The chest
      It weighs a lot, and the lid opens only above water. Strength (Athletics) DC 13 to drag it up the steps. Inside:
      - 220 gp and a list of who lent the court how much;
      - the [[Moonleaf Sword]], [[Bracers of Archery]], and a [[Staff of the Python]];
      - two [[Potion of Healing|potions of healing]].

      In the lid someone has carved a line in Elvish, in a hurry: “She kept her word. So did we. That was the mistake.”
    `,
  },
  throne: {
    chapter: COURT,
    title: '16. The throne of Lady Evangeline',
    text: prose`
      > The throne wasn’t built. It grew. A woman of pale light sits on it, very straight, with leaves of silver in her hair and water running from her sleeves. It never reaches the floor. She looks at you as one looks at somebody who is late. She waits.

      [[Ghost|Lady Evangeline]] was the witness when the Grandfather let the hag in. She is the only one who can say the name aloud. But she is giving a ball, and there are rules.

      ## The rules
      Lucian knows them. Without him, Wisdom (Insight) DC 13 tells each time what she is waiting for.
      - **Say who you are before you are asked.** She likes long names and good titles, even invented ones.
      - **Bring something that grew.** A flower, an apple, a carrot. A mushroom makes her smile.
      - **Never say what day it is**, that they drowned, or that it is over.

      ## If they do it well
      She answers three questions. The things she knows:
      - The three promises, and that they are carved into the table in the next chamber.
      - Why the name matters: “Whoever comes into the wood as a guest must **answer to the name** they came with. If you call her, she has to turn around.”
      - The name itself. “She was so small. She had walked all night. She said: they call me **Ivy**. I laughed. I shouldn’t have.”

      ## If they do it badly
      The first mistake makes the room cold. The second makes her stand up. After the third she shows them her drowned face, and fights: she takes the body of the strongest person and dances away with it. She stops as soon as somebody bows and apologises, and then she gives **one** answer.

      ## The truth
      Somebody may tell her that the evening is over. With Lucian beside them, or with Charisma (Persuasion) DC 15 and a kind voice, she listens to the end.

      > “I know,” she says. “I have always known. But they are dancing so well.”

      Then she gives them her [[Lady Evangeline’s Ring|ring]]. Reveal it. She asks for one thing: that somebody tell her when it is done, so that she can send the musicians home.
    `,
  },
  table: {
    chapter: COURT,
    title: '17. The table of the bargain',
    text: prose`
      > It is a small round room with three stone guests in it, and a table as wide as a cartwheel, standing in a basin of still water. The top is covered with writing, in rings, from the edge to the middle. In the middle, where the most important word should be, somebody has scraped and scraped until there was nothing left.

      The writing is Elvish. Whoever can’t read it recognises the rhythm: it is the counting rhyme from Last Stump.

      > “Under these leaves you may live. Take only what a hand has given. Harm no guest who has eaten your bread. Answer to the name you came with.”

      ## The word that is missing
      The hag had it scraped off by a guest she had asked nicely. But the table was carved **from both sides**, so that the tree could read it as well.
      - In the water, under the edge of the table, one can see the reflection of the lower side. The word is there, back to front. Anyone who looks for it finds it, or Intelligence (Investigation) DC 12.
      - Someone who dives in and feels it with their fingers has it at once: **Ivy**.
      - If they write it down, or take a rubbing with charcoal, reveal [[The Words of the Stone]].

      ## What the words mean
      Let the players work it out. If they get stuck, give each of these to a different character.
      - **Take only what a hand has given.** She can’t steal, and she can’t force. She needs somebody who hands her things, or does them for her. She can refuse to give back what was given.
      - **Harm no guest who has eaten your bread.** After one bite at her table, she can’t hurt that person until the next sunrise, unless they hurt her first. Her roots, her garden, and her prices are another matter.
      - **Answer to the name you came with.** When she is called by it, she has to turn around and answer, whatever she is doing.

      ## Leaving
      As they go, the heart beats once, and the water on the floor makes rings. Someone should count: ten breaths. **Everyone reaches 5th level.** It is safe to spend the night here for those who were polite. Go on to [[The smell of baking]].
    `,
  },
  baking: {
    chapter: HOUSE,
    title: 'The smell of baking',
    text: prose`
      > In the morning there is a path. It wasn’t there yesterday. It is swept. It runs straight through the wood, with a white stone on each side every ten steps, and it smells of fresh bread. A black cat is sitting on the first stone. He looks at you, one after the other, and nods.

      Mother Briar wants them to come. They have the hammer, or they know who has it, and she likes company. The path leads to the gate in two hours, however they walk.

      ## If they leave the path
      Nobody stops them. Wisdom (Survival) DC 14 brings them to the hedge at a place of their choosing, without the cat. If they fail, they come out on the path again, and the cat pretends that he hasn’t noticed.

      ## What they can plan
      Give them time. It is a good moment for a short rest and a drawing in the mud. From a tree, one sees the garden, the hives, the house, and a chimney.
      - **As guests**, through the gate and to the table: [[18. The garden gate]], [[21. Supper is ready]].
      - **As thieves**, through the hedge, to the pantry in the north-east or the bedroom in the south-east: [[22. The pantry of years]], [[23. The bedroom]].
      - **Both.** Some of them eat, slowly, and the others are quick. It is the best plan, and the one that goes wrong in the most interesting ways.

      ## What they want in there
      - **Clara**, if she went. She is laying the table.
      - **Ned’s jar**, and the others.
      - **The way to the Grandfather.** It is under the house: she built on top of it, so that nobody else would use it.

      ## What Mother Briar wants
      Clara goes with her tonight, when the moon is up, and gives the thorn its last blow with a hammer of the house. It would be better with **Garrick’s**. She would pay for that.
    `,
  },
  garden: {
    chapter: HOUSE,
    title: '18. The garden gate',
    text: prose`
      > Two rowans have been tied together to make a gate. Behind it lies the tidiest garden you have ever seen: straight beds, white stones, not one weed. The hedge around it is as high as a house and as thick as a wall, and all its thorns point **inward**. A small sign hangs on the gate. “Do come in. Please wipe your feet.”

      ## Through the gate
      It opens for anyone who touches it. The cat walks ahead to the front door and expects to be followed. As long as they stay on the middle path, nothing in the garden stirs.

      ## Through the hedge
      It is made of brambles, and she feels them the way one feels one’s own hair.
      - Pushing through: 2d6 piercing damage, and she knows it.
      - Cutting: ten minutes, Dexterity (Stealth) DC 14 for the noise. With a failure, the [[Shrieker|shrieker]] by the west path starts to scream.
      - **There are gaps**, a hand wide, where the hens used to get in. A halfling, a gnome, or someone without a pack slips through: Dexterity (Acrobatics) DC 12. The cat uses the one behind the hives.
      - The [[Horn of the Last Watch|horn]] makes the whole hedge lie down for a minute. It also tells everyone within a mile.

      ## The shrieker
      It stands beside the path that goes north. It screams at light and at anything that moves within 30 feet. A bucket over its head helps, and there is one at the well. If it screams, Mother Briar calls from the kitchen: “Not by the beds, dears! This way!” She now lays the table for those who are missing as well.

      ## The well
      The water is good. On the bottom lie spoons, dozens of them. Some guests threw them in after they had seen their hands.
    `,
  },
  beds: {
    chapter: HOUSE,
    title: '19. The beds and the hives',
    text: prose`
      > Foxglove, nightshade, red toadstools in a row like buttons. In the bed farthest south there are cabbages, and each has a small wooden label, with a name. “Audrey.” “The sawyer.” “Twins.” It is the whole village of Last Stump. One of the cabbages is humming.

      She hasn’t done anything to them. She **plans ahead**. The number of cabbages is right to this day, and two seedlings are waiting for somebody’s wedding.

      ## What grows here
      - Two [[Violet Fungus|violet fungi]] stand at the edge of the beds and look like flowers with a bad temper. They strike at whoever steps off the path next to them. They can’t walk fast, and everyone else can.
      - With a [[Herbalism Kit]] or Intelligence (Nature) DC 13, ten minutes in the beds are worth two doses that heal 2d4 + 2 hit points, like a potion. With a failure, they are worth a night with a stomach ache.
      - If somebody pulls out a cabbage, its owner in Last Stump sneezes. Nothing else happens. Don’t tell them.

      ## The hives
      Four straw hives stand along the north path. What lives in them isn’t bees. They are small black thorns with wings: two [[Swarm of Insects|swarms of insects]]. Reveal them if someone knocks against a hive or runs past.
      - They follow for as long as somebody runs. Whoever stands still for a whole round is forgotten.
      - Smoke puts them to sleep, and the chimney has plenty.
      - A hive can be **thrown**. The swarm attacks whoever is closest to where it lands, and that includes ravens.

      ## The ravens
      A [[Swarm of Ravens|swarm of ravens]] sits on the roots south of the house and watches the bottom of the garden. They are there because of the kitchen scraps. They croak at thieves, and can be bought with anything that shines.
    `,
  },
  heap: {
    chapter: HOUSE,
    title: '20. The bottom of the garden',
    text: prose`
      > Here is what a tidy garden does with the rest. The heap is taller than you are. It steams. There are leaves in it, egg shells, a hat, half a cartwheel, a great many shoes. A path has been trodden to it from the kitchen door, and it ends a respectful five steps away.

      The heap is a [[Shambling Mound|shambling mound]]. Reveal it when it wakes. It has been fed twice a day for sixty years and thinks of Mother Briar as **dinner time**.

      ## When it wakes
      Someone digs in it, climbs on it, fights within ten steps of it, or it is dusk and nobody has brought the scraps.
      - It is slow and strong. It grabs the closest and keeps them inside, where it is warm.
      - It follows as far as the hedge or the house wall, not farther. After a minute without anything to eat it goes back and lies down.
      - Lightning does it good. Say so when they see it happen.

      ## Making use of it
      - **The bucket.** The scraps are in a bucket by the kitchen door. Whoever carries them can lead the heap anywhere: Wisdom (Animal Handling) DC 12, and don’t stumble.
      - If it is led **to the house**, it wants to come in. The wall holds for three rounds. Nobody in the kitchen thinks about supper any more, and the pantry is free for five minutes.
      - It can break a hole through the hedge from the inside, which is a very good thing to have when one is leaving in a hurry.

      ## In the heap
      Those who really want to dig, with a pole and somebody on the lookout, find an elven bell without a clapper, eleven spoons, and a boot with **GARRICK** in it. He lost it on the ninth of his eleven tries. He had walked in a circle around this garden, and never saw the house.
    `,
  },
  supper: {
    chapter: HOUSE,
    title: '21. Supper is ready',
    text: prose`
      > The kitchen is warm and golden. Copper pans, a purple rug, a loaf of bread that is still steaming. The table is laid, and there are **exactly as many plates as there are of you**. An old woman in a white apron turns around from the stove, with a ladle in her hand and flour on her cheek. “There you are! Shoes off, dears. The soup won’t wait.”

      [[Mother Briar]] is kind, curious, and an excellent cook. She asks everyone about their mother. If she is called a witch, she is hurt; if she is called a thief, she is **furious**: “I have never taken a thing in my life that wasn’t handed to me!”

      ## The soup and the bread
      - Each spoonful of soup costs **sixteen years**, and a slice of bread the same. She says so if asked directly, and not otherwise. The hair turns white, the hands get spots. No number changes.
      - Whoever has eaten is **her guest until sunrise**: she can’t hurt them, not even in the last fight, unless they hurt her first.
      - Pretending to eat: Charisma (Deception) or Dexterity (Sleight of Hand) against her Insight, +6. If she notices, she only sighs, and the soup is served again, hotter.

      ## Ned’s lunch
      It is allowed to bring one’s own food; it is only a little rude. But if someone puts [[Young Ned’s Lunch|Ned’s bread]] into **her basket**, and she passes the basket around, it is bread from her table. Then it counts, and it doesn’t cost a day. Dexterity (Sleight of Hand) DC 14, or any good distraction.

      ## Clara
      She serves the soup, pale and determined, and doesn’t eat. She hums. If somebody shows her the splinter or tells her what the hammer is for, she puts the bowl down very slowly. Now she wants to leave.

      ## If somebody attacks
      The table flies through the room, the fire goes out, and everyone makes a DC 14 Dexterity saving throw or takes 2d6 bludgeoning damage. She doesn’t fight here, where the crockery is. She takes two hits at most, steps into the brambles by the window, and is gone. Whoever finds the trapdoor knows where to. If Clara hasn’t changed her mind, she goes too.

      If they would rather talk, go on to [[What she offers]].
    `,
  },
  offers: {
    chapter: HOUSE,
    title: 'What she offers',
    text: prose`
      She likes to bargain more than she likes to win. Play her slowly. She puts the kettle on. Every offer is meant honestly, and there is something wrong with each.

      ## Her offers
      - **Ned’s jar for the hammer.** An honest exchange. She needs the hammer because the last blow goes in more easily with the same iron.
      - **Clara for Garrick.** “He started it, dear. He should finish it.”
      - **The village for a promise.** She leaves Last Stump in peace forever if they go home and never tell anybody about the thorn. “Forever” ends with the Grandfather: then it won’t be the forest any more that comes, it will be **her**.
      - **One wish each.** Ask every player what their character misses most. She has it, or something very much like it, for ten years, payable now.

      ## Her word
      What she promises, she does. Wisdom (Insight) DC 16 shows what she leaves out. Whoever makes her repeat a sentence, word for word, gets a new one with one hole fewer in it, and her respect.

      ## Getting the better of her
      - **A hand must give.** If a jar is in somebody’s hand, she can’t take it back. She can only ask. She asks very well.
      - **A wager.** She can’t resist one: three riddles, or who can peel an apple in one piece. Three rounds, against her bonus of +6, with whatever ability suits the game. If they lose, they pay what they staked. If they win, she pays, and she is a bad loser for exactly one minute.
      - **The thorn.** If someone asks what it is, she drops the ladle. It is the only thing in this house that she has never talked about: she cut it from herself.
      - **The name.** Those who use it here make her answer one question with the truth. Then supper is over, and she goes down to the tree at once, **without** the blow she wanted. It isn’t a bad trade.

      ## When it ends
      At moonrise she takes off her apron, folds it, and thanks them for the evening. The table is cleared, the trapdoor is open, and the cat stays. If Clara is still on her side, they go together. Whoever is still here has the house to themselves, for a quarter of an hour.
    `,
  },
  jars: {
    chapter: HOUSE,
    title: '22. The pantry of years',
    text: prose`
      > It is the brightest room in the house, and there is no lamp in it. The light comes from the shelves. Jar beside jar, tied with string, full of something thick and golden that moves a little when you move. Each has a label, in beautiful handwriting. A name. A number.

      ## What is on the shelf
      The [[Jar of Years|jar]] at the very front says “Ned, 48”. There are nine more with names, and people in Last Stump still remember some of them. Whoever has eaten here finds a new one, and the ink is still wet.

      The jars on the long shelf have no names. They only say “**G.**”, and a number, from 1 to 38. There is a barrel for the rest.

      ## Opening one
      - When the lid comes off, the years go home, wherever the owner is.
      - It makes a sound: for one breath, everybody in the room hears **that person’s best summer**. Ned’s has a brook in it, and a girl who laughs.
      - Mother Briar hears it too. She comes after 1d4 rounds, or, if she is sitting at the table with guests, she stops in the middle of a sentence and smiles with her mouth only.
      - Carried away closed, the jars are quiet. All of them together fill two backpacks.

      ## A spoonful
      It is possible to eat from a jar. It heals 4d8 hit points and tastes of honey and of somebody else’s childhood. The person it belonged to never gets it back. If someone does it, describe exactly what they remember afterwards.

      ## The jars of the Grandfather
      Opening one of them helps him: the heart beats, once, clearly, and the whole house moves. For every three that are opened, up to nine, Mother Briar begins the last fight with **10 hit points fewer**. It takes one action for each, and she notices the first.

      ## The ways in
      The north door leads to the garden and is only latched. The west door leads to the kitchen, and creaks: Dexterity (Stealth) DC 13, or a drop of soup on the hinges.
    `,
  },
  bedroom: {
    chapter: HOUSE,
    title: '23. The bedroom',
    text: prose`
      > A narrow bed, made so neatly that it looks drawn. A green rug. A bowl of water, a chest, a pair of very small shoes on the window sill, worn right through. It could be the room of anybody’s grandmother. The brambles have grown in through the window, and somebody has tied them back with a ribbon.

      ## What there is to find
      - The [[Chest|chest]] isn’t locked. Who would steal from her? Inside are 300 gp, two strong potions, and her [[Broom of Flying|broom]], which wants to go for a ride. It bumps against the lid when somebody comes near.
      - **Under the pillow** is a piece of embroidery, made by a child: crooked stitches, a yellow sun, an ivy leaf with a face. “This belongs to IV” and then the thread had run out. For groups that missed the name at the court, this is enough to guess it.
      - **The bowl of water** shows the last person she thought of. At the moment it shows them.
      - **The small shoes** are hers. She walked here in them. Whoever is holding them and calls her by her name in the last fight doesn’t use up their one call for the day the first time.

      ## The trapdoor
      In the corner, half hidden by a rug that is always a little crooked. Strength DC 12, or both hands. Underneath, roots form a stairway, and warm air comes up, smelling of honey. The beat of the heart can be felt in the teeth.

      ## Before they go down
      If the group has the time, this is a good place to breathe: the ribbon around the brambles keeps everyone out who isn’t invited, and a **short rest** is possible, with the door closed, if nobody has attacked anyone. The cat comes in, lies down on the bed, and looks at them until they go. If someone fed him, he follows. He leads them past [[27. The nest of the borers]] without a sound.

      Go on to [[24. Under the roots]].
    `,
  },
  roots: {
    chapter: TREE,
    title: '24. Under the roots',
    text: prose`
      > The stairway of roots ends in a passage, and the passage is alive. The walls are wood, dark and polished, and they move: a hand’s breadth in, a hand’s breadth out. It isn’t earth you smell any more, it is honey. You are inside the tree.

      The walk takes an hour. Up above, the trees of half the wood must be standing with their roots in this one.

      ## The breathing passage
      In the narrowest part, two roots as thick as barrels open and close with the heartbeat. It is slow now, and not regular.
      - Someone who counts aloud gets everybody through: Wisdom (Perception) DC 12.
      - Someone who runs makes a DC 13 Dexterity saving throw or is squeezed: 3d6 bludgeoning damage, and out on the other side, flat but alive.
      - Someone who puts a hand on the wood and asks is let through. He is old and in pain, but he has manners.

      ## The things he shows
      There are knots in the wall as big as windows, and each holds a picture, like a drop of amber: a wolf with cubs, elves on elk, a boy who carves two letters into a trunk. The last one is **a man with a hammer, crying**. If Garrick is there, he stops in front of it.

      ## Garrick
      This is when the thread pays off. If the group left the red wool behind it, all the way from the village, somebody has followed it: Garrick Thorne is sitting at the end of the passage, out of breath, with a lantern and bare hands. “I kept hold of the end, like you said. Then I thought, a thread has **two**.”

      He is a [[Commoner|commoner]] with 4 hit points and arms like a bear. He isn’t there to fight. He knows how the thorn went in. Reveal him on the map when you need him.

      Ahead it gets lighter: [[25. The hall of rings]].
    `,
  },
  rings: {
    chapter: TREE,
    title: '25. The hall of rings',
    text: prose`
      > The passage opens into a round hall, and the floor is one single cut through the trunk. Ring after ring after ring, hundreds of them, from the wall to the middle. Your foot is on the outermost. For a moment you smell last year’s snow.

      Each ring is a year, and he remembers all of them. Whoever steps on one is **in** it, for as long as it takes to breathe in.

      ## Crossing
      Ask every player: which year would your character like to live in once more? Give it to them, for two sentences. Then they make a DC 13 Wisdom saving throw.
      - **Success:** they take the memory with them. Once, before the next long rest, they may add 1d6 to a roll, when that year would help.
      - **Failure:** they stay. They smile, and see nothing else. A friend can fetch them out with a touch and the right word: what is waiting for them **this** year? If the players find a good answer, there is no roll.
      - Going around along the wall works too. It is safe, and a little sad.

      ## The four marks
      Four of the rings have a golden spot, where somebody stood for a long time. From the outside to the inside:
      - **Two hundred years ago**: music, then water.
      - **Three hundred**: a woman with silver leaves in her hair lays her hand on a small shoulder.
      - **Three hundred and one**: snow. A child in torn shoes stands outside in the cold, green, ugly, half-starved, and knocks on a tree.
      - **The middle**: an acorn. It is very dark, and somebody is not afraid.

      Whoever saw the third knows what Mother Briar was before she became what she is. It doesn’t change what she did. It gives them something to say to her: page [[The fight with Mother Briar]].

      ## The ways on
      To the north there are bars of living wood, and light: [[26. The dryad in the amber]]. To the south something is scratching: [[27. The nest of the borers]]. To the east is the heart: [[28. The heart of the Grandfather]].
    `,
  },
  amber: {
    chapter: TREE,
    title: '26. The dryad in the amber',
    text: prose`
      > A small round chamber behind four bars of wood. In the middle is a lump of amber, as tall as a person, and there is a person in it: a woman with skin like birch bark, one hand raised, her mouth open. She was in the middle of saying something. You think that it was “**no**”.

      [[Dryad|Laurel]] is as old as the tree. She was asked to hand over the key to his heart. She said no, so nobody could take it from her, and then the sap was asked to run a little faster.

      ## Getting in
      The bars are part of the Grandfather. They move aside for whoever asks him, for the [[Horn of the Last Watch|horn]], or for Strength (Athletics) DC 16, which hurts him: one heartbeat is skipped, and everybody feels it.

      ## Getting her out
      - **Warmth.** Hands, breath, blankets, a small flame held at a distance: ten minutes, no roll.
      - **Magic.** [[Dispel Magic]], or any spell that heals, on the amber.
      - **Force.** AC 15, 20 hit points, no fire. If the last blow does more than 10 damage, she loses half of her own hit points as well.

      ## What she tells
      - “It takes **three pulls**. With the first, he stops feeding her. With the second, he stops obeying her. With the third, he wakes up. Hold on to something.”
      - “The hand that drove it in pulls twice as well. The iron that drove it in, too.”
      - “She steps from bramble to bramble. Burn them, or stand in them.”

      ## What she does
      She is weak, but she comes. In the fight she stands at one of the root bridges and holds **one** briar root still in each round. In the amber beside her is the [[Staff of the Woodlands]]: reveal it. It belongs to the guardian of the tree. She looks at the druid of the group, if there is one, and says that she was thinking of retiring anyway.
    `,
  },
  borers: {
    chapter: TREE,
    title: '27. The nest of the borers',
    text: prose`
      > Here the wood is grey and full of holes, as wide as barrels. Dust trickles out of them. The floor is covered with splinters, shells, and bones that have been sucked clean. It smells sour. Something behind the wall is chewing, stops, and listens.

      Two [[Ankheg|ankhegs]] have come up out of the earth, because of the wound. A healthy tree would have thrown them out. Reveal the second when it breaks out of the wall, in the second round.

      ## Nobody has to come here
      The nest is a side chamber. But if there is a loud fight in the hall of rings, they come to have a look. And while they are here, they hurt him.

      ## The fight
      - The first spits its acid as soon as two people stand in a line, and then holds on to one of them with its jaws.
      - The second comes up behind the group and drags its catch into a hole. It takes two rounds to get there: enough to hold on to the feet.
      - Below 10 hit points they dig themselves in and don’t come back.

      ## Without a fight
      - They follow the smallest tremor. Somebody who stamps at the other end of the hall has them there in a minute, and here the way is free.
      - The heartbeat confuses them. For one round after each beat they are deaf.
      - They like nothing as much as fresh wood. There is a barrel’s worth of handles in Last Stump, but one battleaxe will do.

      ## What there is to find
      - A [[Pouch|pouch]] of a dwarf who was looking for gold and found it, 260 gp, and then found them. Reveal it.
      - **Acid**, two flasks full, for whoever has something made of glass: with it, the thorn sits less firmly. One flask gives advantage on one pull.
      - Three eggs. The Grandfather would be grateful if they went somewhere else.
    `,
  },
  heart: {
    chapter: TREE,
    title: '28. The heart of the Grandfather',
    text: prose`
      > The hall is as big as a church and golden from the floor to the roof. In the middle, above a ring of darkness, hangs the heart: a knot of wood the size of a cart, with light in all its cracks. It beats. The light comes, and goes, and you wait, and you begin to think that it won’t come again. In its side is a black thorn as long as a sword. Around the thorn, the wood has died.

      [[Mother Briar]] is standing beside it. She has taken off her apron. Without it she is taller, and she has bark on her arms, and her fingers don’t stop where fingers should. “I did ask you to stay for supper,” she says.

      ## The place
      - **The drop** around the heart is 40 feet deep, with slow sap at the bottom: 3d6 bludgeoning damage, and climbing out takes two turns, or one with a rope.
      - **Three roots** lead across. The one in the west is as wide as a cart. The two others are narrow: whoever fights on them and is hit makes a DC 10 Dexterity saving throw or hangs from the edge.
      - **The brambles** on the wall are her doors. She steps into one and out of another. Those who burn a thicket, with 5 fire damage, close a door.
      - **The pools of sap** are his. Whoever drinks from one gets back 2d8 + 2 hit points, once for each person. Nobody pays for it. He gives it.
      - **The roots around the heart** are [[Briar Root|briar roots]]. Two are visible. The two others come up in the second round: reveal them.

      ## Clara
      If she still believes the hag, reveal her on the western root, with a mallet in her hand. She is waiting for the heart to beat, so that it hurts less. One true sentence about the thorn is enough, from anyone who helped her or her father. If nobody finds one, she strikes in the third round: the heart misses a beat, and the first pull will count for nothing.

      ## Before the first blow
      She would like to talk. Every minute is good for her, and she knows it. Those who have eaten at her table can walk past her to the heart, and she can only watch. **Let them have that moment.** Then go on to [[The fight with Mother Briar]].
    `,
  },
  fight: {
    chapter: TREE,
    title: 'The fight with Mother Briar',
    text: prose`
      Open the stat block of [[Mother Briar]] and keep this page beside it.

      ## How she fights
      - She starts with **Call the Roots**, where most of them are standing, and then stays close to the thorn.
      - She snares whoever is pulling at it, if the law of the table allows it. If it doesn’t, she sends a briar root.
      - When she is surrounded, she steps into the brambles and comes out behind the one who is casting spells.
      - She never touches somebody who has eaten with her and hasn’t hurt her. She **talks** to them, and she knows what to say.

      ## Pulling the thorn
      An action, next to the heart: Strength (Athletics) DC 15. Each try costs 1d6 piercing damage, because it is a thorn. Pulling isn’t an attack: a guest of hers stays a guest. It takes **three successes**.
      - **The first:** the heart takes a deep breath. She no longer regains hit points.
      - **The second:** the briar roots let go and lie still, and she can’t call others.
      - **The third:** it is out. She loses 30 hit points and the bark on her arms, and he wakes up.
      - Garrick’s hand, or Clara’s, counts as **two** successes. [[Garrick’s Hammer|His hammer]], used as a lever, gives advantage. So do acid and a rope with two people on it.

      ## Her name
      Whoever calls her **Ivy** uses a bonus action, and each person can do it once. She has to turn around and answer. If the one who calls also says something that was true about that child, she stands still for a moment: the next attack against her, or the next pull, has advantage.

      ## When she is at half
      > “I kept my word!” she screams. “Every word, for three hundred years! Which of **you** can say that?”

      It is true. She stops talking to them and begins to break things. She strikes at the root bridges: the narrow ones hold for two hits each.

      ## If it goes wrong
      - She doesn’t kill anyone who can still pay. Those who fall wake up in her kitchen, very old, with a plate in front of them, and the jars are in the next room.
      - The owlbear, Lucian, or Laurel may come in now, whoever the group was good to.
      - If the heart stops, the wood begins to walk that night. It is three days to Last Stump. There is still time for one more try.

      ## The end of her
      At 0 hit points, or if somebody offers it, she is what she was: small, green, cold, in shoes with holes. The players decide. She will accept any bargain, and **keep it**. When it is over, go on to [[The Grandfather wakes up]].
    `,
  },
  wakes: {
    chapter: TREE,
    title: 'The Grandfather wakes up',
    text: prose`
      > The thorn falls, and turns to dust before it reaches the bottom. For a moment there is nothing, no light and no sound. Then the heart beats. It beats like a door being thrown open, and light runs up through the wood, up and up, and far above you eight hundred years of leaves draw breath at the same time.

      He doesn’t talk. He is a tree. But everybody hears, in the voice of the oldest person they have ever loved, one word: **thanks**. Then something falls from above and lies on the heart, golden, still warm: the [[Acorn of the Grandfather]]. Reveal it.

      ## What changes
      - The jars marked “G.” burst, all of them, one after another. It sounds like applause.
      - The hedge around the house blossoms. The cat sits in front of the door and waits for somebody to decide who he belongs to.
      - The paths lie still. The one to the village takes **half a day**.

      ## The people on the way
      - **Lady Evangeline** has already heard. The hall is empty when they come by, and the music has stopped. On the throne lies a silver leaf, and under it a note: “It was a lovely evening.” If Lucian is there, he takes the lamp and closes the doors.
      - **The ravine** is only a ravine. The spiders are the size of a hand again, and very embarrassed.
      - **The owlbear** goes around. So does the group. That is how neighbours do it.
      - **Barnaby** is up a pine. This time it is because of the view.

      ## The hag
      If she is alive, she is bound to what she promised, word for word: the players may have written it themselves. If she is dead, a small ivy is growing by the heart, where she fell. The Grandfather hasn’t pulled it out. It is his wood.

      Go on to [[The gate stays open]].
    `,
  },
  home: {
    chapter: TREE,
    title: 'The gate stays open',
    text: prose`
      > The field of stumps is a field again, and somebody has put the last stump back where it belongs, in the middle of the road, with a jug of flowers on it. The gate is open. By the bonfire sits a young man in trousers that fit. He gets up, runs the whole way to you, for no reason at all, and runs back.

      ## In Last Stump
      - **Ned** is twenty-two. He has kept the blanket. Tomorrow he is going to buy candles, more than anybody needs.
      - **Audrey** follows the red thread through her hands until she has the end. It has become a good deal longer than it was. She will knit the blanket after all, with room for everybody.
      - **Clara** doesn’t hum any more. But she goes out to the edge of the wood every evening, and tells it what happened during the day.
      - **The other jars** have names on them. Some of the owners are sitting at the table. For some, there are only grandchildren. Ask the players what they do with those.

      ## Garrick
      Now everybody knows. The village has sat down in a circle and wants to hear the group before it says anything, because they were there. There is no roll for this. Whatever they say, that is what happens. If they say nothing, Clara stands up, takes the big saw, and holds out the other end to her father.

      ## What they get
      - The 100 gp, all of it. Nobody says where the other 40 came from. The peddler looks at the ceiling.
      - A house at the edge of the village, the one with the best view of the trees, for as long as they like.
      - **A place in the rhyme.** The children have already changed the last line. Let the players write it.

      > There is no log this year. They have voted on it. Audrey brings out the pie, somebody finds the fiddle, and when the fire is low you hear it, all of you, from far below the ground: slow, deep, and quite content.

      Give each person a moment to tell what their character does that night, and in the morning.
    `,
  },
  after: {
    chapter: TREE,
    title: 'If the campaign continues',
    text: prose`
      The characters are 5th-level heroes, and a tree that is eight hundred years old owes them a favour.

      - **The river.** Someone talked it into drowning a court. It was promised something in return, and nobody has paid. This spring it has left its bed and is on its way to collect.
      - **The other customers.** The peddler sold jars to three more kitchens. He has the addresses. He is not proud of it.
      - **The empty throne.** Lucian has found a letter from the elves who had left before the ball. They have grandchildren. They want to come home, and there is a lizardfolk living in the boat.
      - **The acorn.** It wants to be planted. Everyone who hears about it knows the perfect place, and two of them have brought soldiers.
      - **The cabbages.** One label in the garden had the name of one of the characters on it. The date on it is **thirty years old**.
      - **Another road.** Burke the satyr has heard of a mountain that smokes and a village with three oaks. It is “The Dragon of Mount Ash”, another ready campaign. It begins at 1st level, so make its fights harder, or begin again with new heroes.
    `,
  },
} satisfies Record<string, PageText>;

export type PageId = keyof typeof PAGES;

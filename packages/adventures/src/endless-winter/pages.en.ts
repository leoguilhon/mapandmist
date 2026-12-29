import type { PageText } from '../in-each-language.js';
import { prose } from '../prose.js';

const BEFORE = 'Before you play';
const KETTLE = '1. The Copper Kettle';
const LAKE = '2. The ice road';
const BARROW = '3. The founder’s barrow';
const BRIDGE = '4. The troll’s toll';
const GLACIER = '5. Under the glacier';
const HALL = '6. The winter jarl';

export const PAGES = {
  story: {
    chapter: BEFORE,
    title: 'The story in one page',
    text: prose`
      Three hundred years ago a frost giant found a horn that brings the snow, and he liked it so much that he never stopped blowing it. A smith called **Hilda** answered him with a drum. She beat it at the foot of his glacier until the ice broke under him, and then she founded **Smokevale** on the ground that had thawed.

      Since then the village beats the **Thaw Drum** every spring. Hardly anyone remembers why. It is a feast, there is cake.

      Last autumn the giant’s grandson, **Hargrave**, dug the **Winter Horn** out of the ice. He blows it every evening. He wants the valley frozen hard, so that his people can walk down it as they did in the old songs. And on the night before the spring feast, somebody broke into the drum house and stole the only thing that could stop him.

      That somebody was paid by **Victor Ashworth**, who sells firewood. He knows nothing about giants. He only noticed that a long winter is good for business.

      ## The road of the heroes
      - They meet at a midsummer feast in the snow, and find out that the drum was stolen.
      - They take its **ring** back from the bandits of the frozen lake.
      - They bring its **beater** out of Hilda’s barrow.
      - They get a new **skin** from a troll, who can spare it.
      - They cross the cellars of the glacier and face Hargrave in his hall, with the drum.
    `,
  },
  running: {
    chapter: BEFORE,
    title: 'Running the campaign',
    text: prose`
      It is made for **four characters, from 1st to 5th level**, and takes seven to ten sessions. There are six maps, one for each chapter.

      ## Getting ready
      - Under **Characters** there are four ready to play, all of them made for this story. Each person picks one when they join, or brings their own.
      - Under **Maps** are the six maps, with the monsters and the treasure in place. The fog covers what hasn’t been explored: reveal each part when the group gets there. What is on somebody or put away is hidden: reveal it when they find it.
      - The numbered pins open these pages. Only you can see them.

      ## Going up a level
      Don’t count experience points. Everyone goes up a level:
      - when they reach the huts on the lake (2nd);
      - when the ring of the drum is back in the village (3rd);
      - when they leave the barrow with the beater (4th);
      - when the new drum sounds for the first time (5th).

      ## More or fewer people
      - With three, take one common monster out of each fight, and give Hargrave 100 hit points.
      - With five, add one, and give Hargrave 150 hit points and a third ice mephit.

      ## Fights that don’t have to happen
      Half of what lives in this snow would rather be warm than right. The bear, the troll, the goats, the gatekeepers, the cook, and the mammoth can all be passed without a sword. Tell the players early that food, fire, and good manners are worth as much here as steel, and let the first try that makes sense work.
    `,
  },
  cold: {
    chapter: BEFORE,
    title: 'The cold and the drum',
    text: prose`
      ## The cold
      Keep it simple, and keep it on their minds.
      - On each day of travel, everyone makes a DC 10 Constitution saving throw. Whoever is dressed for the cold, or has a trick against it, has advantage. Edith lends furs to anyone who goes out.
      - Whoever fails arrives shivering and has disadvantage on their first attack roll or check in the next scene.
      - Whoever falls into water takes 5 (2d4) cold damage at the end of each turn until they are next to a fire or have dry clothes.
      - Nobody gets a long rest without a fire. There is always a place for one, if somebody looks for it.

      ## The three parts of the drum
      - The **ring**, of ash wood and iron: the bandits have it. See [[6. The barge in the ice]].
      - The **beater**, which Hilda took to her grave: see [[10. The founder]].
      - The **skin**. The old one was made of troll, which mends itself. That is how it lasted for three hundred years, until somebody used fire: see [[14. At home with Bertram]].

      ## The rhythm
      **Three strikes, a breath, one strike.** Beat it on the table the first time Sybil teaches it, and ask the players to answer. It opens Hilda’s door, it cracks the ice, and it is how the last fight is won. By then they should all know it by heart.
    `,
  },
  people: {
    chapter: BEFORE,
    title: 'Who is who',
    text: prose`
      ## In Smokevale
      - **Edith**, who keeps the Copper Kettle. Long, dry, sixty, two front teeth short. She says little and has counted every log in the village.
      - **Grandmother Sybil**, eighty-eight, keeper of the drum. Almost deaf: she hears with her feet. She has beaten the thaw seventy-one times and is very angry about this year.
      - **Victor Ashworth**, merchant of firewood. Fur coat, warm hands, a kind word for everyone. He gives credit gladly and writes it all down.
      - **Neil**, the stable boy, seventeen, who believes that he will be blamed for everything. He is usually right.
      - **Evan**, the best hunter in the valley. He went up in the spring to see where the snow comes from, with two woodcutters. None of them came back.

      ## On the way
      - **Martha Kane**, chief of the sled bandits. She used to be a bargewoman and knows ice better than people. She keeps her word, when somebody gets it out of her.
      - **Hilda**, dead for two hundred and fifty years and still in charge.
      - **Bertram**, a troll with a bridge, a bad back, and nobody to talk to.

      ## On the glacier
      - **Gareth and Owen**, the ettin at the gate. Gareth, the head on the left, says yes to everything. Owen doesn’t.
      - **Boyd**, the ogre who cooks, and **Frostwing**, the young white dragon that he keeps in the pantry so that the meat stays fresh.
      - **Hargrave**, the jarl. Patient, polite, and enormous. He doesn’t hate the village. He speaks of it as one speaks of a path that needs clearing.
    `,
  },
  feast: {
    chapter: KETTLE,
    title: '1. A midsummer feast',
    text: prose`
      > There are paper flowers on every beam and snow on every windowsill. In the middle of the room a copper kettle as big as a calf hangs over the fire, and the whole village sits around it in coats, singing a song about haymaking. A long grey woman hands you four bowls. “Midsummer,” she says. “Try to look warm.”

      The characters got stuck here: the pass closed behind them three days ago. Let each player say where theirs was going and what they have already burned to keep warm.

      ## What may happen
      - Everybody has to wear a [[Paper Flower Crown|crown of paper flowers]]. The one that Neil offers is made of a love poem, and he wants it back. Reveal it.
      - There is a contest of who can stand outside the longest in a shirt. It is a Constitution check, three times, DC 10, 12, and 14. The record belongs to a goat.
      - Victor Ashworth buys a round for everyone, asks each stranger’s name, and remembers it. He is the only one in the room who isn’t wearing a coat indoors.
      - When it is time for the last verse, the one with the drum, nobody sings it. An old woman in the corner, [[Commoner|Sybil]], stamps the rhythm with her foot, alone: three times, a breath, one more. Then she stops too.

      When someone asks about the drum, or when the talk cools down, the horses start to scream. Neil runs in with one boot: “**Wolves! In the stable! The door won’t close!**”

      Go on to [[2. The wolves in the stable]].
    `,
  },
  talk: {
    chapter: KETTLE,
    title: 'Talk by the kettle',
    text: prose`
      Whoever asks around, or gives up a seat near the fire, hears one of these.

      - “Every evening, just when it gets dark, there is a sound up there. Long and low. My wife says it is the wind. The wind doesn’t take a breath in the middle.”
      - “Evan went up to have a look, in spring. Well, in what should have been spring. He took two woodcutters and my good rope.”
      - “The snow is no good for the bandits either, they say. They have moved out onto the lake. With sleds! And always so much wood on them.”
      - “A cord of wood was two silver pieces last year. Now it is two gold. Victor is a saint, he lets us pay later.”
      - “There’s a troll at the old bridge. My grandfather paid him with a joke once. It wasn’t even a good joke.”
      - “Ask Sybil about the drum. Loudly. And stand where she can see your mouth.”

      All of it is true, except that Victor is a saint.
    `,
  },
  stable: {
    chapter: KETTLE,
    title: '2. The wolves in the stable',
    text: prose`
      > The stable door hangs from one hinge and the snow blows in with you. A mule stands with its back in the corner, kicking at everything. Between you and the horse there are three grey shapes, so thin that you can count their ribs, and none of them looks away.

      Three [[Wolf|wolves]]. They are starving: the deer have left the valley.

      ## The fight
      - They go for the horse, not for people. They only turn on whoever hurts one of them or stands in the way.
      - They fight together: remind yourself of their advantage when a friend is next to the target.
      - The lantern by the southern wall can be thrown into the straw. It keeps the wolves off, and the owner of the stable will talk about it for years.
      - When two have fallen, the third one runs.

      ## Without a fight
      A ham from the kitchen, or 5 days of rations, thrown out into the snow takes all three of them away. Wisdom (Animal Handling) DC 12 gets the same with less food and more courage. Dorte or anyone who knows animals can tell that wolves never come this close, and that something big has pushed them down the mountain.

      ## The door
      It didn’t break tonight. Someone took out the pins of the hinges weeks ago and put them back badly. Intelligence (Investigation) DC 10: a sled was pulled through here in a hurry, and its tracks, frozen hard under the new snow, lead to the **round house** behind the stable. Neil goes pale. “That’s where the drum is. **Was.** Please don’t say it was me.”

      Go on to [[3. The empty drum house]].
    `,
  },
  drumhouse: {
    chapter: KETTLE,
    title: '3. The empty drum house',
    text: prose`
      > It is a round wooden room with a banner on each side and a stand in the middle, for something the size of a cartwheel. There is nothing on it. The back wall has been broken from the outside, and through the hole comes snow, moonlight, and a small, nasty giggle.

      An [[Ice Mephit|ice mephit]] has made its nest under the roof. It breathes frost at the first person who comes in, calls them names, and flees through the hole at half its hit points. It is alone, and it isn’t brave.

      ## What the village kept quiet
      Neil tells it, or anyone who is asked. The drum disappeared on the night before the spring feast. The elders decided to say that it was being mended, so that nobody would lose heart. That was three months ago.

      ## What can be found
      - On the stand there is a [[Piece of a Drum Skin|piece of the drum skin]], cut with shears and burned. Whoever did it wanted the drum destroyed, not sold.
      - Wisdom (Survival) DC 10: two sleds, heavy on the way out, going down to the **frozen lake**.
      - Intelligence (Investigation) DC 13: among the splinters there is a chip of birch bark with a **log** stamped on it. It is the mark of Victor’s wood. In this village it is on everything, so it proves nothing yet.
      - If the mephit is caught, it sells what it knows for its life: “The big one blows, we dance! Every evening! He says that the drum is **gone**, and he laughed so much that the roof fell on us.”

      Take the group back to the fire. Someone there has waited three months to be asked. Go on to [[What Sybil knows]].
    `,
  },
  council: {
    chapter: KETTLE,
    title: 'What Sybil knows',
    text: prose`
      > The old woman turns the piece of skin over and over. She doesn’t cry. She takes off one shoe, puts her bare foot flat on the floor, and waits. Far away, so low that the bowls tremble before anyone hears it, something sounds: one long note, a breath, another one. “There,” says Sybil, much too loud. “**That** is why we have a drum, you donkeys.”

      ## What she tells
      - It isn’t a feast. It never was. A frost giant’s horn made a winter that had no end, and Hilda Hammond broke it with that drum.
      - The drum has three parts: a ring, a skin, a beater. The beater they use at the feast is only a stick. **Hilda took the real one with her.**
      - The skin came from “a neighbour”. She has never known what that means.
      - Someone blows the horn again. As long as he does it every evening, the snow stays.

      She teaches them the rhythm. She makes everyone at the table beat it until it is right.

      ## What the village offers
      - **Edith** puts four small bottles on the counter, a [[Potion of Healing]] each, and lends furs and two pairs of snowshoes. The bottles are hidden on the counter of the map.
      - The village has 80 gp in a jar and gives all of it to whoever brings back the summer.
      - **Victor** shakes his head sadly. He says that the lake is certain death, that the drum is surely at its bottom, and that he will gladly pay each of them 10 gp to stay and chop wood where it is safe. Wisdom (Insight) DC 13: he means it. He really wants them to stay.

      In the morning Neil has a sled ready, and the mule to pull it. Go on to [[A race on the ice]].
    `,
  },
  race: {
    chapter: LAKE,
    title: 'A race on the ice',
    text: prose`
      > The lake is so wide that the far shore is only a grey line. The wind has swept it clean, and under your feet the ice is black and goes down and down. The mule steps on it as if it were somebody’s good carpet. Then it raises its ears. Behind you, two sleds with sails come out of the snow, fast.

      There is no map: tell it, and let everyone do something. Four [[Bandit|bandits]] on two ice sleds want the mule, the sled, and whatever is on it.

      ## The race
      It takes three rounds. In each one, whoever drives makes a Wisdom (Animal Handling) or Dexterity check, DC 12, and the others help however they can think of. Two successes out of three and the group gets away.
      - Rope between two poles, spilled oil, a spell, an arrow through a sail: a good idea counts as one success and doesn’t need the driver.
      - Each failure brings one sled alongside, and two bandits jump over.
      - Whoever falls off slides 30 feet, with great dignity, and has to be picked up.

      ## The sound
      In the last round the ice **sings**: a long crack runs under everyone. The bandits throw themselves flat at once. Whoever copies them learns the first rule of the lake: spread your weight, and crawl.

      ## Afterwards
      Any prisoner tells the same: they work for Martha Kane, who winters in a barge that froze on its way over. They fetch wood “for a gentleman” and sell half of it back. The drum? “Ask Martha. She keeps that ring by her bed. She says that it’s the only thing on this lake that never gets frost on it.”

      **Everyone reaches 2nd level.** Show the map of the lake and go on to [[4. The fishing huts]].
    `,
  },
  huts: {
    chapter: LAKE,
    title: '4. The fishing huts',
    text: prose`
      > Three little huts stand out on the ice, with a crooked chimney between them. They used to belong to fishermen. Now there is firewood stacked against every wall, a loaded sled, and four people around a fire arguing about whether a pike can hold a grudge. Beyond them, dark against the snow, a whole barge leans in the ice.

      Three [[Bandit|bandits]] and a [[Thug|thug]] called Garth. One of the bandits is asleep in the hut to the north.

      ## Ways past
      - **Quietly**: the wind covers steps, but there is nothing to hide behind. Dexterity (Stealth) DC 13, or DC 10 for whoever crawls in the grey snow with something white over them.
      - **As guests**: they have been waiting for a week for the sled with the brandy. Charisma (Deception) DC 12, and they will even help to unload.
      - **Fighting**: Garth hits, the others shoot from behind the huts. If the fight lasts more than three rounds, the barge raises its gangway, and Martha can’t be surprised.

      ## The ice
      - The three **dark patches** on the map are thin. Whoever steps on one hears it. Whoever stays for a whole turn, or runs, makes a DC 12 Dexterity saving throw or falls in. To climb out: Strength (Athletics) DC 12, or a friend with a rope.
      - A strong blow on the ice, or any fire spell, opens a hole 5 feet wide.
      - The fishing holes are big enough for a halfling. Someone always asks.

      ## In the huts
      Dried fish for ten people, furs, a set of dice made of pike bones, and 22 gp under a loose board. The cook’s notebook says who comes to fetch the wood: “C.’s man, every ninth day”.
    `,
  },
  den: {
    chapter: LAKE,
    title: '5. The bear and the boy',
    text: prose`
      > The wind has pushed the ice up against the southern shore in big blue slabs, as if someone had dropped a mirror. Between them there is a hollow, and in the hollow something breathes. In front of it lies an overturned sled. A voice whispers from a crack that is much too narrow for a person: “Don’t shout. **Please** don’t shout.”

      A [[Polar Bear|polar bear]] sleeps in the hollow. She has no cubs and no plans. She is only very big and very hungry.

      The voice is **Lucas**, a [[Bandit|bandit]] of nineteen, on his third day in the crack. He wanted to leave the gang and take a sled along.

      ## Getting him out
      - Silently: Dexterity (Stealth) DC 12 for whoever goes near. He is stuck and needs a pull: Strength DC 12, or some of the fat from the bear’s last meal.
      - With food: 20 pounds of fish keep her busy for a good while. The huts are full of it.
      - If she wakes up, she stands up first, which takes a full round and is worth describing. She doesn’t leave the hollow for more than 60 feet.
      - She breaks thin ice wherever she steps. A clever group can let the lake win this fight.

      ## What Lucas knows
      - Martha sleeps badly, since the horn. She would like to stop, and doesn’t know how one stops.
      - The back of the barge has a rotten plank, on the northern side, just under the woodpile. One can squeeze through: it leads into the cabin.
      - He was there when they got paid. “A man with warm hands. He shook all of ours. Who does that?”

      In the sack that fell from the sled there are a [[Potion of Healing]], rations for four days, and one single skate.
    `,
  },
  barge: {
    chapter: LAKE,
    title: '6. The barge in the ice',
    text: prose`
      > She was called the Good Intention; you can still read it on the stern. The ice has lifted her a hand’s breadth and holds her there, crooked, like a tooth. Firewood is stacked on deck where the grain used to be. In the lit window of the cabin somebody sits, mending a glove that has only two fingers.

      **Martha** is a [[Bandit Captain|bandit captain]]. Two [[Bandit|bandits]] are on deck with her crew’s only crossbow.

      ## The fight
      - Martha fights at the narrow door of the cabin, where only one can reach her. When she loses half her hit points, she steps back, lowers the sword, and says a price.
      - The deck is icy: whoever runs on it makes a DC 10 Dexterity saving throw or slides into the railing.
      - The barge is held by the ice alone. Four strong blows at the bow, or a big fire, and she drops with a groan. Everyone aboard falls down, and the bandits run for the shore.

      ## Without a fight
      She will talk to anyone who comes in through the front with open hands. She has seen the weather get worse with every payment, and she isn’t stupid.
      - Charisma (Persuasion) DC 14, or DC 10 for whoever brings Lucas back alive or tells her about the horn, and she gives up the drum for nothing.
      - Otherwise she wants 60 gp, or the mule. She won’t say why the mule.

      ## What is here
      - The [[Ring of the Thaw Drum]], in the corner by the bed. She never sank it: “It hums when the horn blows. I’m not throwing something **alive** into a lake.”
      - On the table, a [[Letter with a Log on the Seal|letter with a log on the seal]]. She kept it for a rainy day.
      - In the chest on deck: 80 gp, two potions of healing, and the [[Boots of the Winterlands]] that belonged to the last captain.

      With the ring on the sled, go on to [[The price of firewood]].
    `,
  },
  price: {
    chapter: LAKE,
    title: 'The price of firewood',
    text: prose`
      > Smokevale is quiet when you come back. In front of the Copper Kettle people stand in line, with coins in their hands, and at the end of the line Victor Ashworth writes in his book. He sees the ring on your sled. He puts down his pen very carefully, as one does with something that might go off.

      ## Showing him up
      There is no fight here, unless someone insists: he has no guards, only customers. He has an answer to everything. Let the group take his answers apart.
      - “A forgery.” The letter is written with the same green ink as his book.
      - “Anyone can use my seal.” Martha, Lucas, or any prisoner knows his hands.
      - “I kept you all warm!” Edith, who has counted every log, says a number very quietly. It is what the village has paid since the drum disappeared.

      When they have two good reasons, or succeed at a DC 13 Charisma check, the whole line turns around and looks at him.

      ## What becomes of him
      The village asks the characters, since they found out. Whatever they say is done.
      - He can open his store, burn his book, and carry wood to every door until the summer. Sybil likes this one.
      - He can be sent away over the lake, on foot. He won’t get far, and everyone knows it.
      - He can come along. He is of no use at all, but he has two sleds and is really ashamed.

      He never knew about the giant. When he hears the horn that evening and understands what it is, he sits down in the snow.

      ## What comes next
      Sybil puts both hands on the ring and hums. Two parts are missing. The beater lies in the **white hill**, a day to the north, with the woman who made it. **Everyone reaches 3rd level.** Go on to [[The way to the white hill]].
    `,
  },
  whitehill: {
    chapter: BARROW,
    title: 'The way to the white hill',
    text: prose`
      > There are no more tracks but yours. The forest has gone silent the way a room does when somebody has just left it. Now and then a branch lets go of its snow, and all of you turn around.

      One day of travel, without a map. Use one or two of these.

      - **The deer.** Forty of them stand between the trees, white with frost, and don’t move. They are alive. Whoever goes near can walk among them and touch them. If somebody beats Hilda’s rhythm, even softly, they shake off the frost all at once and run. It is the first time that the players see what it does.
      - **The shelter.** Evan, the hunter, slept here in spring. He cut a mark for each day into a post, and under the last one there is a drawing: a footprint, with a man lying inside it for scale.
      - **The white-out.** The storm comes without warning. Wisdom (Survival) DC 13 to find shelter in time. Whoever leads the way badly brings everyone in shivering, as described in [[The cold and the drum]].
      - **The horn.** They hear it at dusk, much closer now. The snow, which was falling straight down, turns around and goes **up** for the length of one breath.

      ## The hill
      It is round, too even, and has no snow on its top, as if somebody had put a warm hand on it. The door is on the western side. It is open. The frost on the threshold shows many footprints that go in, and none that come out.

      Show the map and go on to [[7. The frozen guests]].
    `,
  },
  guests: {
    chapter: BARROW,
    title: '7. The frozen guests',
    text: prose`
      > The hall is round in the middle and blue all over. A great drum is carved into the floor, with rings like a tree’s. Along the walls stand seven blocks of ice, higher than a man, and in each one there is a shadow with its arms half raised. The last shadow is twice as big as the others. In front of you, to the east, there is a stone door without a handle.

      Six [[Zombie|zombies]] and an [[Ogre Zombie|ogre zombie]]. Hargrave sent them in the autumn to break the beater. The barrow froze them where they stood.

      ## The door that listens
      Above it is written: **“Knock as I knocked.”** It opens to the rhythm: three strikes, a breath, one strike, loud, on the drum in the floor. That is the easy part.
      - The drum in the floor must be struck by **four different hands**, or the same person four times, moving from ring to ring. Each strike takes an action.
      - **Each strike cracks one block of ice**, the nearest one. The zombie in it is free at the end of the round.
      - The ogre’s block only breaks with the last strike.
      - A wrong rhythm cracks a block too, and the door stays closed.

      ## Being clever about it
      - One can deal with the zombies first, one at a time: a block breaks with 10 damage, and whoever is inside loses the first turn. Six short fights are tiring, but fair.
      - Fire melts a block quietly. Water poured on a block seals it again for ten minutes.
      - The bodies go for whoever is striking the drum. The others can hold them back, and that is the scene: one plays, the rest keep the time.
      - The doors to the north and the south are ordinary ones. The answer to most questions is behind the first one.

      ## Exits
      - North: [[8. Hilda’s smithy]].
      - South: [[9. The room of bowls]].
      - East, once it opens: [[10. The founder]].
    `,
  },
  smithy: {
    chapter: BARROW,
    title: '8. Hilda’s smithy',
    text: prose`
      > They buried her with her whole workshop. The anvil is there, and the bellows, and a shelf with books that nobody has opened in a long while. In the forge a fire is burning. There is no wood in it, and nobody has fed it for two hundred and fifty years. It seems to be in a good mood.

      Nothing here is hostile. It is a place to get warm, think, and take a short rest: nothing from the hall comes in while the fire burns.

      ## What there is
      - [[Hilda’s Workbook]], on the bench. It has the rhythm in it, in case somebody forgot, and a very odd drawing of a troll. It explains where the skin of the drum came from.
      - A leather apron with a pouch and 30 gp in it, old coins with a face that nobody knows. The pouch is hidden: reveal it to whoever searches.
      - The anvil rings when touched. Whoever strikes it hears, a moment later, the same note from the other side of the eastern wall. Someone is there, and is listening.

      ## The fire
      It is Hilda’s, and it likes smiths, cooks, and whoever else works with heat. If somebody does something kind for it, such as a log, a song, or a polite word, it lets one spark jump onto a torch or a weapon. For the next hour that flame burns without heat, can’t be blown out, and adds 3 (1d6) fire damage to each hit. The ogre in the hall is a good moment for it.
    `,
  },
  bowls: {
    chapter: BARROW,
    title: '9. The room of bowls',
    text: prose`
      > Four big clay bowls, all empty. There are names around their rims, scratched in with a nail, and beside each name a year. The last year is a hundred and twelve winters ago. Two candles are burning on a long table. Someone sits behind it, so faint that you see the wall through her, and doesn’t look up from the list. “**Late**,” she says.

      A [[Specter|specter]]. She was the first keeper of the barrow, and she still notes who brings something and who doesn’t. For a hundred and twelve years nobody has.

      ## Getting along with her
      - Whoever puts something in a bowl is written down and left alone. It doesn’t matter what it is, but it has to **matter to the one who gives it**. Ask the player why. The candle in front of her grows a little.
      - When all four bowls have something in them, she puts down the pen, reads the list aloud from the first name to the last, and fades away smiling. The dead in the hall lose their first turn in every fight from then on: someone finally counted them in.
      - An apology for the village, honestly meant, is worth one bowl.

      ## If they rob her
      She screams, puts out both candles, and attacks. She goes through walls and always comes back for the one who took something.

      ## The chest
      45 gp, a [[Potion of Healing]], and a [[Ring of Warmth]]. They are gifts for Hilda. Whoever asks for them gets them: “It’s what they are there for. **Sign here.**”
    `,
  },
  hilda: {
    chapter: BARROW,
    title: '10. The founder',
    text: prose`
      > The stone door sinks into the floor, and it is as if somebody had opened an oven. The room beyond is golden. Two fires burn in stone bowls. On a tomb without any decoration lies a carved woman with big hands, and in front of it stands the same woman, in an apron, with her sleeves rolled up. She looks at each of you, from the boots upward. “You are **not** from the village”, says Hilda.

      A [[Ghost|ghost]]. She doesn’t attack anyone who doesn’t attack her or lay hands on the tomb without asking.

      ## What she wants to know
      She won’t give the beater to just anyone. She asks three questions. There is no wrong answer except a false one: Wisdom (Insight) tells her at once.
      - “Who made the noise out there, and who protected him?”
      - “What will you do with the giant when the ice breaks?”
      - “And if it doesn’t break?”

      If they lie, she sighs and lets them try again, but the liar has to put another log on the fire, with their bare hands: 3 (1d6) fire damage.

      ## What she tells
      - Hargrave’s family wears the winter like armor. **Steel slides off it. Fire doesn’t. And when the drum sounds, it cracks.** One strike isn’t enough: somebody has to keep the beat while the others fight.
      - A blue fire burns in the hall and heals him. Cold fire, the opposite of hers. The drum puts that out, too.
      - The skin: “From the troll, of course. At the bridge. He’s a dear. He doesn’t miss it, it grows back! **Bring him something hot.**”
      - The horn isn’t evil. It is for one night in the year, so that the seeds can sleep. Nobody has ever told the giants that part.

      ## The beater
      [[Hilda’s Beater]] lies on the tomb. It is also a very good **+1 mace**. When someone takes it, both fires bow.

      **Everyone reaches 4th level.** Go on to [[Up to the pass]].
    `,
  },
  pass: {
    chapter: BRIDGE,
    title: 'Up to the pass',
    text: prose`
      > The road climbs beside a frozen stream, and the trees get smaller and stay behind, one by one. Here the snow has never melted, not even in the good years. In the evening the whole sky turns green for a while, without a sound, and you can see your breath in it.

      Two days, without a map. Use one or two of these.

      - **The footprint.** It is as long as a bed, and a small pond has frozen in it. Someone has skated on it. There are marks of two blades, small ones, and they stop right in the middle.
      - **The avalanche.** The slope above them groans. Everyone chooses: run, DC 13 Dexterity, or hide behind a rock, DC 13 Strength to hold on. Whoever fails takes 10 (3d6) bludgeoning damage and has to be dug out. Whoever thinks of beating Hilda’s rhythm **before** it falls brings it down on the other side.
      - **The peddler.** A gnome called Quentin sits in a barrel on runners, pulled by six very offended geese. He buys and sells ordinary things for one and a half times their price, and knows Bertram well: “Don’t **fight** him. He grows back and then he’s sad. Ask about his back.”
      - **The supper.** If they know that the troll likes something hot, let them plan it. A kettle, a spice, a stolen goose. Whatever they carry up will matter.

      ## The bridge
      On the second evening they stand before the gorge. It is so deep that the river at the bottom looks like a ribbon that somebody dropped. There is only one bridge.

      Show the map and go on to [[11. The customs house]] or straight to [[12. The toll]].
    `,
  },
  customs: {
    chapter: BRIDGE,
    title: '11. The customs house',
    text: prose`
      > When there was still a king, somebody sat here with a stamp. The roof is gone. Over the door hangs a shield with a goose on it, or perhaps an eagle by a bad carver. Inside, three pointed little figures are playing at being officials. One of them holds up a shard of ice. “**Papers!**”

      Three [[Ice Mephit|ice mephits]]. They found a stamp and have been drunk with power ever since.

      ## Dealing with them
      - They let through whoever hands them any piece of paper at all, with a serious face. They stamp it, on both sides, and on the hand.
      - Charisma (Intimidation) DC 12 sends them away: they are cowards, they only look like splinters.
      - In a fight they breathe frost, all at once, and then fly in circles. Each one bursts when it dies: whoever is within 5 feet makes a DC 10 Dexterity saving throw or takes 4 (1d8) slashing damage. It is best not to stand together.
      - They work for Hargrave, badly. If one escapes, the guards of the glacier know that somebody is coming.

      ## What is left of the kingdom
      - The chest of the customs: 55 gp in coins of six countries, a [[Potion of Climbing]], and a [[Potion of Healing]].
      - A list of tariffs, carved into the wall. “Cart: 2. Horse: 1. Dragon: by arrangement.” In the last line somebody has added, in very large and careful letters: “**A story: free.**” That was Bertram.
      - The view. From here one sees the bridge, the beam across it, and a very big back in a blanket.
    `,
  },
  toll: {
    chapter: BRIDGE,
    title: '12. The toll',
    text: prose`
      > In the middle of the bridge the wind takes hold of you. At the end of it there is a beam across the way, and beside the beam a bowl with a few coins, and behind the bowl a troll. He is green, and as tall as a door on top of another door. He has a blanket around his shoulders. He clears his throat, looks at his palm, where he has written something down, and reads: “Halt. Who. Goes.”

      **Bertram** is a [[Troll|troll]]. He could tear the whole group apart. He would much rather not, because then there would be nobody again.

      ## The toll
      One of these from the group, whatever they choose:
      - 5 gp for each. He counts them twice, moving his lips.
      - A story, a joke, or a song that he doesn’t know. Charisma (Performance) DC 10, and with something really good don’t roll at all.
      - Help with his back. He can’t reach it. Something is **stuck** there.

      ## If they go at him
      - He fights with his eyes shut and cries. He regains 10 hit points at the start of each of his turns, unless fire or acid has burned him.
      - He throws whoever he catches off the bridge only if he is really afraid. There is snow on a ledge 20 feet below: 7 (2d6) bludgeoning damage and a long climb.
      - If they beat him, his skin can be used all the same, but it doesn’t mend itself. The drum will last for one battle and no longer. Tell them so: Hilda’s book is clear about it.

      ## If they are kind
      He is so surprised that he forgets the rest of his text. He invites them in, at once, all of them: “I have **chairs**.” Then he hears bleating from above and pulls the blanket over his head. Go on to [[13. The goats on the ledge]].
    `,
  },
  goats: {
    chapter: BRIDGE,
    title: '13. The goats on the ledge',
    text: prose`
      > Three goats stand on the rock above the road, each as big as a pony, and look down like a jury. The largest one stamps. A stone comes loose, rolls down the slope, and hits the troll’s front door with a sound that he clearly knows by heart.

      Three [[Giant Goat|giant goats]]. They have been at it for eleven years. Nobody knows who started it.

      ## Why it matters
      Bertram doesn’t sleep because of them, and a troll who doesn’t sleep doesn’t grow back properly. “If I give you my skin and **they** come…” He would do anything to have peace with them. He has already tried saying sorry. They ate the letter.

      ## Making peace
      - Wisdom (Animal Handling) DC 14, or a spell to talk with animals. They want the grass on the southern slope, which is right behind his cave, and they think that he is guarding it. He thinks that they are guarding the road.
      - Clearing the snow from that slope takes an hour of shovelling, or one good fire spell. Then they walk past everyone, chins up, and never look at the bridge again.
      - Leading one away on a rope only works with the biggest. Strength (Athletics) against its +3. The others follow whoever wins.
      - The fight: they charge from above, one after the other, and try to push people off the ledge, 10 feet down. They respect whoever stays on their feet, and at the second fallen goat they run.

      Dorte, or whoever knows animals, notices that they are thin as well. Up here, too, the winter is taking everything.

      When it is quiet, Bertram stands in his door and listens. “Is it always **this** quiet?” Go on to [[14. At home with Bertram]].
    `,
  },
  mumble: {
    chapter: BRIDGE,
    title: '14. At home with Bertram',
    text: prose`
      > It is warm, it smells of smoke and wet dog, and everything is much too big or much too small. There are four chairs around the fire, of four different kinds. He has collected them for years, in case somebody came. He dusts one off with his blanket and holds it out to the smallest of you.

      ## His back
      Between his shoulders sits the tip of a lance, black with frost. One of Hargrave’s hunters left it there in spring, when Bertram refused to let them over the bridge. Strength DC 14 or Wisdom (Medicine) DC 13 gets it out. He shouts once, so that snow falls from the ceiling, and then he moves his arm in a circle, very slowly, and laughs for the first time.

      ## The skin
      He knows the drum well: “That’s **Grandpa!**” He is proud of it. He gives his own skin without a second thought, provided that:
      - he gets a hot supper first, a real one, with everybody at the table;
      - nobody uses fire while they take it;
      - he may hear the drum when it is done.

      It takes a sharp knife, a strong stomach, and about as long as a haircut. He talks about the weather in the meantime. Reveal the [[Troll Skin]]. By the morning he has a new one, a little pinker.

      ## What he knows about the glacier
      - The gate is guarded by **Gareth and Owen**, who never agree. Whoever gets them to argue can walk past.
      - The cook is afraid for his job. The cook’s dragon is just cold and bored.
      - His cousin used to carry stones there. He says that the terrace, where the horn hangs, “is only ice, all the way down”.

      ## The sack
      What he has earned in twenty years: 140 gp, two potions of healing, and a [[Javelin of Lightning]] that someone left in a hurry. He offers it. He has no use for it, and there are no shops.

      Go on to [[The new drum]].
    `,
  },
  drum: {
    chapter: BRIDGE,
    title: 'The new drum',
    text: prose`
      > The ring lies in the middle of the cave, and all of you kneel around it. The skin is stretched over it, still warm, and pulls itself tight as if it remembered how. The last knot holds. Nobody says anything. From outside, from far above, comes the horn, and the fire ducks.

      ## Putting it together
      Let each character do one part of the work, and ask how: stretching, tying, sewing, tuning. No checks. Somebody will get their hands dirty, and somebody will give orders.

      Then reveal the [[Thaw Drum]] and ask **who strikes first**. Beat the rhythm on the table together.

      > Three. A breath. One. For a moment nothing happens. Then, in the whole gorge, from the top to the bottom, the ice answers. The waterfall groans, a crack runs through it as if somebody had drawn it with a ruler, and a thin thread of water begins to run. It is the first running water that you have heard in months.

      Bertram cries, blows his nose in the blanket, and says that Grandpa sounded deeper.

      ## What it does
      - Anyone can beat it with an action. Until the end of that person’s next turn, whatever is made of ice or wears it is weaker. Explain it now, so that they can plan: **somebody beats, the rest fight, and they can take turns**.
      - Hargrave has heard it too. That evening the horn blows twice.

      ## Bertram
      He would like to come. He is also terribly afraid. If they ask him, he stays at the bridge and keeps it open for the way back. If things go badly in the last fight, he can be the one who suddenly stands in the door.

      **Everyone reaches 5th level.** Go on to [[The white road]].
    `,
  },
  whiteroad: {
    chapter: GLACIER,
    title: 'The white road',
    text: prose`
      > Behind the bridge the world has two colors. The glacier lies between the peaks like something that is asleep, and it is so big that you walk toward it for a whole day and it doesn’t get any closer. Then you are standing in front of it, and it is higher than any tower. On top there is a light, blue and small, like a star that has come too low.

      One day, without a map. Use one of these, or two.

      - **The crevasse.** The snow gives way under the third in line. DC 13 Dexterity saving throw, or they hang over a blue nothing. Strength (Athletics) DC 13 for whoever holds the rope. Down there, in the ice, one sees the giant whom Hilda defeated, standing, with his mouth open. He is **bigger** than Hargrave.
      - **The road of stones.** Someone has moved boulders to the sides, in two neat rows, all the way down to the pass. It is a road, and it is almost finished. It leads to Smokevale.
      - **The patrol.** Two [[Ogre|ogres]] pull a sled loaded with frozen fish. They complain about the food, the cold, and the cook. The group can hide, hold them up, or simply help to push: ogres don’t ask many questions of those who push.
      - **The horn from nearby.** At dusk. This time one feels it in the teeth. DC 12 Constitution saving throw, or no feeling in the fingers until there is a fire: disadvantage on whatever needs them.

      ## Two ways in
      - The **gate** at the foot, where the sleds go in: see [[15. Gareth and Owen]].
      - Over the top, up the wall of ice. It takes three Strength (Athletics) checks, DC 15, and leads straight to [[21. The terrace]], without the prisoners, the allies, and what they know. Let the group see that people’s smoke is rising from below before they choose.
    `,
  },
  gate: {
    chapter: GLACIER,
    title: '15. Gareth and Owen',
    text: prose`
      > The cave is as high as a church. In front of a gate made of whole trees sits a giant with two heads, warming four feet’s worth of toes at a fire. “Somebody’s coming”, says the left head, pleased. “No”, says the right one, without looking.

      **Gareth and Owen** is an [[Ettin|ettin]]. Gareth, on the left, is friendly and believes everything. Owen is clever and in a bad mood. They have had one body for forty years, and one blanket.

      ## Getting past
      - **Setting them against each other.** Every question works, if it needs an answer from both. Charisma (Deception or Persuasion) DC 13, with advantage for a really good question. “Are you two brothers?” has kept them busy for a whole winter once. After three successes they are rolling on the ground, and nobody is looking at the gate.
      - **Being expected.** Gareth lets anyone in who brings something for the kitchen. Owen wants to know why they are so small. “There was more of us when we set out” is an answer that he respects.
      - **At night** one head always sleeps. If it is Owen’s turn, a friendly word is enough.
      - **Fighting.** It is the hardest fight before the last one. The ettin guards the gate and doesn’t follow anyone outside. Fire makes both heads agree for once: they back away from it. When half its hit points are gone, Gareth wants to give up. Owen doesn’t. The ettin attacks only once in each turn from then on.

      ## If there is an alarm
      The gate slams shut, and the berserkers from the cells come. The wolves start to howl. Hargrave hears it, puts his feet up, and waits: he has all the time in the world.

      The gate leads into a long tunnel. The doors along it are only openings, made for giants, with plenty of shadow at their feet.
    `,
  },
  kennel: {
    chapter: GLACIER,
    title: '16. The kennel',
    text: prose`
      > You smell them first. Straw, old meat, and something like a cold night. Two white wolves lie there, each as big as a horse, and the breath comes out of their mouths as snow. One raises its head. “**Two legs**,” it says, slowly, in a voice like gravel. “Not giant. Not food. Not yet.”

      Two [[Winter Wolf|winter wolves]]. They speak, they think, and they are bored to death. There is a chain on the wall, but nobody has dared to put it on them for a long time.

      ## Talking
      They serve Hargrave because he promised them the valley: deer, sheep, and no more hunters. They don’t trust him. Nobody has seen a deer for months.
      - Tell them that the deer are **frozen** in the forest, all of them, and they look at each other for a long time. Without a check they leave for the night, “to look”. If it is true, and it is, they don’t come back.
      - Charisma (Persuasion) DC 15 for any other good reason. They like honesty and despise flattery.
      - They want something in return: that no hunter of Smokevale raises a bow against them in the first year. Evan can promise it, if he is there.

      ## Fighting
      They breathe frost in a cone, both on the same round, and then bite whoever fell. They are quick, they work together, and fire is all that they are afraid of. The narrow passage to the south is the best place to receive them, one at a time. The noise brings the ice mephit from the tunnel, which only watches and shrieks.

      ## In the straw
      A belt pouch with 35 gp, and the collar of a sheepdog, with a name on it. The wolves say that they didn’t eat it. “He is the small one who **left**. We let him.”
    `,
  },
  kitchen: {
    chapter: GLACIER,
    title: '17. The kitchen',
    text: prose`
      > A pot stands over a sad little fire, and one could bathe in it. An ogre in an apron stirs it, tastes it, and groans. On a chain beside him sits a young white dragon, no bigger than a big dog, blowing on a side of beef with half-closed eyes. “**More**,” says the ogre. The dragon rolls its eyes and blows.

      **Boyd** is an [[Ogre|ogre]], and **Frostwing** is a [[White Dragon Wyrmling|white dragon wyrmling]].

      ## The cook
      Hargrave has sent back the soup three days in a row. The last cook ended up in the soup. Boyd needs help much more than he needs a fight.
      - Whoever makes the soup better has a friend. Wisdom or Intelligence DC 13, with advantage for a cook, and with any spice at all it works without a roll: he has only ever used salt, and he thought that it was snow.
      - Grateful, he tells them about the hall: where the blue fire burns, where the pillars are cracked, and that the jarl hates it when somebody walks **under** the tables.
      - The soup goes up to Hargrave. What goes into it is up to the group. A strong sleeping draught, or half the spice sack, gives him disadvantage on attack rolls in the first round of the last fight.

      ## The dragon
      It has been on the chain since it hatched and has never flown. The key hangs on the ogre’s belt; Dexterity (Sleight of Hand) DC 13, or Strength DC 17 for the chain. Free, it looks at them for a moment, breathes snow into somebody’s face, which is a compliment, and shoots out through the smoke hole. At the worst moment of the last fight a small white shadow may bite a giant in the ear.

      ## If they fight
      Boyd throws the pot over: a DC 13 Dexterity saving throw for everyone within 10 feet, or 7 (2d6) fire damage. Frostwing breathes at whoever the cook points at, but without enthusiasm.

      ## What is here
      A [[Giant’s Soup Spoon]], a [[Potion of Resistance|potion of cold resistance]] that he takes for vinegar, and two leather gloves with which he takes the pot off the fire, although it weighs as much as an ox. They are [[Gauntlets of Ogre Power]]. They hang on the table as “oven gloves”.
    `,
  },
  cells: {
    chapter: GLACIER,
    title: '18. The prisoners',
    text: prose`
      > Someone is telling a story behind the bars, the one about the goat that won the contest, and tells it badly on purpose so that the others correct him. Two big men in bear hides sit in front of it at a small table and pretend not to listen. One of them already has a smile in his beard.

      Two [[Berserker|berserkers]] from the far north, sworn to Hargrave. Behind the bars are **Evan**, the hunter, and two woodcutters, Tilda and John. They cut steps into the ice for him, down toward the valley.

      ## The guards
      - They swore an oath to serve “until the winter ends”. They took it for a way of saying “forever”. When they hear or see the [[Thaw Drum]], they become thoughtful.
      - One can challenge them. They accept wrestling, drinking, or staring, one against one: a contest of Strength, Constitution, or Charisma, against +3. Whoever wins gets the key and a slap on the back that costs 1 hit point.
      - In a fight they attack recklessly and laugh. It is easier to hit them than to stop them.
      - On their table there are two potions of healing, which they use as weights for the dice cup.

      ## The prisoners
      - They are thin, tired, and can walk. If somebody shows them the way out, they get to the bridge by themselves. Bertram has chairs.
      - **Evan** saw how the horn is blown: always from the terrace, always at dusk, and it takes the giant a deep breath to do it. “In that moment he sees nothing and hears nothing.”
      - **Tilda** has cut ice for months and knows it. The pillars of the hall stand on nothing. “If that drum does what you say, don’t stand next to one. **Let him stand next to one.**”
      - They ask about the village. Whoever has the love poem from Neil’s crown can finally give it to the right person: it is for John.
    `,
  },
  mammoth: {
    chapter: GLACIER,
    title: '19. The mammoth',
    text: prose`
      > At first you think that it is a hill, with snow on it. Then the hill breathes out. One eye opens, small and brown between the wrinkles, and looks at you without any hope. Someone has painted a road on its side, in blue, and a village at the end of it.

      A young [[Mammoth|mammoth]]. Hargrave wants to ride it down into the valley when the road is finished.

      ## Making friends
      - It hates the smell of giants, loud voices, and the color blue. It loves hay, warm hands, and, as it turns out, **drums**. When someone beats the rhythm, very softly, it sways along.
      - Wisdom (Animal Handling) DC 13. Whoever feeds it, or washes off the paint, has advantage.
      - If they fail, it doesn’t attack. It only turns its back to them, and that is a lot of back.
      - The fence is of whole tree trunks. A mammoth who has made up its mind doesn’t notice it.

      ## What a mammoth is good for
      Once it trusts them, let them decide on **one** thing:
      - it breaks through the great gate, scatters the guards, and takes the prisoners home on its back;
      - it goes up the giants’ stairs with them and breaks down the door of the hall. In the first round Hargrave has to deal with it, and doesn’t attack anyone else. Then it is hurt and runs, and nobody can blame it.

      ## The stairs
      Behind the last bend there are steps, each as high as a table. Up there it is bright, blue, and completely silent. The group can still take a short rest here, in the mammoth’s straw: it is the warmest place in the glacier, and nobody comes in here gladly.

      Show the map of the hall and go on to [[20. The jarl’s hall]].
    `,
  },
  hall: {
    chapter: HALL,
    title: '20. The jarl’s hall',
    text: prose`
      > Everything here was made for somebody else. The tables are as high as roofs, the plates are as big as shields, and between pillars of clear ice a blue carpet runs so far that its end is lost in the light. There he sits. He is mending a strap on his boot, like anybody would in the evening. “Come in”, says Hargrave. “Close the door, would you? You’re letting the warm in.”

      [[Hargrave]] and two [[Ice Mephit|ice mephits]], who fan his beard.

      ## What he says
      He is polite and in no hurry. He will talk for as long as it amuses him: it isn’t dusk yet.
      - “I have nothing against your village. It is just that it is **on the road**.”
      - “My grandfather used to tell me about a woman with a drum. I always thought that he had made her up, because he was ashamed.”
      - He offers them a place at the table, truly: the valley will be his, and somebody has to know where the good wood is.

      Use the time to let everyone find a position. He doesn’t accept any peace that keeps the spring: Charisma can only buy minutes, DC 14 for each one.

      ## The place
      - **The tables** are 10 feet high. A person walks upright under them, and he has to bend down. Whoever is under one has three-quarters cover from him.
      - **The pillars** give cover too, and are full of cracks.
      - **The blue fire** gives light, not warmth. It heals Hargrave, and whoever touches it takes 11 (2d10) cold damage. A bucket of water doesn’t help. The drum does, and Hilda’s spark as well.
      - **The high seat** stands in front of the open side of the hall. Behind it are the snow, the drop, and [[21. The terrace]].

      When someone attacks, takes something from his chests, or beats the drum, go on to [[The fight with Hargrave]].
    `,
  },
  terrace: {
    chapter: HALL,
    title: '21. The terrace',
    text: prose`
      > You step out from between two pillars and the whole valley lies at your feet. Somewhere down there, tiny, is one thread of smoke next to another. On a frame of old wood hangs a horn, longer than you are, yellow like an old tooth, and it hums very softly, as if someone had only just put it down.

      The [[Winter Horn]] hangs here. There is nobody to guard it. Hargrave thinks that nobody small could ever get this far.

      ## If they come here first
      - The horn is heavy, 8 pounds that feel like 80 to whoever wants it for themselves. Whoever only wants to get rid of it lifts it with one hand.
      - It doesn’t break. Not with an axe, not with fire. If it falls into the drop, it lies down there and waits, and one day somebody finds it.
      - If they take it away, Hargrave notices it at once, stands up, and the fight begins here. He can’t use the horn without its frame, but he will do anything to get it back: he has disadvantage on attacks against everyone but the one who carries it.

      ## The edge
      The terrace is only ice, all the way down. The outer 10 feet break off at the sixth strike of the drum: see [[The fight with Hargrave]]. Whoever is standing there makes a DC 13 Dexterity saving throw, or hangs from the edge by their hands.

      ## If they come over the wall
      From here one looks into the hall from behind the high seat. Hargrave sits with his back to them. They have a whole round before anyone notices, and that is what the climb is worth.
    `,
  },
  fight: {
    chapter: HALL,
    title: 'The fight with Hargrave',
    text: prose`
      Open the sheet of [[Hargrave]] and keep this page beside it. Steel slides off him until the drum sounds: say so when the first blow lands. “It is like hitting the lake.”

      ## How he fights
      - In the first round he stands up, which takes him a while, and kicks away whoever is closest. He is still smiling.
      - He goes for whoever has the drum, as soon as he has understood what it is. The others have to stand in his way.
      - If two or more are standing close together, he strides out to the horn and blows it. He can’t do it twice in a row.
      - He never goes under a table. He would lose face, and hit his head.

      ## The ice counts the strikes
      Count aloud each time that someone beats the rhythm in this hall.
      - **At the 2nd** the blue fire goes out with a hiss. Hargrave no longer regains hit points. He stops smiling.
      - **At the 4th** two pillars break, of your choice. Everyone within 10 feet makes a DC 13 Dexterity saving throw or takes 14 (4d6) bludgeoning damage. A giant next to a pillar doesn’t get a saving throw.
      - **At the 6th** the outer edge of the terrace falls into the valley. If he is standing there, he goes with it and holds on with one hand. What happens next is up to the group.

      ## At half his hit points
      > The ice falls off his shoulders in plates. Underneath there is an old man, enormous and grey, who has goose bumps on his arms. He looks at them as if he had never seen anything like it. “Is this,” he says, “what you call **cold**?”

      From here on he can be spoken to again. He is ashamed, angry, and for the first time in his life he is freezing.
      - Someone who gives him something warm, a blanket or a cup of soup, and tells him what the horn was made for, can end the fight with a DC 15 Charisma check. Hilda’s words under the frost help: DC 12.
      - Otherwise he fights to the end, without a plan and with both hands.

      ## If it all goes wrong
      - Hargrave doesn’t kill whoever falls. He has them put in the ice, “for later”. Evan, the dragon, or Bertram can get them out again, and then it is one evening later and the road is finished.
      - The drum can be dropped, kicked away, and picked up by anyone. It doesn’t break: it is a troll.

      When it is over, go on to [[The thaw]].
    `,
  },
  thaw: {
    chapter: HALL,
    title: 'The thaw',
    text: prose`
      > It is dusk, and nobody blows the horn. You wait for it all the same. The first thing that comes instead is a drop. It falls from the edge of the roof onto the back of somebody’s hand. Then a second one. Then the whole glacier begins to talk.

      ## The horn
      Someone has to decide what becomes of it. “One night in the year. No more.”
      - It can hang in the drum house, across from the drum. Sybil thinks that they should get used to each other.
      - Bertram would look after it. He never forgets anything, and nobody gets past him.
      - If Hargrave is alive and ashamed, he may keep it, for the one night. It is a risk. It is also the only thing that has never been tried.

      ## The treasure
      - 3,000 gp in two chests, most of it from places that no longer exist.
      - A pair of [[Bracers of Defense]], a [[Pearl of Power]], a [[Rope of Climbing]], and two potions of healing.

      ## In the village
      > You hear Smokevale before you see it: the gutters, the stream, the dogs. The road is one single puddle. In front of the Copper Kettle everyone stands without a coat, looking at the ground, and nobody dares to step on it. Something is growing there. It is small, green, and quite ordinary.

      - **Sybil** beats the thaw, for the seventy-second time, and hands the beater to one of the characters before the last strike.
      - **Edith** lets the fire under the kettle go out. It has been burning for eleven months. She looks at the ashes and says: “Good.”
      - **Neil** gets his poem back, or doesn’t need it anymore.
      - If **Victor** is still there, he has planted a tree. It is very small. He waters it every day, and lets nobody help.
      - They celebrate midsummer again, two weeks late, with real flowers. The goat wins.

      Give each person a moment to tell what their character does on the first warm evening.
    `,
  },
  after: {
    chapter: HALL,
    title: 'If the campaign goes on',
    text: prose`
      The characters are heroes of 5th level, and a whole valley is thawing. All sorts of things come to light.

      - **What was under the snow.** A tower stands in the lake, where nobody has ever seen a tower. The water is falling by one step each day, and on the first of them there is a light.
      - **The older giant.** The one whom Hilda froze is standing in the crevasse, and the ice around him is getting thinner. He has had three hundred years to think about her.
      - **The first letter.** Theo still has eleven that couldn’t be delivered. One of them is addressed to “the drummer of Smokevale” and was posted a hundred years ago. It smells of the sea.
      - **Someone who bought the winter.** Victor only paid for the drum. But somebody told Hargrave where to dig for the horn, and paid with coins that bear a face nobody knows. The same one as in Hilda’s pouch.
      - **A dry mountain.** Over the pass, ten days to the south, smoke rises above **Mount Ash**. That is the beginning of “The Dragon of Mount Ash”, another ready campaign. It is made for 1st level, so double the number of enemies.
    `,
  },
} satisfies Readonly<Record<string, PageText>>;

export type PageId = keyof typeof PAGES;

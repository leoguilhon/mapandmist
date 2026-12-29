/**
 * The art of the site itself: scenes behind the first pages, how people like to play
 * and what they achieved. Unlike the other pictures, these are part of the page, so
 * the web client bundles them and nobody has to be signed in to see them.
 */
export interface SiteSheet {
  /** How many panels it has on each side; 1 for a scene, which is wide. */
  readonly side: number;
  /** Pixels of the width of what is kept. */
  readonly width: number;
  readonly style: string;
  readonly looks: Readonly<Record<string, string>>;
}

/** Between a glowing night and the painted daylight of the maps. */
const LIGHT =
  'dusk colors that look natural: deep blue-green and charcoal shadows (#0f1418), weathered wood, parchment, moss green and stone, lit by warm amber lantern light (#e9b769) and soft moonlight, with magic only as a small accent of muted teal (#74c9cb) or dusty violet (#a594d2). Gentle contrast, thin natural mist, visible brushwork, crisp details. No neon, no glowing outlines, no saturated purple, pink or electric blue';

const SCENE: Omit<SiteSheet, 'looks'> = {
  side: 1,
  width: 1536,
  style: `modern cinematic digital painting, ${LIGHT}. No people looking at the viewer, no text, no letters, no numbers, no logo, no border`,
};

/** For what happens by day, in the colors of the painted maps. */
const DAY_SCENE: Omit<SiteSheet, 'looks'> = {
  ...SCENE,
  style:
    'modern cinematic digital painting, soft natural daylight in slightly muted painterly colors: old gold, straw, sage green, warm grey stone and a pale hazy blue sky, long gentle shadows, visible brushwork, crisp details, a thin haze in the distance. No neon, no glowing outlines, no oversaturated colors. No people looking at the viewer, no text, no letters, no numbers, no logo, no border',
};

export const SITE: Readonly<Record<string, SiteSheet>> = {
  mist: {
    ...SCENE,
    looks: {
      mist: 'An immense fantasy world seen from high above as if it were a living map: mountain ridges, a winding river that reflects the moon, dark green forests, a far castle on a peak with warm lit windows, pale mist filling the valleys, a tiny party of four adventurers with a lantern on a cliff in the lower right, seen from behind. The left third and the bottom are calmer and darker',
    },
  },
  table: {
    ...SCENE,
    looks: {
      table:
        'A close view across a dark wooden game table at night: a large unrolled parchment map painted in ink and faded natural colors, with rivers, woods and mountains in low relief, a few small painted miniatures (a knight whose gauntleted right hand visibly grips the hilt of a raised sword, with a shield on the left arm; a wizard; a dragon) standing on it, two translucent amber and teal twenty-sided dice with blank faces, a lantern shining from outside the picture, thin mist rolling over the edges of the map. The subject is on the right half; the left half fades into darkness',
    },
  },
  // The covers of the ready campaigns, by their code. Players may see them: nothing here
  // gives the story away.
  'windless-mill': {
    ...DAY_SCENE,
    looks: {
      'windless-mill':
        'A small farming village of thatched roofs in the middle of a warm late summer day, seen from inside a wide golden field of ripe wheat: tall ears and a few red poppies large in the foreground, a trodden path leading down between them to the houses. Out of the clear sky fine grey flour is falling, silently, like snow in August; it already lies on the roofs, on a laundry line, on the grey hat and shoulders of a scarecrow in the middle of the field, and on half of the golden wheat. Nobody is in sight. Far away on the horizon, very small, at the bend of a pale blue river, an old windmill turns although not a single ear of wheat is bending. Sunny, still and wrong. The village and the scarecrow are in the middle of the picture, with sky above and wheat below',
    },
  },
  'dragon-of-mount-ash': {
    ...SCENE,
    looks: {
      'dragon-of-mount-ash':
        'An immense dragon with spread wings perched on the rim of a volcanic mountain at night, its dark red scales lit from below by orange lava, smoke and embers rising, and far below in the foreground a small village with a warm-lit inn and small lit windows, a winding dirt road going up from it, four small adventurers with swords and a staff seen from behind at the start of the road, looking up. Epic and threatening. The whole dragon is in the middle of the picture, with room above and below it',
    },
  },
  'dark-beacon': {
    ...SCENE,
    looks: {
      'dark-beacon':
        'Looking steeply down from the top of a high mountain beacon at nightfall, from inside its open lamp room: along the left edge, close and dark, the great cold lamp of brass and glass with nobody tending it, and beside it a large shaggy dog standing with its front paws on the low stone parapet, seen from behind, watching. Far, far below, a whole mountain pass has drowned in a slow sea of pale mist; a line of tiny wagons with warm lanterns has lost the road in it and is scattering in different directions, the last bends of the road vanish, dark rock ridges and the tips of pines rise from the mist like islands. Dizzying height, silence, urgency. The lost lanterns are in the middle of the picture. The beacon itself is never seen from outside, no moon, no path leading to a building',
    },
  },
  'endless-winter': {
    ...SCENE,
    looks: {
      'endless-winter':
        'A small mountain village deep in snow at dusk, many crooked chimneys with thin threads of smoke, warm lit windows, in the middle a big half-timbered inn with a large copper kettle hanging as its sign and garlands of colorful paper flowers over its door and along the snowy roof, snowflakes falling, fir trees heavy with snow, behind it huge pale mountains with one great glacier between the peaks and one tiny cold blue light far up on it, four small adventurers in furs with a lantern seen from behind on the trodden path to the inn. Cozy and a little sad. The inn stands in the middle of the picture, with room above and below it',
    },
  },
  'buried-sun': {
    ...SCENE,
    looks: {
      'buried-sun':
        'A small desert oasis at dusk: in the middle a square walled inn of golden mud brick with four small towers, its gate open and warm lamplight inside, a few tall palm trees around it, some green and some dry, an old round stone well with a rope and a bucket in front of the gate, great soft dunes all around, their wind ripples lit from the side, a deep blue sky with the first stars and a last band of amber light on the horizon, four small adventurers with one lantern and a camel seen from behind on the sandy path to the inn. Quiet, thirsty and inviting. The inn, whole, stands in the middle of the picture, with room above and below it',
    },
  },
  'drowned-captain': {
    ...SCENE,
    looks: {
      'drowned-captain':
        'At night, a small fishing harbour with a crooked timber inn standing on stilts over the water, warm light in its windows, seen from the end of a long wooden pier where a single lantern burns; thick fog rolls in over a calm dark sea, and far away in the fog the faint silhouette of a tall old sailing ship with a few soft green lights. The inn and the pier are in the middle, with quiet night sky above and dark still water below. Four small adventurers with a lantern stand on the pier, seen from behind, looking out into the fog. Eerie and inviting',
    },
  },
  'heart-of-the-oldwood': {
    ...SCENE,
    looks: {
      'heart-of-the-oldwood':
        'An immense ancient forest at dusk seen from its edge: in the middle two colossal moss-covered oaks whose roots and branches grow together into a natural gate, a narrow path leading through it into deep green darkness, soft shafts of pale green light falling through the canopy, ferns, tall roots and pale mushrooms along the path, thin mist between the trunks, a field of old tree stumps in the foreground, a thin red woollen thread running along the path into the wood, four small adventurers with one lantern seen from behind in front of the gate, looking in. Quiet, dense and mysterious. The gate of trees, whole, stands in the middle of the picture, with room above and below it',
    },
  },
  'eighth-bridge-waltz': {
    ...SCENE,
    looks: {
      'eighth-bridge-waltz':
        'A cobbled city street beside a river at midnight, wet stones shining under warm street lamps, and in it a dozen townspeople waltzing in pairs with their eyes closed and peaceful sleeping faces: a baker white with flour dancing with an old lady in a nightcap, a stout city guard in a helmet dancing with a broom, a young couple barefoot in nightshirts, a flower seller with his basket on his arm, skirts and coats swinging, holes in their shoes. Right behind them an elegant black carriage with violet curtains and no horses at all is rolling by itself onto an arched stone bridge that disappears into thick pale mist, and far out in the mist over the water shine the many small warm windows of a great house. Dreamlike, graceful, eerie and a little funny. The dancers fill the middle of the picture from side to side. No tower, no clock, no moon, nobody watching',
    },
  },
  styles: {
    side: 2,
    width: 560,
    style: `modern stylized digital illustration, ${LIGHT}. In every panel one subject, centered, whole, seen in half profile, on the same plain dark charcoal-green background with a soft warm light behind it, no text, no letters, no numbers`,
    looks: {
      'style-player':
        'A hooded adventurer with a sword on the back and a small lantern in the hand, stepping forward into thin mist, a forest green cloak, warm lantern light',
      'style-gm':
        'A robed storyteller behind a tall folding screen, both hands raised over a small landscape model with a castle and a dragon that rises out of thin mist, a wine red robe, candlelight and a hint of violet',
      'style-both':
        'A theater mask split in two halves side by side: the left half is a steel knight helmet, the right half is a horned storyteller hood of wine red cloth, a twenty-sided amber die with blank faces between them, soft warm light',
      'style-new':
        'An empty wooden chair at a small round table with a rolled map, a lit candle and one blank amber die on it, waiting for someone, soft candlelight',
    },
  },
  achievements: {
    side: 4,
    width: 300,
    style: `a set of matching video game achievement emblems, each one a thick hexagonal medal of dark enamel with a worn metal rim and one bold simple object in relief inside, ${LIGHT}, on the same plain dark charcoal-green background, centered with some room around it, readable at a very small size, no text, no letters, no numbers`,
    looks: {
      'first-roll': 'a single blank twenty-sided die, muted teal',
      'dice-storm': 'a whirlwind of many blank dice of different shapes, muted teal',
      'natural-20': 'a blank twenty-sided die crowned with a radiant golden crown, gold and teal',
      'lucky-star': 'a four-leaf clover with a bright star over it, green and gold',
      'natural-1': 'a blank twenty-sided die cracked in two with a puff of smoke, wine red',
      'first-spell': 'an open hand with a small flame floating over the palm, dusty violet',
      archmage: 'a wizard staff with a blazing crystal crossed by orbiting sparks, dusty violet',
      adventurer: 'a backpack with a sword and a bedroll, muted teal',
      storyteller: 'an open book with a castle rising out of its pages, wine red',
      'both-sides': 'a sword and a quill crossed, half teal and half wine red',
      cartographer: 'an unrolled map with a compass rose, teal and gold',
      'full-party': 'four different heroes shields side by side, dusty violet and teal',
      regular: 'a tankard of ale with foam next to a candle, gold',
      veteran: 'a battle-worn round shield with two crossed axes, gold and wine red',
      'many-faces': 'three different theater masks fanned out, dusty violet',
      'hall-of-heroes': 'a stone pedestal with a knight statue on it, gold and teal',
    },
  },
};

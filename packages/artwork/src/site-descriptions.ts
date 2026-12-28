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
    ...SCENE,
    looks: {
      'windless-mill':
        'A lonely old round stone windmill on a riverbank at night, its great sails turning although the air is perfectly still, a faint violet light in the cracks between its stones and under its small door, pale flour dust drifting down like snow, a small thatched miller house beside it, a calm river reflecting the moon, dark woods behind, four small adventurers with one lantern seen from behind on the path to the door. Eerie and quiet. The mill, whole with all its sails, stands in the middle of the picture, with room above and below it',
    },
  },
  'dragon-of-mount-ash': {
    ...SCENE,
    looks: {
      'dragon-of-mount-ash':
        'An immense dragon with spread wings perched on the rim of a volcanic mountain at night, its dark red scales lit from below by orange lava, smoke and embers rising, and far below in the foreground a small village with a warm-lit inn and small lit windows, a winding dirt road going up from it, four small adventurers with swords and a staff seen from behind at the start of the road, looking up. Epic and threatening. The whole dragon is in the middle of the picture, with room above and below it',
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

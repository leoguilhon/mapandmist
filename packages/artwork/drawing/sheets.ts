import { CREATURES } from '../src/descriptions.ts';
import { HEROES } from '../src/hero-descriptions.ts';
import { ITEMS, MUNDANE_WEAPONS, OPEN_ITEMS, STORY_ITEMS } from '../src/item-descriptions.ts';

/** What is drawn: several on one sheet, which costs as much as one alone. */
export interface Kind {
  readonly folder: 'creatures' | 'heroes' | 'items' | 'open' | 'story';
  readonly looks: Readonly<Record<string, string>>;
  /** How many panels a sheet has on each side. */
  readonly side: number;
  /** Pixels of what is kept: never more than a panel has. */
  readonly size: number;
  readonly style: string;
}

const GAME = 'an original fantasy tabletop game';
const PAINTED =
  'premium classic fantasy rulebook illustration, realistic digital painting with visible brushwork, believable materials';

const LIVING = `${PAINTED}, believable anatomy, dramatic warm key light with cool shadows, a muted dark smoky background`;
const DECENT =
  'Everybody is fully clothed or covered by fur, scales or feathers; no blood and no gore';

const ICON = `${PAINTED}. In every panel a single subject, whole and centered with some room around it, no hands and no people, on the same plain dark smoky slate background with a soft warm light from the upper left, so that it reads well as a small icon`;

export const KINDS: readonly Kind[] = [
  {
    folder: 'heroes',
    looks: HEROES,
    side: 2,
    size: 600,
    style: `${LIVING}, a portrait of a likeable adventurer looking towards the viewer, centered with the whole head well inside the panel, so that it also works cropped as a round token. ${DECENT}`,
  },
  {
    folder: 'creatures',
    looks: CREATURES,
    side: 2,
    size: 512,
    style: `${LIVING} with a hint of where the creature lives, the subject centered with its whole head well inside the panel, so that it also works cropped as a round token. ${DECENT}`,
  },
  {
    folder: 'items',
    looks: ITEMS,
    side: 3,
    size: 400,
    style: ICON,
  },
  { folder: 'open', looks: OPEN_ITEMS, side: 2, size: 400, style: ICON },
  { folder: 'story', looks: STORY_ITEMS, side: 3, size: 400, style: ICON },
];

const PLACES: Readonly<Record<number, readonly string[]>> = {
  1: [''],
  2: ['Top left: ', 'Top right: ', 'Bottom left: ', 'Bottom right: '],
  3: ['top', 'middle', 'bottom'].flatMap((row) =>
    ['left', 'center', 'right'].map((column) => `Row ${row}, ${column}: `),
  ),
};

/** Leave room for the ends of long weapons when the sheet is cut into square icons. */
function weaponSheet(side: number): string {
  const layout =
    side === 1
      ? 'Square illustration without borders, text or numbers.'
      : `A ${side}x${side} grid of equal square tiles edge to edge with invisible seams, no borders, no gaps, no text or numbers.`;
  return [
    'Use case: stylized-concept. Original hand-painted inventory icons for a fantasy tabletop RPG.',
    side === 1
      ? 'One miniature illustration.'
      : `Square 1536 x 1536 sheet of exactly ${side === 3 ? 'nine' : 'four'} miniature illustrations.`,
    'Classic fantasy storybook gouache, stylized bold silhouettes with slightly exaggerated proportions, finely textured painterly brushwork.',
    'These are ordinary low-level adventurer items. Restrained earthy palette, aged pewter and steel with warm ivory highlights, deep brown leather, subtle bronze and weathered wood, no gems or magical effects.',
    'Pose each item alone on the diagonal from bottom left to top right against its own plain dark smoky charcoal background with a subtle warm glow from the upper left. Readable at a small size.',
    layout,
    side === 1
      ? 'The object is large and fills about 90 percent of the square from corner to corner, with a narrow margin of background around it.'
      : 'Zoom out! Use smaller icons floating in the center with a generous amount of empty background visible on every side. Each object fills only the central 70 percent of its own square.',
    'Do not crop any tips, handles or ends. Each silhouette is completely surrounded by dark background. No hands, no people, no action.',
  ].join(' ');
}

/** What to ask for, with one description for each panel. */
export function requestFor(kind: Kind, side: number, names: readonly string[]): string {
  const panels = names.map(
    (name, index) => `${PLACES[side]![index]}${kind.looks[name]!.replace(/\.?$/, '.')}`,
  );
  if (kind.folder === 'items' && names.every((name) => Object.hasOwn(MUNDANE_WEAPONS, name))) {
    return `${weaponSheet(side)} ${panels.join(' ')}`;
  }
  const sheet =
    side === 1
      ? `Create one square image, high resolution: an illustration for ${GAME}, with no border, no text and no numbers.`
      : `Create one square image, high resolution: a ${side}x${side} sheet with ${side * side} separate illustrations for ${GAME}, each one in its own equal square panel, exactly aligned to a ${side}x${side} grid with no borders, no gaps, no text and no numbers.`;
  return `${sheet} Style: ${kind.style}. ${panels.join(' ')}`;
}

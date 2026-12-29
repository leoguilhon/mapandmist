import type { Achievement, PlayStyle } from '@app/shared';
import adventurer from '@app/artwork/site/adventurer.webp';
import archmage from '@app/artwork/site/archmage.webp';
import bothSides from '@app/artwork/site/both-sides.webp';
import buriedSun from '@app/artwork/site/buried-sun.webp';
import cartographer from '@app/artwork/site/cartographer.webp';
import darkBeacon from '@app/artwork/site/dark-beacon.webp';
import diceStorm from '@app/artwork/site/dice-storm.webp';
import dragonOfMountAsh from '@app/artwork/site/dragon-of-mount-ash.webp';
import drownedCaptain from '@app/artwork/site/drowned-captain.webp';
import eighthBridgeWaltz from '@app/artwork/site/eighth-bridge-waltz.webp';
import endlessWinter from '@app/artwork/site/endless-winter.webp';
import firstRoll from '@app/artwork/site/first-roll.webp';
import firstSpell from '@app/artwork/site/first-spell.webp';
import fullParty from '@app/artwork/site/full-party.webp';
import hallOfHeroes from '@app/artwork/site/hall-of-heroes.webp';
import heartOfTheOldwood from '@app/artwork/site/heart-of-the-oldwood.webp';
import luckyStar from '@app/artwork/site/lucky-star.webp';
import manyFaces from '@app/artwork/site/many-faces.webp';
import naturalOne from '@app/artwork/site/natural-1.webp';
import naturalTwenty from '@app/artwork/site/natural-20.webp';
import regular from '@app/artwork/site/regular.webp';
import storyteller from '@app/artwork/site/storyteller.webp';
import styleBoth from '@app/artwork/site/style-both.webp';
import styleGm from '@app/artwork/site/style-gm.webp';
import styleNew from '@app/artwork/site/style-new.webp';
import stylePlayer from '@app/artwork/site/style-player.webp';
import veteran from '@app/artwork/site/veteran.webp';
import windlessMill from '@app/artwork/site/windless-mill.webp';

/** The art of the site, which `pnpm --filter @app/artwork draw:site` makes. */
export { default as MIST_ART } from '@app/artwork/site/mist.webp';
export { default as TABLE_ART } from '@app/artwork/site/table.webp';

/** The covers of the ready campaigns, by their code. */
export const READY_ART: Readonly<Record<string, string>> = {
  'dark-beacon': darkBeacon,
  'windless-mill': windlessMill,
  'dragon-of-mount-ash': dragonOfMountAsh,
  'endless-winter': endlessWinter,
  'buried-sun': buriedSun,
  'drowned-captain': drownedCaptain,
  'heart-of-the-oldwood': heartOfTheOldwood,
  'eighth-bridge-waltz': eighthBridgeWaltz,
};

/** "new" is for who has no campaign and did not say. */
export const STYLE_ART: Record<PlayStyle | 'new', string> = {
  player: stylePlayer,
  gm: styleGm,
  both: styleBoth,
  new: styleNew,
};

export const ACHIEVEMENT_ART: Record<Achievement, string> = {
  'first-roll': firstRoll,
  adventurer,
  storyteller,
  'natural-20': naturalTwenty,
  'natural-1': naturalOne,
  'first-spell': firstSpell,
  'both-sides': bothSides,
  'hall-of-heroes': hallOfHeroes,
  'full-party': fullParty,
  'many-faces': manyFaces,
  regular,
  cartographer,
  'lucky-star': luckyStar,
  archmage,
  'dice-storm': diceStorm,
  veteran,
};

import type { Attack, Item, Sheet, StatBlock } from '@app/dnd5e';
import type { CoverBiome, Grid, StoryPageInput, TokenInput } from '@app/shared';

/**
 * A campaign with everything to be played. Starting one copies all of it into a
 * campaign of the game master, who then changes the copy freely. Its parts name
 * each other by the ids given here, which are the same in every language.
 */
export interface ReadyCampaign {
  readonly id: string;
  readonly name: string;
  /** For everyone at the table: it must not tell what the players find out later. */
  readonly description: string;
  /** For the game master who is choosing. */
  readonly summary: string;
  readonly coverBiome: CoverBiome;
  readonly coverSeed: number;
  readonly levels: readonly [first: number, last: number];
  readonly players: readonly [fewest: number, most: number];
  readonly sessions: readonly [fewest: number, most: number];
  /** In the order they are played; the first one is on screen when the table opens. */
  readonly scenes: readonly ReadyScene[];
  /** Its own creatures, besides the monsters of the SRD. */
  readonly creatures: readonly ReadyCreature[];
  /** Its own items, besides the ones of the SRD. */
  readonly items: readonly ReadyOwnItem[];
  readonly characters: readonly ReadyCharacter[];
  readonly pages: readonly ReadyPage[];
}

/** Everything is in squares. The picture is maps/<campaign>/<scene>.webp, without margins. */
export interface ReadyScene {
  readonly id: string;
  readonly name: string;
  readonly columns: number;
  readonly rows: number;
  readonly gridTone: Grid['tone'];
  /** What is revealed from the start, and what of it is not; without them there is no fog. */
  readonly revealed?: readonly Area[];
  readonly covered?: readonly Area[];
  /** Where the characters come in, in their order. */
  readonly party: readonly Square[];
  readonly tokens: readonly ReadyToken[];
  /** What there is to find and take. */
  readonly treasure: readonly ReadyTreasure[];
}

/** Column and row of the top left square, counted from zero. */
export type Square = readonly [column: number, row: number];
export type Rectangle = readonly [column: number, row: number, columns: number, rows: number];
/** The middle of it and how far it goes. */
export type Circle = readonly [column: number, row: number, radius: number];
export type Area = Rectangle | Circle;

export interface ReadyToken {
  /** A creature of the campaign or a monster of the SRD. */
  readonly creature: string;
  readonly at: Square;
  /** Instead of the name of the creature. */
  readonly name?: string;
  /** Until the game master reveals it. */
  readonly hidden?: true;
  /**
   * Nobody should tell that it is a creature: the item of the SRD it looks like. The token
   * has its picture, and no symbol.
   */
  readonly disguise?: string;
  /** The name of the picture of the platform it has, for people with a face of their own. */
  readonly look?: string;
}

export interface ReadyLoot {
  /** An item of the campaign or of the SRD. */
  readonly item: string;
  /** Instead of the name of the item, for what does not look like what it is. */
  readonly name?: string;
  readonly quantity?: number;
  /** Which of its kinds it is, or what else to know about this one. */
  readonly note?: string;
  /** The coins that come with it. */
  readonly gold?: number;
  /** Buried or on somebody, until the game master reveals it. */
  readonly hidden?: true;
}

export interface ReadyTreasure extends ReadyLoot {
  /** Its top left corner, which may be between squares: things lie on what the map shows. */
  readonly at: Square;
  /** In squares: a whole one, or half of one for what is small, so that the map shows around it. */
  readonly size?: 0.5;
  /** What it holds, for a chest or something like it. Its coins are in there too. */
  readonly inside?: readonly ReadyLoot[];
  /** What it holds is in plain sight. */
  readonly open?: true;
  /** Only the game master opens it. */
  readonly locked?: true;
}

export interface ReadyCreature {
  readonly id: string;
  readonly name: string;
  readonly statBlock: StatBlock;
  readonly color?: TokenInput['color'];
}

export interface ReadyOwnItem {
  readonly id: string;
  readonly item: Item;
  /** The item of the SRD whose picture it shows, unless `@app/artwork` drew one of its own. */
  readonly basedOn?: string;
}

export interface ReadyCharacter {
  readonly name: string;
  /** The portrait it comes with, by its name in `@app/artwork/heroes`. */
  readonly look: string;
  readonly color: TokenInput['color'];
  readonly sheet: Omit<Sheet, 'attacks'> & { readonly attacks: readonly Omit<Attack, 'id'>[] };
  readonly items: readonly ReadyItem[];
  readonly gold: number;
  readonly spells: readonly ReadySpell[];
}

/** An item of the SRD by its id, such as "longsword". */
export interface ReadyItem {
  readonly id: string;
  readonly quantity?: number;
  readonly equipped?: true;
}

/** A spell of the SRD by its id, such as "fire-bolt". */
export interface ReadySpell {
  readonly id: string;
  readonly prepared: boolean;
}

export interface ReadyPage extends StoryPageInput {
  /** The same in every language. */
  readonly id: string;
  readonly place?: { readonly scene: string; readonly at: readonly [x: number, y: number] };
}

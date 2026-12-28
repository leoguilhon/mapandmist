import type { StatBlock } from '../stat-block.js';

/** A monster of the SRD 5.1 in one language (see SRD_ATTRIBUTION). */
export interface Monster {
  /** Its English name in lowercase with hyphens, such as "adult-red-dragon". */
  readonly id: string;
  readonly name: string;
  /** What it is called in the other language. */
  readonly otherName: string;
  readonly statBlock: StatBlock;
}

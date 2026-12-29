/** What someone does with the dice on the table, kept in this browser. */
export const DICE_CHOICES = ['watch', 'throw', 'off'] as const;
export type DiceChoice = (typeof DICE_CHOICES)[number];

const KEY = 'dice';

export function readDiceChoice(): DiceChoice {
  try {
    const kept = localStorage.getItem(KEY);
    return DICE_CHOICES.find((choice) => choice === kept) ?? 'watch';
  } catch {
    // Storage may be turned off in the browser.
    return 'watch';
  }
}

export function keepDiceChoice(choice: DiceChoice): void {
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    // It lasts as long as the page, then.
  }
}

export type Step = -1 | 1;

/** The list with one item in the place of the next or the one before; undefined without one. */
export function swap<Item>(
  items: readonly Item[],
  isIt: (item: Item) => boolean,
  step: Step,
): readonly Item[] | undefined {
  const from = items.findIndex(isIt);
  const [item, other] = [items[from], items[from + step]];
  if (!item || !other) return undefined;
  return items.with(from, other).with(from + step, item);
}

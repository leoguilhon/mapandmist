import type { Belongings } from '@app/dnd5e';

/** The uploaded pictures that belong to what a character carries, each one once. */
export const itemPicturesOf = ({ items }: Pick<Belongings, 'items'>): string[] => [
  ...new Set(items.flatMap(({ pictureId }) => pictureId ?? [])),
];

/** The same things with copies of their pictures, by the id of the original. */
export function withPictures<T extends Pick<Belongings, 'items'>>(
  owned: T,
  copies: ReadonlyMap<string, string>,
): T {
  return {
    ...owned,
    items: owned.items.map((held) => {
      const pictureId = held.pictureId && copies.get(held.pictureId);
      return pictureId ? { ...held, pictureId } : held;
    }),
  };
}

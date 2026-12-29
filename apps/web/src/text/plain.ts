import { plain } from '@app/shared';

/** Whether every word typed is somewhere in the names, such as the Portuguese and the English one. */
export function matches(query: string, ...names: readonly string[]): boolean {
  const written = plain(names.join(' '));
  return plain(query)
    .split(/\s+/)
    .every((word) => written.includes(word));
}

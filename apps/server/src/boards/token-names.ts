import { TOKEN_NAME_MAX } from '@app/shared';

/** The name itself for the first one on the map, then "Goblin 2" and so on. */
export function freeName(name: string, taken: readonly string[]): string {
  const first = name.slice(0, TOKEN_NAME_MAX).trim();
  const next = nextName(first, taken);
  return next.endsWith(' 2') && !taken.includes(first) ? first : next;
}

/** "Goblin" and "Goblin 2" are both followed by "Goblin 3". */
export function nextName(name: string, taken: readonly string[]): string {
  const base = name.replace(/\s+\d+$/, '');
  const numbers = taken
    .filter((other) => other === base || other.replace(/\s+\d+$/, '') === base)
    .map((other) => Number(/\s(\d+)$/.exec(other)?.[1] ?? 1));
  const suffix = ` ${Math.max(1, ...numbers) + 1}`;
  return base.slice(0, TOKEN_NAME_MAX - suffix.length) + suffix;
}

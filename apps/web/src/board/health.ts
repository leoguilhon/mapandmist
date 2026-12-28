import type { Health } from '@app/dnd5e';
import type { Character, Token, TokenInput } from '@app/shared';

/**
 * The hit points of a token: its own, or the ones of the character it stands for.
 * Only the game master is to see them, so players' pages pass no characters.
 */
export function healthOf(
  { health, characterId }: Token,
  characters: readonly Character[] | undefined,
): Health | undefined {
  if (health) return health;
  const character = characterId && characters?.find(({ id }) => id === characterId);
  if (!character) return undefined;
  const { hitPoints, temporary } = character.state;
  return { hitPoints, temporary, maximum: character.sheet.maxHitPoints };
}

/** What to send to change something of a token and keep the rest. */
export function inputOf(token: Token): TokenInput {
  const { name, size, color, symbol, ownerId, hidden } = token;
  const { characterId, creatureId, initiativeBonus, takeable, open } = token;
  return {
    ...{ name, size, color, symbol, ownerId, hidden, characterId, creatureId, initiativeBonus },
    ...{ maxHitPoints: token.health?.maximum ?? null, takeable, holds: open !== null },
  };
}

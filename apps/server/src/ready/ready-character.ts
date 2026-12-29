import { randomUUID } from 'node:crypto';
import type { ReadyCharacter } from '@app/adventures';
import { newState, type CharacterState, type Sheet } from '@app/dnd5e';

/** Whole and rested, with what they carry and know. */
export function sheetAndState({
  sheet: { attacks, ...sheet },
  items,
  gold,
  spells,
}: ReadyCharacter): {
  sheet: Sheet;
  state: CharacterState;
} {
  const state = newState(sheet);
  return {
    sheet: { ...sheet, attacks: attacks.map((attack) => ({ ...attack, id: randomUUID() })) },
    state: {
      ...state,
      coins: { ...state.coins, gold },
      items: items.map(({ id, quantity = 1, equipped = false }) => ({
        ...{ id: randomUUID(), item: id, quantity, equipped },
        ...{ attuned: false, proficient: true, note: '' },
      })),
      spells: spells.map(({ id, prepared }) => ({ id: randomUUID(), spell: id, prepared })),
    },
  };
}

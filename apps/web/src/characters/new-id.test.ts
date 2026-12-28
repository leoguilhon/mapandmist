import { Attack } from '@app/dnd5e';
import { expect, it } from 'vitest';
import { newId } from './new-id.js';

it('makes ids the server accepts, each one different', () => {
  const ids = Array.from({ length: 200 }, newId);
  for (const id of ids) expect(Attack.shape.id.safeParse(id).success).toBe(true);
  expect(new Set(ids).size).toBe(ids.length);
});

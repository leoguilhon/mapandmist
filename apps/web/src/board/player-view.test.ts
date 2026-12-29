import { rectangle, type Scene, type Token } from '@app/shared';
import { describe, expect, it } from 'vitest';
import { isSurprise } from './player-view.js';

const grid: Scene['grid'] = { visible: true, size: 10, offsetX: 0, offsetY: 0, tone: 'dark' };
/** Only the first five columns were found. */
const scene = { grid, fog: [{ reveals: true, points: rectangle(0, 0, 50, 100) }] };
const token = (change: Partial<Token>) =>
  ({ x: 2, y: 2, size: 1, hidden: false, characterId: null, ...change }) as Token;

describe('what someone who plays alone does not see yet', () => {
  it('is what the fog covers and what is hidden', () => {
    expect(isSurprise(scene, token({}))).toBe(false);
    expect(isSurprise(scene, token({ x: 7 }))).toBe(true);
    expect(isSurprise(scene, token({ hidden: true }))).toBe(true);
    expect(isSurprise({ grid, fog: null }, token({ x: 7 }))).toBe(false);
  });

  it('never is a character, but for those they did not choose', () => {
    expect(isSurprise(scene, token({ x: 7, characterId: 'hero' }))).toBe(false);
    expect(isSurprise(scene, token({ hidden: true, characterId: 'other' }))).toBe(true);
  });
});

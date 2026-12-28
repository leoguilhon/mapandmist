import { describe, expect, it } from 'vitest';
import { cropInPixels } from './crop.js';

describe('the square cut out of a picture', () => {
  it('is measured by its shorter side', () => {
    const upright = { width: 800, height: 1200 };
    expect(cropInPixels(upright, { x: 0.25, y: 0.1, size: 0.5 })).toEqual({
      ...{ left: 200, top: 120, side: 400 },
    });
    expect(cropInPixels({ width: 300, height: 100 }, { x: 1 / 3, y: 0, size: 1 })).toEqual({
      ...{ left: 100, top: 0, side: 100 },
    });
  });

  it('never leaves the picture', () => {
    expect(cropInPixels({ width: 301, height: 101 }, { x: 1, y: 1, size: 0.5 })).toEqual({
      ...{ left: 250, top: 50, side: 51 },
    });
  });
});

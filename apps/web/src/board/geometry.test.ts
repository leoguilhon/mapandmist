import { FOG_POINTS_MAX, FogArea, rectangle } from '@app/shared';
import { describe, expect, it } from 'vitest';
import {
  boxBetween,
  fit,
  gridFromBox,
  keepInSight,
  outlineOf,
  squaresBetween,
  squaresInReach,
  toMap,
  zoomAt,
} from './geometry.js';

const map = { width: 3000, height: 2000 };
const screen = { width: 1000, height: 800 };
const limits = { map, screen, square: 100 };

describe('reach', () => {
  const corners = (x: number, y: number, size: 0.5 | 1 | 2) => {
    const squares = squaresInReach({ x, y, size });
    return [squares.length, squares[0], squares.at(-1)];
  };

  it('is every square around a token', () => {
    expect(corners(2, 3, 1)).toEqual([9, { x: 1, y: 2 }, { x: 3, y: 4 }]);
    expect(corners(2, 3, 2)).toEqual([16, { x: 1, y: 2 }, { x: 4, y: 5 }]);
  });

  it('counts those less than a square away from one between squares', () => {
    expect(corners(2.5, 3, 1)).toEqual([12, { x: 1, y: 2 }, { x: 4, y: 4 }]);
    expect(corners(2.5, 3.5, 0.5)).toEqual([9, { x: 1, y: 2 }, { x: 3, y: 4 }]);
  });
});

describe('camera', () => {
  it('fits the whole map in the middle', () => {
    const camera = fit(map, screen);
    const topLeft = toMap(camera, { x: 0, y: 0 });
    const bottomRight = toMap(camera, { x: screen.width, y: screen.height });
    expect(topLeft.x).toBeLessThan(0);
    expect(topLeft.y).toBeLessThan(0);
    expect(bottomRight.x).toBeGreaterThan(map.width);
    expect(topLeft.x + bottomRight.x).toBeCloseTo(map.width);
    expect(topLeft.y + bottomRight.y).toBeCloseTo(map.height);
  });

  it('zooms around the pointer, within limits', () => {
    const anchor = { x: 200, y: 300 };
    const start = fit(map, screen);
    const closer = zoomAt(start, anchor, 2, limits);
    expect(closer.zoom).toBeCloseTo(start.zoom * 2);
    expect(toMap(closer, anchor).x).toBeCloseTo(toMap(start, anchor).x);
    expect(toMap(closer, anchor).y).toBeCloseTo(toMap(start, anchor).y);
    expect(zoomAt(start, anchor, 1e6, limits).zoom).toBe(3.2);
    expect(zoomAt(start, anchor, 1e-6, limits).zoom).toBeCloseTo(start.zoom / 2);
  });

  it('never loses the map', () => {
    const camera = { x: 99_999, y: -99_999, zoom: 1 };
    expect(keepInSight(camera, map, screen)).toEqual({ x: 750, y: -1800, zoom: 1 });
    const inside = { x: -500, y: -300, zoom: 1 };
    expect(keepInSight(inside, map, screen)).toEqual(inside);
  });
});

describe('aligning the grid', () => {
  it('draws a square box in any direction', () => {
    expect(boxBetween({ x: 100, y: 100 }, { x: 400, y: 380 })).toEqual({
      x: 100,
      y: 100,
      side: 300,
    });
    expect(boxBetween({ x: 400, y: 400 }, { x: 100, y: 180 })).toEqual({
      x: 100,
      y: 100,
      side: 300,
    });
  });

  it('takes a nearly exact box as a map of whole squares', () => {
    expect(gridFromBox({ x: 603, y: 296, side: 304 }, map)).toEqual({
      size: 100,
      offsetX: 0,
      offsetY: 0,
    });
  });

  it('follows the box on maps with a border or an odd size', () => {
    const grid = gridFromBox({ x: 650, y: 330, side: 300 }, map);
    expect(grid).toEqual({ size: 100, offsetX: 50, offsetY: 30 });
    const odd = gridFromBox({ x: -10, y: 0, side: 180 }, { width: 1010, height: 777 });
    expect(odd).toEqual({ size: 60, offsetX: 50, offsetY: 0 });
  });
});

describe('drawing on the fog', () => {
  const grid = { size: 50, offsetX: 10, offsetY: 0 };

  it('takes every square a drag touches, in any direction', () => {
    const squares = rectangle(60, 0, 210, 100);
    expect(squaresBetween({ x: 70, y: 20 }, { x: 180, y: 90 }, grid, false)).toEqual(squares);
    expect(squaresBetween({ x: 180, y: 90 }, { x: 70, y: 20 }, grid, false)).toEqual(squares);
    // A click is a square.
    const click = { x: 70, y: 20 };
    expect(squaresBetween(click, click, grid, false)).toEqual(rectangle(60, 0, 110, 50));
    expect(squaresBetween({ x: 70.4, y: 20 }, { x: 180, y: 90 }, grid, true)).toEqual(
      rectangle(70, 20, 180, 90),
    );
  });

  it('leaves no gap between neighbors when squares are not whole pixels', () => {
    const uneven = { size: 68.27, offsetX: 3.3, offsetY: 0 };
    const at = (x: number) => squaresBetween({ x, y: 5 }, { x, y: 5 }, uneven, false);
    expect(at(100)[1]).toEqual(at(150)[0]);
  });

  it('keeps the corners of an outline and drops what is between them', () => {
    const side = (from: [number, number], to: [number, number]) =>
      Array.from({ length: 50 }, (_, step) => ({
        x: from[0] + ((to[0] - from[0]) * step) / 50,
        // A hand is never exactly straight.
        y: from[1] + ((to[1] - from[1]) * step) / 50 + (step % 2) * 0.5,
      }));
    const drawn = [
      ...side([0, 0], [300, 0]),
      ...side([300, 0], [300, 200]),
      ...side([300, 200], [0, 200]),
      { x: 0, y: 200 },
    ];
    expect(outlineOf(drawn, 2)).toEqual([
      [0, 0],
      [300, 0],
      [300, 200],
      [0, 200],
    ]);
  });

  it('always fits what the server takes', () => {
    const scribble = Array.from({ length: 5000 }, (_, step) => ({
      x: 500 + Math.sin(step * 1.7) * 400,
      y: 500 + Math.cos(step * 2.3) * 400,
    }));
    const points = outlineOf(scribble, 1);
    expect(points.length).toBeLessThanOrEqual(FOG_POINTS_MAX);
    expect(FogArea.safeParse({ reveals: true, points }).success).toBe(true);
  });
});

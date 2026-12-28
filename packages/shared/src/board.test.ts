import { describe, expect, it } from 'vitest';
import {
  areBeside,
  guessGridSize,
  keepOnMap,
  sceneNameFrom,
  snapToGrid,
  type Grid,
} from './index.js';

describe('guessGridSize', () => {
  it.each([
    [3000, 2000, 'Taverna 30x20.png', 100],
    [2100, 1400, 'cripta_[30x20].webp', 70],
    [1920, 1080, 'floresta 16×9 dia.jpg', 120],
    // Not the shape of the image: the common sizes decide.
    [2800, 1400, 'mapa 10x10.png', 140],
    [2800, 1400, 'mapa.png', 140],
    [3000, 1700, 'mapa.png', 100],
    [2170, 1470, 'mapa.png', 70],
    // The export resolution says nothing about squares.
    [1921, 1083, 'mapa 1921x1083.png', 64],
  ])('%ix%i "%s" has squares of %i pixels', (width, height, name, size) => {
    expect(guessGridSize(width, height, name)).toBe(size);
  });

  it('stays within the limits for tiny and huge images', () => {
    expect(guessGridSize(33, 33, '')).toBe(8);
    expect(guessGridSize(60_001, 1, '')).toBe(1024);
  });
});

describe('sceneNameFrom', () => {
  it.each([
    ['Taverna do Porto 30x20.png', 'Taverna do Porto'],
    ['cripta_antiga_[22x22]_noite.webp', 'cripta antiga noite'],
    ['ponte.velha.jpg', 'ponte.velha'],
    ['30x20.png', ''],
    [`${'x'.repeat(80)}.png`, 'x'.repeat(60)],
  ])('"%s" becomes "%s"', (file, name) => {
    expect(sceneNameFrom(file)).toBe(name);
  });
});

describe('positions', () => {
  const grid: Grid = { size: 100, offsetX: 50, offsetY: 0, visible: true, tone: 'light' };
  const scene = { width: 1000, height: 500, grid };

  it('snaps to squares, and small tokens to quarters of a square', () => {
    expect(snapToGrid(2.4, 1)).toBe(2);
    expect(snapToGrid(2.6, 3)).toBe(3);
    expect(snapToGrid(2.3, 0.5)).toBe(2.5);
  });

  it.each([
    ['in the same square', { x: 4, y: 4, size: 1 }, true],
    ['touching at a corner', { x: 3, y: 5, size: 1 }, true],
    ['a square between them', { x: 6, y: 4, size: 1 }, false],
    ['half a square between them, off the grid', { x: 5.5, y: 4, size: 1 }, true],
    ['a large one that reaches it', { x: 1, y: 1, size: 3 }, true],
    ['a large one that does not', { x: 0, y: 0, size: 3 }, false],
    ['a tiny one beside it', { x: 3.5, y: 4.25, size: 0.5 }, true],
  ])('knows who is beside something: %s', (_, other, expected) => {
    const item = { x: 4, y: 4, size: 1 } as const;
    expect(areBeside(item, other as typeof item)).toBe(expected);
    expect(areBeside(other as typeof item, item)).toBe(expected);
  });

  it('keeps the center of a token on the map', () => {
    expect(keepOnMap(scene, 1, { x: 3, y: 2 })).toEqual({ x: 3, y: 2 });
    expect(keepOnMap(scene, 1, { x: -9, y: 99 })).toEqual({ x: -1, y: 4.5 });
    expect(keepOnMap(scene, 2, { x: 99, y: -9 })).toEqual({ x: 8.5, y: -1 });
  });
});

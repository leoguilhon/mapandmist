import { cropInPixels, CROP_SIZE_MIN } from '@app/shared';
import { describe, expect, it } from 'vitest';
import { moveCrop, pictureInFrame, resizeCrop, sizeOfZoom, startCrop, zoomOf } from './crop.js';

const UPRIGHT = { width: 800, height: 1200 };
const SQUARE = { width: 500, height: 500 };

describe('cutting a square out of a picture', () => {
  it('starts with all of a square one, and with the top of an upright one', () => {
    expect(startCrop(SQUARE)).toEqual({ x: 0, y: 0, size: 1 });
    expect(cropInPixels(UPRIGHT, startCrop(UPRIGHT))).toEqual({ left: 160, top: 48, side: 480 });
  });

  it('moves by parts of the square and stops at the edges', () => {
    const crop = { x: 0.25, y: 0.25, size: 0.5 };
    const moved = moveCrop(UPRIGHT, crop, 0.5, 0.5);
    expect(cropInPixels(UPRIGHT, moved)).toEqual({ left: 400, top: 500, side: 400 });
    const corner = moveCrop(UPRIGHT, crop, 9, 9);
    expect(cropInPixels(UPRIGHT, corner)).toEqual({ left: 400, top: 800, side: 400 });
    expect(moveCrop(UPRIGHT, crop, -9, -9)).toMatchObject({ x: 0, y: 0 });
  });

  it('changes its size around the middle, between the limits', () => {
    const smaller = resizeCrop(SQUARE, { x: 0, y: 0, size: 1 }, 0.5);
    expect(smaller).toEqual({ x: 0.25, y: 0.25, size: 0.5 });
    expect(resizeCrop(SQUARE, smaller, 7)).toEqual({ x: 0, y: 0, size: 1 });
    expect(resizeCrop(SQUARE, smaller, 0).size).toBe(CROP_SIZE_MIN);
  });

  it('is drawn with the square filling the frame', () => {
    const frame = pictureInFrame(UPRIGHT, { x: 0.25, y: 0.25, size: 0.5 });
    expect(frame).toEqual({ left: '-50%', top: '-75%', width: '200%', height: '300%' });
  });

  it('goes back and forth between zoom and size', () => {
    expect(zoomOf(1)).toBeCloseTo(0);
    expect(zoomOf(CROP_SIZE_MIN)).toBeCloseTo(1);
    expect(sizeOfZoom(zoomOf(0.4))).toBeCloseTo(0.4);
  });
});

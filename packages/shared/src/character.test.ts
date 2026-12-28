import { describe, expect, it } from 'vitest';
import { faceOf, followLook } from './character.js';

const showing = (faceId: string) => ({
  portrait: { imageId: 'whole', faceId, crop: { x: 0, y: 0, size: 1 } },
});
const plain = { portrait: null };

describe('what a token shows', () => {
  it('is the face of its character, if they have one', () => {
    expect(faceOf(showing('new'))).toBe('new');
    expect(faceOf(plain)).toBeNull();
    expect(faceOf(undefined)).toBeNull();
  });

  it('changes with what it is', () => {
    expect(followLook(null, null, 'new')).toBe('new');
    expect(followLook('old', 'old', 'new')).toBe('new');
    expect(followLook('old', 'old', null)).toBeNull();
  });

  it('stays when it is a picture of its own', () => {
    expect(followLook('mask', 'old', 'new')).toBe('mask');
    expect(followLook('mask', null, null)).toBe('mask');
  });
});

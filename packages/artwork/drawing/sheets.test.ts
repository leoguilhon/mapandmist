import { expect, it } from 'vitest';
import { KINDS, requestFor } from './sheets.ts';

const items = KINDS.find((kind) => kind.folder === 'items')!;

it('keeps the order of ordinary weapons in a gouache sheet', () => {
  const names = [
    'trident',
    'war-pick',
    'warhammer',
    'whip',
    'blowgun',
    'hand-crossbow',
    'heavy-crossbow',
    'longbow',
    'net',
  ];
  const prompt = requestFor(items, 3, names);
  expect(prompt).toContain('gouache');
  expect(prompt).toContain('3x3');
  expect(prompt).toContain(`Row top, left: ${items.looks.trident}.`);
  expect(prompt).toContain(`Row bottom, right: ${items.looks.net}.`);
});

it('asks for one illustration when drawing a single weapon', () => {
  const prompt = requestFor(items, 1, ['dagger']);
  expect(prompt).toContain('gouache');
  expect(prompt).not.toContain('grid');
  expect(prompt).not.toContain('Zoom out');
});

it('preserves the usual item style on sheets that include magic items', () => {
  const prompt = requestFor(items, 2, ['dagger', 'dagger-of-venom', 'spear', 'net']);
  expect(prompt).toContain(items.style);
  expect(prompt).toContain(`Top right: ${items.looks['dagger-of-venom']}.`);
});

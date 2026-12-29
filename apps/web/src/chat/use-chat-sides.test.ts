import { sideOf } from '@app/shared';
import { describe, expect, it } from 'vitest';
import { knownAudience } from './use-chat-sides.js';

const BIA = '6f0c4f0e-3f0a-4d53-9f0b-0f8f3c1f5a11';
const member = { userId: BIA, displayName: 'Bia', role: 'player' };
const campaign = { members: [member] } as unknown as Parameters<typeof knownAudience>[1];

describe('sides of the chat', () => {
  it('have what everyone reads on one and all the rest on the other', () => {
    expect(sideOf('everyone')).toBe('everyone');
    expect(sideOf('gm')).toBe('private');
    expect(sideOf(BIA)).toBe('private');
  });

  it('never turn what was for a player who left into something for everyone', () => {
    for (const to of ['everyone', 'gm', BIA]) expect(knownAudience(to, campaign)).toBe(to);
    expect(knownAudience(BIA, { members: [] })).toBe('gm');
  });
});

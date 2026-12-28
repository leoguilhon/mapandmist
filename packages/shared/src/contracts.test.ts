import { describe, expect, it } from 'vitest';
import { CampaignInput, RegisterInput } from './index.js';

const account = {
  displayName: 'Mestre',
  email: 'gm@example.com',
  password: 'a-long-password',
  language: 'en',
};
const campaign = {
  ...{ name: 'A Mina', description: '', coverBiome: 'forest', coverSeed: 7 },
  acceptsSaved: false,
};

describe('RegisterInput', () => {
  it('normalizes the email and trims the name, but never touches the password', () => {
    const parsed = RegisterInput.parse({
      displayName: '  Mestre  ',
      email: ' GM@Example.com ',
      password: '  spaces kept  ',
      language: 'pt',
    });
    expect(parsed).toEqual({
      displayName: 'Mestre',
      email: 'gm@example.com',
      password: '  spaces kept  ',
      language: 'pt',
    });
  });

  it.each([
    { ...account, email: 'not-an-email' },
    { ...account, password: 'short' },
    { ...account, displayName: ' x ' },
    { ...account, admin: true },
    { ...account, language: 'fr' },
    { ...account, language: undefined },
  ])('refuses %o', (input) => {
    expect(RegisterInput.safeParse(input).success).toBe(false);
  });
});

describe('CampaignInput', () => {
  it('accepts an empty description', () => {
    expect(CampaignInput.safeParse(campaign).success).toBe(true);
  });

  it.each([
    { ...campaign, name: '   ' },
    { ...campaign, name: 'x'.repeat(61) },
    { ...campaign, coverBiome: 'moon' },
    { ...campaign, coverSeed: 1.5 },
    { ...campaign, coverSeed: -1 },
    { ...campaign, acceptsSaved: undefined },
  ])('refuses %o', (input) => {
    expect(CampaignInput.safeParse(input).success).toBe(false);
  });
});

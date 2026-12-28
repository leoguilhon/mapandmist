import { newItem, newSpell, newWeapon } from '@app/dnd5e';
import { afterEach, describe, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetModules();
});

/** Opens the page as someone whose browser keeps these things. */
function openWith(kept: Record<string, string>, { full = false } = {}) {
  vi.resetModules();
  const saved = new Map(Object.entries(kept));
  const storage = {
    getItem: (key: string) => saved.get(key) ?? null,
    setItem: (key: string, value: string) => {
      if (full) throw new Error('The storage is full.');
      saved.set(key, value);
    },
    removeItem: (key: string) => saved.delete(key),
  };
  const reload = vi.fn();
  vi.stubGlobal('localStorage', storage);
  vi.stubGlobal('sessionStorage', storage);
  vi.stubGlobal('window', { location: { reload } });
  return { saved, reload };
}

describe('the language of the page', () => {
  it('is English until someone chooses another', async () => {
    openWith({});
    expect((await import('./language.js')).language).toBe('en');
    openWith({ language: 'klingon' });
    expect((await import('./language.js')).language).toBe('en');
    openWith({ language: 'pt' });
    expect(await import('./language.js')).toMatchObject({ language: 'pt', locale: 'pt-BR' });
  });

  it('changes by loading the page again, once', async () => {
    const { reload, saved } = openWith({});
    const { switchLanguage } = await import('./language.js');
    expect(switchLanguage('en')).toBe(false);
    expect(reload).not.toHaveBeenCalled();
    expect(switchLanguage('pt')).toBe(true);
    expect(reload).toHaveBeenCalledOnce();
    expect(saved.get('language')).toBe('pt');
  });

  it('does not load the page forever in a browser that keeps nothing', async () => {
    const { reload } = openWith({}, { full: true });
    const { inLanguageOf } = await import('./language.js');
    const account = { language: 'pt' as const };
    expect(await inLanguageOf(account)).toBe(account);
    expect(reload).not.toHaveBeenCalled();
  });

  it('gives the account what was chosen before signing in, and only that one', async () => {
    openWith({});
    const first = await import('./language.js');
    expect(first.chosenLanguage()).toBeUndefined();
    first.chooseBeforeSigningIn('en');
    expect(first.chosenLanguage()).toBe('en');
    await first.inLanguageOf({ language: 'en' });
    expect(first.chosenLanguage()).toBeUndefined();
  });
});

describe('in Portuguese', () => {
  it('reads like the tables of Brazil', async () => {
    openWith({ language: 'pt' });
    const { copy, checkTitle } = await import('./copy.js');
    const { describeDuration, describeItem, describeSpell, formatWeight, originalNameOf } =
      await import('./compendium/describe.js');
    const { formatDistance } = await import('./characters/format.js');

    expect(copy.creatureKind('beast', 'medium')).toBe('Fera Média');
    expect(copy.creatureKind('dragon', 'medium')).toBe('Dragão Médio');
    expect(checkTitle({ kind: 'ability', ability: 'strength' }, '')).toBe('Teste de Força');
    const sword = { ...newItem(), weapon: { ...newWeapon(), training: 'martial' as const } };
    expect(describeItem({ ...sword, category: 'weapon', rarity: 'rare' })).toBe(
      'Arma marcial · Raro',
    );
    expect(describeSpell(newSpell())).toBe('Evocação, 1º nível');
    const long = { ...newSpell(), duration: 'Até 1 hora', concentration: true };
    expect(describeDuration(long)).toBe('Concentração, até 1 hora');
    expect([1.5, 0.025, 0, 27.5].map(formatWeight)).toEqual(['1,5 kg', '25 g', '0 kg', '27,5 kg']);
    expect(formatDistance(25)).toBe('7,5 m');
    expect(originalNameOf({ name: 'Luz', otherName: 'Light' })).toBe('Light');
  });
});

describe('in English', () => {
  it('counts levels the way the rules do', async () => {
    openWith({});
    const { copy, checkTitle } = await import('./copy.js');
    const { originalNameOf } = await import('./compendium/describe.js');
    expect([1, 2, 3, 4, 9].map(copy.spells.level)).toEqual([
      '1st level',
      '2nd level',
      '3rd level',
      '4th level',
      '9th level',
    ]);
    expect(copy.creatureKind('beast', 'medium')).toBe('Medium beast');
    expect(checkTitle({ kind: 'save', ability: 'wisdom' }, '')).toBe('Wisdom saving throw');
    expect(originalNameOf({ name: 'Light', otherName: 'Luz' })).toBeUndefined();
  });
});

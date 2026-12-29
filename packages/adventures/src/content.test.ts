import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  armorClassOf,
  emptyPurse,
  ItemStack,
  kitOf,
  LANGUAGES,
  newState,
  Purse,
  squaresOf,
} from '@app/dnd5e';
import { SRD_CATALOG, SRD_LIBRARY } from '@app/dnd5e/compendium';
import { findMonster, SRD_MONSTERS } from '@app/dnd5e/monsters';
import {
  CampaignInput,
  CharacterInput,
  CreatureInput,
  NewItemInput,
  SayMessage,
  StoryPageInput,
  TOKEN_NAME_MAX,
  PAGES_MAX,
} from '@app/shared';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import { READY_CAMPAIGNS, readyCharacters, type ReadyLoot, type ReadyScene } from './index.js';

it('tells every ready character apart by their look', () => {
  const [english, ...others] = LANGUAGES.map((language) =>
    readyCharacters(language).map(({ look }) => look),
  );
  expect(new Set(english).size).toBe(english!.length);
  for (const looks of others) expect(looks).toEqual(english);
});

it('gives every ready character the same name in every language', () => {
  const [english, ...others] = LANGUAGES.map((language) =>
    readyCharacters(language).map(({ name }) => name),
  );
  expect(new Set(english).size).toBe(english!.length);
  for (const names of others) expect(names).toEqual(english);
});

const mapOf = (campaign: string, scene: string) =>
  new URL(`../maps/${campaign}/${scene}.webp`, import.meta.url);

/** All there is to find, also inside of something. */
const everythingIn = ({ treasure }: ReadyScene): readonly ReadyLoot[] =>
  treasure.flatMap((found) => [found, ...(found.inside ?? [])]);

/** Without what differs from one language to another. */
const untold = ({ name: _name, note: _note, ...same }: ReadyLoot) => same;

/** What each ready character should have with what they wear. */
const ARMOR_CLASSES: Readonly<Record<string, number>> = {
  ...{ 'human-fighter': 19, 'dwarf-cleric': 18, 'halfling-rogue': 14, 'elf-wizard': 13 },
  ...{
    'human-barbarian': 14,
    'halfling-cleric': 18,
    'dwarf-ranger': 16,
    'tiefling-sorcerer': 15,
  },
  ...{ 'half-orc-paladin': 18, 'elf-druid': 16, 'halfling-ranger': 14, 'tiefling-bard': 13 },
  ...{ 'dragonborn-fighter': 16, 'human-cleric': 18, 'gnome-rogue': 13, 'half-elf-wizard': 12 },
  ...{ 'half-orc-fighter': 18, 'gnome-cleric': 17, 'half-elf-monk': 15, 'dragonborn-sorcerer': 14 },
  ...{ 'human-rogue': 14, 'dwarf-paladin': 18, 'elf-bard': 14, 'tiefling-wizard': 12 },
};

const inEveryLanguage = LANGUAGES.flatMap((language) =>
  READY_CAMPAIGNS[language].map((ready) => ({ language, name: ready.name, ready })),
);

describe.each(inEveryLanguage)('$name ($language)', ({ language, ready }) => {
  const { scenes, creatures, items, characters, pages } = ready;
  const catalog = SRD_CATALOG[language];
  const creatureOf = (id: string) =>
    creatures.find((own) => own.id === id) ?? findMonster(id, language);
  const itemOf = (id: string) => items.find((own) => own.id === id)?.item ?? catalog.item(id);

  it('is valid for the server', () => {
    const { name, description, coverBiome, coverSeed } = ready;
    CampaignInput.parse({ name, description, coverBiome, coverSeed, acceptsSaved: false });
    for (const creature of creatures) {
      CreatureInput.parse({ name: creature.name, statBlock: creature.statBlock });
    }
    for (const { item, basedOn } of items) {
      NewItemInput.parse({ item });
      if (basedOn) expect(catalog.item(basedOn), basedOn).toBeDefined();
    }
    for (const { name: character, sheet } of characters) {
      const attacks = sheet.attacks.map((attack) => ({ ...attack, id: crypto.randomUUID() }));
      CharacterInput.parse({ name: character, ownerId: null, sheet: { ...sheet, attacks } });
    }
    for (const { chapter, title, text } of pages) StoryPageInput.parse({ chapter, title, text });
    expect(pages.length).toBeLessThanOrEqual(PAGES_MAX);
  });

  it('has characters with what the rules know', () => {
    for (const { name, items, spells, sheet } of characters) {
      for (const { id } of items) expect(catalog.item(id), `${name}: ${id}`).toBeDefined();
      for (const { id } of spells) expect(catalog.spell(id), `${name}: ${id}`).toBeDefined();
      expect(spells.length > 0, name).toBe(sheet.spellcasting.ability !== null);
    }
    const classes = characters.map(({ look, sheet, items }) => {
      const held = items.map(({ id, quantity = 1, equipped = false }) => ({
        ...{ id: crypto.randomUUID(), item: id, quantity, equipped },
        ...{ attuned: false, proficient: true, note: '' },
      }));
      const whole = { ...sheet, attacks: [] };
      const { total } = armorClassOf(
        whole,
        kitOf({ ...newState(whole), items: held }, catalog).items,
      );
      return [look, total];
    });
    expect(classes).toEqual(characters.map(({ look }) => [look, ARMOR_CLASSES[look]]));
  });

  it('names nothing twice', () => {
    for (const names of [
      scenes.map(({ id }) => id),
      creatures.map(({ id }) => id),
      items.map(({ id }) => id),
      items.map(({ item }) => item.name),
      pages.map(({ title }) => title.toLowerCase()),
    ]) {
      expect(new Set(names).size).toBe(names.length);
    }
  });

  it('keeps each chapter together', () => {
    const chapters = pages.map(({ chapter }) => chapter);
    const changes = chapters.filter((chapter, index) => chapter !== chapters[index - 1]);
    expect(new Set(changes).size).toBe(changes.length);
  });

  it.each(scenes)('puts everything on the map: $name', async (scene) => {
    const file = mapOf(ready.id, scene.id);
    expect(existsSync(mapOf(ready.id, `${scene.id}-small`))).toBe(true);
    const { width, height } = await sharp(fileURLToPath(file)).metadata();
    expect(width! / scene.columns).toBe(height! / scene.rows);

    const taken: { x: number; y: number; size: number }[] = [];
    const place = (x: number, y: number, size: number) => {
      expect(x >= 0 && y >= 0 && x + size <= scene.columns && y + size <= scene.rows).toBe(true);
      const covered = taken.filter(
        (one) =>
          Math.max(one.x - x - size, x - one.x - one.size) < 0 &&
          Math.max(one.y - y - size, y - one.y - one.size) < 0,
      );
      expect(covered, `${x}, ${y}`).toEqual([]);
      taken.push({ x, y, size });
    };
    for (const { creature: id, name, at } of scene.tokens) {
      const creature = creatureOf(id);
      expect(creature, id).toBeDefined();
      expect((name ?? creature!.name).length).toBeLessThanOrEqual(TOKEN_NAME_MAX);
      place(at[0], at[1], Math.ceil(squaresOf(creature!.statBlock.size)));
    }
    for (const { item: id, name, quantity = 1, note = '', gold = 0 } of everythingIn(scene)) {
      const item = itemOf(id);
      expect(item, id).toBeDefined();
      expect((name ?? item!.name).length).toBeLessThanOrEqual(TOKEN_NAME_MAX);
      ItemStack.parse({ item: id, quantity, note });
      Purse.parse({ ...emptyPurse(), gold });
      // What the rules leave open was chosen.
      const { kinds = [] } =
        SRD_LIBRARY[language].items.find((srd) => srd.id === id)?.choices ?? {};
      if (kinds.length > 0) expect(kinds, id).toContain(note);
    }
    for (const { at, size = 1, item, inside } of scene.treasure) {
      place(at[0], at[1], size);
      // A chest is there for what it holds.
      if (item === 'chest') expect(inside).toBeDefined();
    }
    expect(scene.party).toHaveLength(characters.length);
    for (const [column, row] of scene.party) place(column, row, 1);

    for (const { place: pin, title } of pages) {
      if (pin?.scene !== scene.id) continue;
      expect(pin.at[0], title).toBeLessThan(scene.columns);
      expect(pin.at[1], title).toBeLessThan(scene.rows);
    }
  });

  it('has pins only on its own maps', () => {
    const ids = scenes.map(({ id }) => id);
    for (const { place } of pages) if (place) expect(ids).toContain(place.scene);
  });

  it('links only to what exists', () => {
    const known = new Set(
      [
        ...pages.map(({ title }) => title),
        ...creatures.map(({ name }) => name),
        ...items.map(({ item }) => item.name),
        ...[
          ...SRD_MONSTERS[language],
          ...SRD_LIBRARY[language].items,
          ...SRD_LIBRARY[language].spells,
        ].map(({ name }) => name),
      ].map((name) => name.toLowerCase()),
    );
    for (const { title, text } of pages) {
      for (const [, name] of text.matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g)) {
        expect(known, `${title}: ${name}`).toContain(name!.toLowerCase());
      }
      expect(text.replace(/\[\[[^\]]+\]\]/g, ''), title).not.toMatch(/\[\[|\]\]/);
      expect(text.split('**').length % 2, title).toBe(1);
      for (const line of text.split('\n')) expect(line.split('||').length % 2, line).toBe(1);
    }
  });

  it('has nothing to read aloud that does not fit in a message', () => {
    for (const { title, text } of pages) {
      for (const [, quote] of text.matchAll(/^> (.+)$/gm)) {
        expect(SayMessage.safeParse({ text: quote, to: 'everyone' }).success, title).toBe(true);
      }
    }
  });
});

describe('the two languages', () => {
  const numbers = (text: string) => text.match(/\d+d\d+/g) ?? [];
  const count = (text: string, mark: RegExp) => (text.match(mark) ?? []).length;

  it('offer the same campaigns', () => {
    expect(READY_CAMPAIGNS.pt.map(({ id }) => id)).toEqual(READY_CAMPAIGNS.en.map(({ id }) => id));
  });

  it.each(READY_CAMPAIGNS.en.map((en, index) => ({ en, pt: READY_CAMPAIGNS.pt[index]! })))(
    'tell the same story: $en.name',
    ({ en, pt }) => {
      expect(pt.pages.map(({ id, place }) => ({ id, place }))).toEqual(
        en.pages.map(({ id, place }) => ({ id, place })),
      );
      en.pages.forEach(({ title, text }, index) => {
        const other = pt.pages[index]!.text;
        expect(numbers(other), title).toEqual(numbers(text));
        for (const mark of [/\[\[/g, /^> /gm, /^- /gm, /^## /gm, /\|\|/g, /\n/g]) {
          expect(count(other, mark), `${title}: ${mark}`).toBe(count(text, mark));
        }
      });
      const places = ({ scenes }: typeof en) =>
        scenes.map(({ id, tokens, treasure, party }) => ({
          ...{ id, party },
          tokens: tokens.map(({ creature, at }) => ({ creature, at })),
          treasure: treasure.map(({ inside = [], ...found }) => [found, ...inside].map(untold)),
        }));
      expect(places(pt)).toEqual(places(en));
      expect(pt.creatures.map(({ id, statBlock }) => [id, statBlock.challenge])).toEqual(
        en.creatures.map(({ id, statBlock }) => [id, statBlock.challenge]),
      );
      const things = ({ items }: typeof en) =>
        items.map(({ id, basedOn, item: { cost, weight, rarity } }) => ({
          ...{ id, basedOn, cost, weight, rarity },
        }));
      expect(things(pt)).toEqual(things(en));
    },
  );
});

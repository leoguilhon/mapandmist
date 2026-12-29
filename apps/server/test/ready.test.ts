import { READY_CAMPAIGNS, type ReadyLoot } from '@app/adventures';
import { CREATURE_ARTWORK } from '@app/artwork';
import { ITEM_ARTWORK, OPEN_ITEM_ARTWORK } from '@app/artwork/items';
import { STORY_ITEM_ARTWORK } from '@app/artwork/story-items';
import { SRD_CATALOG } from '@app/dnd5e/compendium';
import {
  isInFog,
  type CampaignDetail,
  type CampaignSummary,
  type ReadyCampaignSummary,
} from '@app/shared';
import sharp from 'sharp';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { startApi, type Api, type Person } from './api.js';
import { change } from './scenes.js';
import { sit } from './seat.js';

const MILL = READY_CAMPAIGNS.pt.find(({ id }) => id === 'windless-mill')!;

let api: Api;

beforeAll(async () => {
  api = await startApi({ tables: true });
});
afterAll(() => api.close());

async function start({ cookie }: Person, readyId: string): Promise<CampaignDetail> {
  const reply = await api.call<CampaignDetail>('POST', `/ready-campaigns/${readyId}/start`, {
    cookie,
  });
  expect(reply.status).toBe(201);
  return reply.body;
}

describe('ready campaigns', () => {
  it('are shown before being chosen, without their stories', async () => {
    const { cookie } = await api.person('Mestre');
    const reply = await api.call<ReadyCampaignSummary[]>('GET', '/ready-campaigns', { cookie });
    expect(reply.body.map(({ id }) => id)).toEqual(READY_CAMPAIGNS.pt.map(({ id }) => id));
    expect(reply.body.map(({ name }) => name)).toEqual(READY_CAMPAIGNS.pt.map(({ name }) => name));
    for (const ready of reply.body) {
      expect(ready.maps.length).toBeGreaterThan(0);
      expect(JSON.stringify(ready).length).toBeLessThan(3000);
      for (const map of ready.maps) {
        const picture = await fetch(
          `${api.origin}/api/ready-campaigns/${ready.id}/maps/${map.id}`,
          {
            headers: { cookie: cookie! },
          },
        );
        expect(picture.status).toBe(200);
        const file = Buffer.from(await picture.arrayBuffer());
        expect((await sharp(file).metadata()).width).toBe(720);
      }
    }
  });

  it('are only for who has an account, and only the ones there are', async () => {
    const { cookie } = await api.person('Mestre');
    const { id } = MILL;
    expect((await api.call('GET', '/ready-campaigns')).status).toBe(401);
    expect((await api.call('POST', `/ready-campaigns/${id}/start`)).status).toBe(401);
    for (const [method, path] of [
      ['POST', '/ready-campaigns/outra/start'],
      ['GET', `/ready-campaigns/${id}/maps/outro`],
      ['GET', `/ready-campaigns/${id}/maps/..%2F..%2Fpackage.json`],
      ['GET', '/ready-campaigns/outra/maps/mill'],
    ] as const) {
      expect((await api.call(method, path, { cookie })).status, path).toBe(404);
    }
  });

  it('are offered in the language of each person', async () => {
    const { cookie } = await api.person('Master', 'en');
    const reply = await api.call<ReadyCampaignSummary[]>('GET', '/ready-campaigns', { cookie });
    expect(reply.body.map(({ name }) => name)).toEqual(READY_CAMPAIGNS.en.map(({ name }) => name));
  });

  it.each([
    ...READY_CAMPAIGNS.pt.map((ready) => ({ name: ready.name, ready, who: 'Mestre' })),
    ...READY_CAMPAIGNS.en.map((ready) => ({ name: ready.name, ready, who: 'Master' })),
  ])('$name becomes a campaign with everything in it', async ({ ready, who }) => {
    const gm = await api.person(who, who === 'Master' ? 'en' : 'pt');
    const campaign = await start(gm, ready.id);
    expect(campaign).toMatchObject({
      ...{ name: ready.name, description: ready.description, role: 'gm' },
      ...{ coverBiome: ready.coverBiome, coverSeed: ready.coverSeed },
      acceptsSaved: false,
    });

    const master = await sit(api, gm, campaign.id);
    await vi.waitFor(() => expect(master.told.story).toHaveLength(ready.pages.length));
    const { told } = master;
    expect(told.creatures?.map(({ name }) => name).sort()).toEqual(
      ready.creatures.map(({ name }) => name).sort(),
    );
    expect(told.items?.map(({ item, basedOn }) => ({ item, basedOn }))).toEqual(
      expect.arrayContaining(ready.items.map(({ item, basedOn = null }) => ({ item, basedOn }))),
    );
    expect(told.characters?.map(({ name }) => name).sort()).toEqual(
      ready.characters.map(({ name }) => name).sort(),
    );
    for (const { sheet, state, ownerId, portrait } of told.characters!) {
      expect(ownerId).toBeNull();
      expect(portrait).toMatchObject({ crop: { size: 0.7 } });
      expect(state.hitPoints).toBe(sheet.maxHitPoints);
    }
    await vi.waitFor(() => expect(told.scenes?.scenes).toHaveLength(ready.scenes.length));
    expect(told.scenes!.scenes.map(({ name }) => name)).toEqual(
      ready.scenes.map(({ name }) => name),
    );
    // The players see nothing until the game master shows them a map.
    expect(told.scenes!.activeId).toBeNull();

    const sceneIds = told.scenes!.scenes.map(({ id }) => id);
    told.story!.forEach((page, index) => {
      const { chapter, title, text, place } = ready.pages[index]!;
      expect(page).toMatchObject({ chapter, title, text });
      const scene = ready.scenes.findIndex(({ id }) => id === place?.scene);
      expect(page.place).toEqual(
        place ? { sceneId: sceneIds[scene], x: place.at[0], y: place.at[1] } : null,
      );
    });

    const ownId = (name: string) => told.items!.find(({ item }) => item.name === name)!.id;

    for (const [index, scene] of ready.scenes.entries()) {
      master.room.send('view', { sceneId: sceneIds[index]! });
      await vi.waitFor(() => expect(told.board?.scene.id).toBe(sceneIds[index]));
      const board = told.board!;
      expect(board.scene.grid).toMatchObject({ offsetX: 0, offsetY: 0, tone: scene.gridTone });
      expect(board.scene.width / board.scene.grid.size).toBe(scene.columns);
      const [creatures, party, treasure] = [
        board.tokens.filter((token) => token.creatureId),
        board.tokens.filter((token) => token.characterId),
        board.tokens.filter((token) => token.item),
      ];
      expect(board.tokens).toHaveLength(creatures.length + party.length + treasure.length);
      const names = [...creatures, ...party].map(({ name }) => name);
      expect(new Set(names).size).toBe(names.length);
      expect(creatures.map(({ x, y }) => [x, y])).toEqual(scene.tokens.map(({ at }) => at));
      for (const { health } of creatures) expect(health!.hitPoints).toBe(health!.maximum);
      expect(creatures.map(({ imageId }) => imageId)).toEqual(
        scene.tokens.map(({ creature, look = creature, disguise }) =>
          disguise ? ITEM_ARTWORK[disguise] : CREATURE_ARTWORK[look],
        ),
      );
      expect(party).toHaveLength(ready.characters.length);
      const faceOf = (id: string | null) =>
        told.characters!.find((character) => character.id === id)?.portrait?.faceId;
      for (const token of party) expect(token.imageId).toBe(faceOf(token.characterId));
      const { item: srdItem } = SRD_CATALOG[who === 'Master' ? 'en' : 'pt'];
      expect(treasure).toMatchObject(
        scene.treasure.flatMap(
          ({ at: [x, y], size = 1, inside, open = false, locked = false, ...found }) => {
            const expected = ({ item: id, quantity = 1, note = '', gold, ...rest }: ReadyLoot) => {
              const own = ready.items.find((item) => item.id === id);
              const { name = own?.item.name ?? srdItem(id)!.name, hidden = false } = rest;
              return {
                ...{ x, y, hidden, size: 1, coins: gold ? { gold } : null },
                name: quantity > 1 ? `${name} × ${quantity}` : name,
                // One drawn for the campaign is an image of it, like those of the game master.
                imageId: STORY_ITEM_ARTWORK[id]
                  ? told.pictures!.items[ownId(own!.item.name)]
                  : ITEM_ARTWORK[own?.basedOn ?? id],
                item: { item: own?.item ?? id, quantity, note },
              };
            };
            const container = board.tokens.find((token) => token.x === x && token.y === y)!;
            return [
              {
                ...expected(found),
                size,
                ...{ insideId: null, takeable: !locked, open: inside ? open : null },
                ...(open && { imageId: OPEN_ITEM_ARTWORK[found.item] }),
              },
              ...(inside ?? []).map((held) => ({
                ...expected(held),
                ...{ insideId: container.id, takeable: true, open: null },
              })),
            ];
          },
        ),
      );
      // The players find it as they go, but for a backpack that someone packs for them.
      const packed = treasure.find(({ item }) => item?.item === 'backpack')?.id;
      for (const token of treasure) {
        if (packed && [token.id, token.insideId].includes(packed)) continue;
        expect(token.hidden || isInFog(board.scene, token), token.name).toBe(true);
      }
      // Everyone arrives where they can see something.
      for (const token of party) expect(isInFog(board.scene, token), token.name).toBe(false);
    }
  });

  it('keeps the story and what the fog hides from the players', async () => {
    const [gm, bia] = [await api.person('Mestre'), await api.person('Bia')];
    const { id } = await start(gm, MILL.id);
    await api.join(bia, await api.invite(gm, (await api.createTable(gm, id)).id));
    const [master, player] = [await sit(api, gm, id), await sit(api, bia, id)];
    await vi.waitFor(() => expect(master.told.scenes).toBeDefined());
    expect(player.told.board ?? null).toBeNull();

    const [first] = master.told.scenes!.scenes;
    await change(api, gm, id, 'PUT', '/active-scene', { sceneId: first!.id });
    await vi.waitFor(() => expect(player.told.board?.scene.id).toBe(first!.id));
    const seen = player.told.board!.tokens.map(({ name }) => name);
    expect(seen).toContain('Dona Celeste');
    expect(seen).not.toContain('Desperto');
    expect(player.told.board!.tokens.every(({ creatureId }) => !creatureId)).toBe(true);
    expect(player.told.board!.scene.fog).toBeNull();
    expect(player.told.board!.scene.imageId).not.toBe(first!.imageId);
    expect(player.told.story).toBeUndefined();
    expect(player.told.creatures).toBeUndefined();
    await vi.waitFor(() => expect(player.told.characters).toEqual([]));

    // A character given to a player brings its tokens along.
    const nina = master.told.characters!.find(({ name }) => name.startsWith('Nina'))!;
    await change(api, gm, id, 'PUT', `/characters/${nina.id}`, {
      ...{ name: nina.name, sheet: nina.sheet, ownerId: bia.id },
    });
    await vi.waitFor(() => {
      const token = player.told.board!.tokens.find(({ name }) => name === nina.name);
      const change = player.told.sights.findLast((sight) => sight.token?.name === nina.name);
      expect((change?.token ?? token)?.ownerId).toBe(bia.id);
    });
  });

  it('gives every campaign its own copy', async () => {
    const gm = await api.person('Mestre');
    const [one, two] = [await start(gm, MILL.id), await start(gm, MILL.id)];
    expect(one.id).not.toBe(two.id);
    const images = (campaignId: string) =>
      api.database.image.findMany({ where: { campaignId }, select: { id: true } });
    const [first, second] = [await images(one.id), await images(two.id)];
    // The maps, the key drawn for this story, and of each character the whole portrait and the face.
    expect(first).toHaveLength(MILL.scenes.length + 1 + 2 * MILL.characters.length);
    expect(first.map(({ id }) => id)).not.toEqual(expect.arrayContaining(second.map((i) => i.id)));

    expect((await api.call('DELETE', `/campaigns/${one.id}`, { cookie: gm.cookie })).status).toBe(
      204,
    );
    const left = await api.call<CampaignSummary[]>('GET', '/campaigns', { cookie: gm.cookie });
    expect(left.body.map(({ id }) => id)).toContain(two.id);
    const picture = await fetch(`${api.origin}/api/images/${second[0]!.id}`, {
      headers: { cookie: gm.cookie! },
    });
    expect(picture.status).toBe(200);
  });
});

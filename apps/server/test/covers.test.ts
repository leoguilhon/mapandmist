import type { CampaignDetail, InvitePreview, PublicTable, TableDetail } from '@app/shared';
import sharp from 'sharp';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { startApi, TABLE, type Api, type Person } from './api.js';
import { picture } from './scenes.js';

let api: Api;
let file: Buffer;

beforeAll(async () => {
  api = await startApi();
  file = await picture(2400, 1200).jpeg().toBuffer();
});
afterAll(() => api.close());

const cover = ({ cookie }: Person, id: string, upload = file) =>
  api.upload<CampaignDetail>('PUT', `/campaigns/${id}/cover`, upload, { cookie });
const image = (imageId: string, cookie?: string) =>
  fetch(`${api.origin}/api/images/${imageId}`, { headers: cookie ? { cookie } : {} });

describe('the cover of a campaign', () => {
  it('may be a picture of the game master, until they want the drawn map back', async () => {
    const { gm, players, id, tableId } = await api.group('Bia');
    const [bia] = players as [Person];
    expect((await cover(bia, id)).body).toMatchObject({ error: 'game-master-only' });
    const wrong = await cover(gm, id, Buffer.from('not a picture'));
    expect(wrong.body).toMatchObject({ error: 'image-invalid' });

    const first = await cover(gm, id);
    expect(first).toMatchObject({ status: 200, body: { id, coverId: expect.any(String) } });
    const { coverId } = first.body;
    const seen = await image(coverId!, bia.cookie);
    const { width, height } = await sharp(await seen.arrayBuffer()).metadata();
    expect([width, height]).toEqual([1920, 960]);
    const table = await api.call<TableDetail>('GET', `/tables/${tableId}`, bia);
    expect(table.body.campaign).toMatchObject({ id, coverId });

    // Another one takes the place of the first, which goes away. Editing the rest keeps it.
    const second = (await cover(gm, id)).body.coverId!;
    expect(second).not.toBe(coverId);
    expect((await image(coverId!, gm.cookie)).status).toBe(404);
    const { name, description, coverBiome, coverSeed, acceptsSaved } = first.body;
    const edited = await api.call<CampaignDetail>('PUT', `/campaigns/${id}`, {
      body: { name, description, coverBiome, coverSeed, acceptsSaved },
      cookie: gm.cookie,
    });
    expect(edited.body.coverId).toBe(second);

    const remove = (cookie: string | undefined) =>
      api.call<CampaignDetail>('DELETE', `/campaigns/${id}/cover`, { cookie });
    expect((await remove(bia.cookie)).body).toMatchObject({ error: 'game-master-only' });
    expect((await remove(gm.cookie)).body.coverId).toBeNull();
    expect((await image(second, gm.cookie)).status).toBe(404);
  });

  it('is only for the group, or for whoever looks at a public table', async () => {
    const { gm, id, tableId, code } = await api.group();
    const eva = await api.person('Eva');
    const { coverId } = (await cover(gm, id)).body;
    expect((await image(coverId!, eva.cookie)).status).toBe(404);

    await api.call('PUT', `/tables/${tableId}`, {
      body: { ...TABLE, access: 'closed' },
      cookie: gm.cookie,
    });
    const found = await api.call<PublicTable>('GET', `/public-tables/${tableId}`, eva);
    expect(found.body.campaign?.coverId).toBe(coverId);
    expect((await image(coverId!, eva.cookie)).status).toBe(200);
    expect((await image(coverId!)).status).toBe(401);
    // An invitation opens without an account, which pictures ask for.
    const invitation = await api.call<InvitePreview>('GET', `/invites/${code}`);
    expect(invitation.body.campaign).toMatchObject({ coverId: null });
  });
});

import type { Account, CampaignDetail, CampaignSummary, InvitePreview } from '@app/shared';
import { beforeEach, describe, expect, it } from 'vitest';
import { hashSessionToken } from '../src/auth/session-tokens.js';
import { CAMPAIGN, PASSWORD, startApi, type Api } from './api.js';

let api: Api;

// A fresh server per test, so attempt limits do not leak between them.
beforeEach(async () => {
  api = await startApi();
  return () => api.close();
});

describe('accounts', () => {
  it('signs up, stays signed in, signs out and signs in again', async () => {
    const { email, cookie } = await api.signUp('Ana');
    const me = await api.call<Account>('GET', '/auth/me', { cookie });
    expect(me.body).toMatchObject({ displayName: 'Ana', email });
    expect(me.body).not.toHaveProperty('passwordHash');

    expect((await api.call('POST', '/auth/logout', { cookie })).status).toBe(204);
    expect(await api.call('GET', '/auth/me', { cookie })).toMatchObject({
      status: 401,
      body: { error: 'signed-out' },
    });

    const again = await api.call<Account>('POST', '/auth/login', {
      body: { email: email.toUpperCase(), password: PASSWORD },
    });
    expect(again.status).toBe(200);
    expect((await api.call('GET', '/auth/me', { cookie: again.cookie })).status).toBe(200);
  });

  it('keep the language each person chose', async () => {
    const { email, cookie } = await api.signUp('Ana', 'pt');
    const languageOf = async () =>
      (await api.call<Account>('GET', '/auth/me', { cookie })).body.language;
    const signIn = (language?: string) =>
      api.call<Account>('POST', '/auth/login', { body: { email, password: PASSWORD, language } });

    expect((await signIn()).body.language).toBe('pt');
    // Chosen on the screen where people sign in.
    expect((await signIn('en')).body.language).toBe('en');
    expect(await languageOf()).toBe('en');

    const change = (language: string, by = cookie) =>
      api.call<Account>('PUT', '/auth/me/language', { body: { language }, cookie: by });
    expect(await change('pt')).toMatchObject({ status: 200, body: { language: 'pt' } });
    expect(await languageOf()).toBe('pt');
    expect((await change('fr')).status).toBe(400);
    expect((await change('en', '')).status).toBe(401);
    expect(await languageOf()).toBe('pt');
  });

  it('starts in English for who had an account before there were languages', async () => {
    const { displayName, language } = await api.database.user.create({
      data: { displayName: 'Bia', email: `${crypto.randomUUID()}@example.com`, passwordHash: '' },
    });
    expect({ displayName, language }).toEqual({ displayName: 'Bia', language: 'en' });
  });

  it('answers the same for a wrong password and an unknown email', async () => {
    const { email } = await api.signUp('Ana');
    const wrong = await api.call('POST', '/auth/login', { body: { email, password: 'nope-nope' } });
    const unknown = await api.call('POST', '/auth/login', {
      body: { email: 'nobody@example.com', password: PASSWORD },
    });
    expect(wrong).toMatchObject({ status: 401, body: { error: 'wrong-credentials' } });
    expect(unknown).toEqual(wrong);
  });

  it('keeps one account per email, whatever the case', async () => {
    const { email } = await api.signUp('Ana');
    const reply = await api.call('POST', '/auth/register', {
      body: {
        ...{ displayName: 'Outra', email: email.toUpperCase() },
        ...{ password: PASSWORD, language: 'en' },
      },
    });
    expect(reply).toMatchObject({ status: 409, body: { error: 'email-taken' } });
  });

  it('stops repeated guesses for one email', async () => {
    const { email } = await api.signUp('Ana');
    for (let attempt = 0; attempt < 10; attempt += 1) {
      await api.call('POST', '/auth/login', { body: { email, password: 'nope-nope' } });
    }
    const reply = await api.call('POST', '/auth/login', { body: { email, password: PASSWORD } });
    expect(reply).toMatchObject({ status: 429, body: { error: 'too-many-attempts' } });
  });

  it('refuses an expired session', async () => {
    const { cookie } = await api.signUp('Ana');
    await api.database.session.update({
      where: { tokenHash: hashSessionToken(cookie!.split('=')[1]!) },
      data: { expiresAt: new Date(Date.now() - 1000) },
    });
    expect((await api.call('GET', '/auth/me', { cookie })).status).toBe(401);
  });

  it('refuses changes that are not JSON, which another site could forge', async () => {
    const reply = await fetch(`${api.origin}/api/auth/logout`, { method: 'POST', body: 'x' });
    expect(reply.status).toBe(415);
  });
});

describe('campaigns', () => {
  it('needs an account', async () => {
    expect((await api.call('GET', '/campaigns')).status).toBe(401);
    expect((await api.call('POST', '/campaigns', { body: CAMPAIGN })).status).toBe(401);
  });

  it('makes the creator the game master', async () => {
    const ana = await api.signUp('Ana');
    const campaign = await api.createCampaign(ana);
    expect(campaign).toMatchObject({ ...CAMPAIGN, system: 'dnd5e', role: 'gm', memberCount: 1 });
    expect(campaign.members).toEqual([
      { userId: ana.id, displayName: 'Ana', role: 'gm', avatarId: null, accent: 'cyan' },
    ]);
  });

  it('lists only the campaigns the person takes part in, last changed first', async () => {
    const ana = await api.signUp('Ana');
    const bia = await api.signUp('Bia');
    const first = await api.createCampaign(ana, { name: 'Primeira' });
    await api.createCampaign(ana, { name: 'Segunda' });
    await api.createCampaign(bia, { name: 'De outra pessoa' });
    await api.call('PUT', `/campaigns/${first.id}`, {
      body: { ...CAMPAIGN, name: 'Primeira, editada' },
      cookie: ana.cookie,
    });
    const list = await api.call<CampaignSummary[]>('GET', '/campaigns', { cookie: ana.cookie });
    expect(list.body.map(({ name }) => name)).toEqual(['Primeira, editada', 'Segunda']);
  });

  it('hides a campaign from people outside it', async () => {
    const ana = await api.signUp('Ana');
    const { cookie } = await api.signUp('Bia');
    const { id } = await api.createCampaign(ana);
    const hidden = { status: 404, body: { error: 'not-found' } };
    expect(await api.call('GET', `/campaigns/${id}`, { cookie })).toMatchObject(hidden);
    expect(await api.call('PUT', `/campaigns/${id}`, { body: CAMPAIGN, cookie })).toMatchObject(
      hidden,
    );
    expect(await api.call('DELETE', `/campaigns/${id}`, { cookie })).toMatchObject(hidden);
    expect(await api.call('GET', '/campaigns/not-an-id', { cookie })).toMatchObject(hidden);
  });

  it('lets players see the campaign, but only the game master change it', async () => {
    const ana = await api.signUp('Ana');
    const bia = await api.signUp('Bia');
    const { id } = await api.createCampaign(ana);
    await api.join(bia, await api.invite(ana, id));

    const seen = await api.call<CampaignDetail>('GET', `/campaigns/${id}`, { cookie: bia.cookie });
    expect(seen.body).toMatchObject({ role: 'player', memberCount: 2 });
    expect(seen.body.members.map(({ displayName }) => displayName)).toEqual(['Ana', 'Bia']);

    const refused = { status: 403, body: { error: 'game-master-only' } };
    expect(
      await api.call('PUT', `/campaigns/${id}`, { body: CAMPAIGN, cookie: bia.cookie }),
    ).toMatchObject(refused);
    expect(await api.call('DELETE', `/campaigns/${id}`, { cookie: bia.cookie })).toMatchObject(
      refused,
    );

    expect((await api.call('DELETE', `/campaigns/${id}`, { cookie: ana.cookie })).status).toBe(204);
    expect((await api.call('GET', `/campaigns/${id}`, { cookie: ana.cookie })).status).toBe(404);
  });
});

describe('invites', () => {
  it('shows the invitation without an account and lets its holder join as a player', async () => {
    const ana = await api.signUp('Ana');
    const bia = await api.signUp('Bia');
    const { id } = await api.createCampaign(ana);
    const code = await api.invite(ana, id);

    const preview = await api.call<InvitePreview>('GET', `/invites/${code}`);
    expect(preview.body).toEqual({
      campaignName: CAMPAIGN.name,
      gameMaster: 'Ana',
      system: 'dnd5e',
      coverBiome: CAMPAIGN.coverBiome,
      coverSeed: CAMPAIGN.coverSeed,
    });
    expect((await api.call('POST', `/invites/${code}/join`)).status).toBe(401);

    const joined = await api.call('POST', `/invites/${code}/join`, { cookie: bia.cookie });
    expect(joined).toMatchObject({ status: 200, body: { campaignId: id } });
    const seen = await api.call<CampaignDetail>('GET', `/campaigns/${id}`, { cookie: bia.cookie });
    expect(seen.body.role).toBe('player');
  });

  it('changes nothing for people already in the campaign', async () => {
    const ana = await api.signUp('Ana');
    const { id } = await api.createCampaign(ana);
    await api.join(ana, await api.invite(ana, id));
    const own = await api.call<CampaignDetail>('GET', `/campaigns/${id}`, { cookie: ana.cookie });
    expect(own.body).toMatchObject({ role: 'gm', memberCount: 1 });
  });

  it('stops working when replaced or switched off', async () => {
    const ana = await api.signUp('Ana');
    const { id } = await api.createCampaign(ana);
    const first = await api.invite(ana, id);
    const second = await api.invite(ana, id);
    const gone = { status: 404, body: { error: 'invite-not-found' } };
    expect(await api.call('GET', `/invites/${first}`)).toMatchObject(gone);
    expect((await api.call('GET', `/invites/${second}`)).status).toBe(200);

    const off = await api.call<CampaignDetail>('DELETE', `/campaigns/${id}/invite`, {
      cookie: ana.cookie,
    });
    expect(off.body.inviteCode).toBeNull();
    expect(await api.call('POST', `/invites/${second}/join`, { cookie: ana.cookie })).toMatchObject(
      gone,
    );
  });

  it('belongs to the game master: players neither see nor change it', async () => {
    const ana = await api.signUp('Ana');
    const bia = await api.signUp('Bia');
    const { id } = await api.createCampaign(ana);
    await api.join(bia, await api.invite(ana, id));
    const { cookie } = bia;
    const seen = await api.call<CampaignDetail>('GET', `/campaigns/${id}`, { cookie });
    expect(seen.body).not.toHaveProperty('inviteCode');
    expect((await api.call('POST', `/campaigns/${id}/invite`, { cookie })).status).toBe(403);
    expect((await api.call('DELETE', `/campaigns/${id}/invite`, { cookie })).status).toBe(403);
  });
});

describe('leaving a campaign', () => {
  it('makes no invite link when the game master removes someone without one active', async () => {
    const ana = await api.signUp('Ana');
    const bia = await api.signUp('Bia');
    const { id } = await api.createCampaign(ana);
    await api.join(bia, await api.invite(ana, id));
    await api.call('DELETE', `/campaigns/${id}/invite`, { cookie: ana.cookie });
    await api.call('DELETE', `/campaigns/${id}/members/${bia.id}`, { cookie: ana.cookie });
    const seen = await api.call<CampaignDetail>('GET', `/campaigns/${id}`, { cookie: ana.cookie });
    expect(seen.body).toMatchObject({ inviteCode: null, memberCount: 1 });
  });

  it('lets players leave and the game master remove them, and nobody else', async () => {
    const [ana, bia, caio] = [
      await api.signUp('Ana'),
      await api.signUp('Bia'),
      await api.signUp('Caio'),
    ];
    const { id } = await api.createCampaign(ana);
    const code = await api.invite(ana, id);
    await api.join(bia, code);
    await api.join(caio, code);
    const remove = (memberId: string, cookie: string | undefined) =>
      api.call('DELETE', `/campaigns/${id}/members/${memberId}`, { cookie });

    expect((await remove(caio.id, bia.cookie)).status).toBe(403);
    expect((await remove(ana.id, ana.cookie)).status).toBe(404);
    expect((await remove(bia.id, bia.cookie)).status).toBe(204);
    expect((await api.call('GET', `/invites/${code}`)).status).toBe(200);
    expect((await remove(caio.id, ana.cookie)).status).toBe(204);
    expect((await remove(caio.id, caio.cookie)).status).toBe(404);

    const left = await api.call<CampaignDetail>('GET', `/campaigns/${id}`, { cookie: ana.cookie });
    expect(left.body.members.map(({ displayName }) => displayName)).toEqual(['Ana']);

    // Someone the game master removed cannot come back by the link they had.
    const back = await api.call('POST', `/invites/${code}/join`, { cookie: caio.cookie });
    expect(back.status).toBe(404);
    expect((await api.call('GET', `/invites/${left.body.inviteCode}`)).status).toBe(200);
  });
});

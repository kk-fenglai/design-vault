/// <reference types="node" />
import assert from 'node:assert/strict';
import { afterEach, beforeEach, mock, test } from 'node:test';

import { fetchAccount, fetchItem, fetchItems, onSessionEnded, passwordLogin, sendCode, setApiToken, sitePage, unlockItem, verifyCode, type Result } from './api.ts';
import { createFeed } from './feed.ts';

const item = { id: 'a', title: 'A', scope: 'section', category: 'FAQ', createdAt: '2026-11-01T00:00:00.000Z' };
const UNREACHABLE = { ok: false, failure: { kind: 'unreachable' } };

const realFetch = globalThis.fetch;
let ended: string[];
let sent: Headers;

function answer(reply: (init: RequestInit) => Promise<Response>) {
  globalThis.fetch = (_url, init) => {
    sent = new Headers(init!.headers);
    return reply(init!);
  };
}
const json = (body: unknown, status = 200) => answer(async () => Response.json(body, { status }));

/** Headers arrive with this status, then part of the body, then the connection drops or stays silent until aborted. */
function halfBody(status: number, then: 'drop' | 'hang') {
  answer(async (init) => {
    const body = new ReadableStream({
      start(c) {
        c.enqueue(new TextEncoder().encode('[{"id":"a","ti'));
        if (then === 'drop') setImmediate(() => c.error(new TypeError('connection lost')));
        else init.signal!.addEventListener('abort', () => c.error(init.signal!.reason));
      },
    });
    return new Response(body, { status });
  });
}

beforeEach(() => {
  ended = [];
  onSessionEnded((token) => ended.push(token));
  setApiToken(null);
});
afterEach(() => {
  globalThis.fetch = realFetch;
  mock.timers.reset();
});

test('a complete answer is data', async () => {
  json([item]);
  assert.deepEqual(await fetchItems(), { ok: true, data: [item] });
});

test('a body that is cut off after a 200 is a failure, not an empty success', async () => {
  halfBody(200, 'drop');
  assert.deepEqual(await fetchItems(), UNREACHABLE);
});

test('a 200 that is not our data is a failure', async () => {
  answer(async () => new Response('<html>Wi-Fi login</html>'));
  assert.deepEqual(await fetchItem('a'), UNREACHABLE);
  assert.deepEqual(await unlockItem('a'), UNREACHABLE);
  json(null);
  assert.deepEqual(await fetchItems(), UNREACHABLE);
  assert.deepEqual(await fetchAccount(), UNREACHABLE);
  json([{ id: 'a' }]);
  assert.deepEqual(await fetchItems(), UNREACHABLE);
});

test('offline is a failure', async () => {
  answer(async () => {
    throw new TypeError('Network request failed');
  });
  assert.deepEqual(await fetchItems(), UNREACHABLE);
});

async function afterTimeout(request: Promise<Result<unknown>>) {
  await new Promise(setImmediate);
  mock.timers.tick(15_000);
  return request;
}

test('no answer within 15 seconds is a failure, whether the headers or the body are missing', async () => {
  mock.timers.enable({ apis: ['setTimeout'] });
  answer((init) => new Promise((_, reject) => init.signal!.addEventListener('abort', () => reject(init.signal!.reason))));
  assert.deepEqual(await afterTimeout(fetchItems()), UNREACHABLE);
  halfBody(200, 'hang');
  assert.deepEqual(await afterTimeout(fetchItems()), UNREACHABLE);
});

test('a refusal keeps the status and the server message', async () => {
  json({ error: 'Already used' }, 409);
  assert.deepEqual(await unlockItem('a'), { ok: false, failure: { kind: 'refused', status: 409, message: 'Already used', code: null } });
  answer(async () => new Response('<html>Bad gateway</html>', { status: 502 }));
  assert.deepEqual(await fetchItems(), { ok: false, failure: { kind: 'refused', status: 502, message: null, code: null } });
  halfBody(404, 'drop');
  assert.deepEqual(await fetchItem('a'), { ok: false, failure: { kind: 'refused', status: 404, message: null, code: null } });
});

test('a 401 on any request made with the login ends that login', async () => {
  setApiToken('t1');
  json({ error: 'Log in first' }, 401);
  assert.deepEqual(await unlockItem('a'), { ok: false, failure: { kind: 'signedOut' } });
  assert.deepEqual(await fetchAccount(), { ok: false, failure: { kind: 'signedOut' } });
  assert.deepEqual(ended, ['t1', 't1']);
});

test('a late 401 names the login it was sent with, not the current one', async () => {
  setApiToken('old');
  let reply!: (r: Response) => void;
  answer(() => new Promise((resolve) => (reply = resolve)));
  const pending = fetchAccount();
  setApiToken('new');
  reply(Response.json({}, { status: 401 }));
  await pending;
  assert.deepEqual(ended, ['old']);
});

test('a wrong password or code is a refusal and leaves the login alone', async () => {
  setApiToken('t1');
  json({ error: 'Wrong email or password' }, 401);
  const refused = { ok: false, failure: { kind: 'refused', status: 401, message: 'Wrong email or password', code: null } };
  assert.deepEqual(await passwordLogin('a@b.co', 'nope'), refused);
  assert.equal(sent.get('authorization'), null);
  assert.deepEqual(await verifyCode({ email: 'a@b.co', code: '000000' }), refused);
  assert.deepEqual(ended, []);
});

function memory(raw: string | null) {
  const cache = { raw, get: () => cache.raw, set: (next: string) => void (cache.raw = next) };
  return cache;
}

test('the list saved on the phone shows at once and is replaced by the server list', async () => {
  const cache = memory(JSON.stringify([item]));
  const fresh = [{ ...item, id: 'b' }, item];
  json(fresh);
  const feed = createFeed(fetchItems, cache);
  assert.deepEqual(feed.get(), { status: 'ready', items: [item], freshness: 'updating' });
  await feed.refresh();
  assert.deepEqual(feed.get(), { status: 'ready', items: fresh, freshness: 'fresh' });
  assert.deepEqual(JSON.parse(cache.raw!), fresh);
});

test('a failed update keeps the saved list and says it is offline', async () => {
  const saved = JSON.stringify([item]);
  const cache = memory(saved);
  halfBody(200, 'drop');
  const feed = createFeed(fetchItems, cache);
  await feed.refresh();
  assert.deepEqual(feed.get(), { status: 'ready', items: [item], freshness: 'offline' });
  assert.equal(cache.raw, saved);
});

test('a cache that an older build already broke counts as no cache', async () => {
  for (const raw of ['null', '{}', '[null]', '[{"id"', '']) {
    const feed = createFeed(fetchItems, memory(raw));
    assert.deepEqual(feed.get(), { status: 'loading' }, raw);
    halfBody(200, 'drop');
    await feed.refresh();
    assert.deepEqual(feed.get(), { status: 'error' }, raw);
  }
});

test('a pull to refresh during the first load joins it, and the next one asks again', async () => {
  let calls = 0;
  answer(async () => {
    calls++;
    return Response.json([item]);
  });
  const feed = createFeed(fetchItems, memory(null));
  await Promise.all([feed.refresh(), feed.refresh()]);
  assert.equal(calls, 1);
  await feed.refresh();
  assert.equal(calls, 2);
});

test('website pages open in the language of the app', () => {
  assert.equal(sitePage('/terms', 'zh'), 'https://design-vault-chi.vercel.app/terms?lang=zh');
  assert.equal(sitePage('/privacy', 'en'), 'https://design-vault-chi.vercel.app/privacy?lang=en');
  assert.equal(sitePage('/terms', 'zh', 'license-exceptions'), 'https://design-vault-chi.vercel.app/terms?lang=zh#license-exceptions');
});

test('a refusal carries the name of the error when the server sends one', async () => {
  json({ error: 'A code was just sent', code: 'codeCooldown' }, 429);
  assert.deepEqual(await sendCode('a@b.co'), { ok: false, failure: { kind: 'refused', status: 429, message: 'A code was just sent', code: 'codeCooldown' } });
});

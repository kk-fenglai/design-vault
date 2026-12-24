/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { AUTO_REFRESH_MS, createAuth } from './account-store.ts';
import type { Account, Result } from './api';

const session = { token: 't1', expiresAt: '2099-01-01T00:00:00.000Z' };
const account = (change: Partial<Account> = {}): Account => ({ email: 'a@b.co', inviteCode: 'ABCDEFGH', invited: 0, unlockedAll: false, freeItemId: null, marketing: false, hasPassword: true, isAdmin: false, createdAt: null, ...change });
const ok = (data: Account): Result<Account> => ({ ok: true, data });
const down: Result<Account> = { ok: false, failure: { kind: 'unreachable' } };

/** A server whose answers the test releases one by one. */
function setup(start: { session: typeof session | null; account: Account | null } = { session: null, account: null }) {
  const waiting: ((r: Result<Account>) => void)[] = [];
  let now = 1_000_000;
  let calls = 0;
  const auth = createAuth({
    initial: start.session ? { session: start.session, account: start.account } : { session: null, account: null },
    fetchAccount: () => {
      calls++;
      return new Promise((resolve) => waiting.push(resolve));
    },
    now: () => now,
    save: () => {},
  });
  const answer = async (r: Result<Account>) => {
    waiting.shift()!(r);
    await new Promise(setImmediate);
  };
  return { auth, answer, calls: () => calls, wait: (ms: number) => void (now += ms) };
}

test('a login whose account cannot be read says so, and a retry fixes it', async () => {
  const { auth, answer } = setup();
  auth.signIn(session);
  assert.deepEqual(auth.get(), { session, account: null, load: 'loading' });
  await answer(down);
  assert.deepEqual(auth.get(), { session, account: null, load: 'failed' });
  auth.refresh();
  assert.deepEqual(auth.get(), { session, account: null, load: 'loading' });
  await answer(ok(account()));
  assert.deepEqual(auth.get(), { session, account: account(), load: 'ready' });
});

test('a failed refresh keeps the account that is already on screen', async () => {
  const { auth, answer } = setup({ session, account: account() });
  auth.refresh();
  await answer(down);
  assert.deepEqual(auth.get().account, account());
});

test('automatic refreshes are spaced out, a pull always asks', async () => {
  const { auth, answer, calls, wait } = setup({ session, account: account() });
  auth.refreshIfStale();
  await answer(ok(account()));
  auth.refreshIfStale();
  wait(AUTO_REFRESH_MS - 1);
  auth.refreshIfStale();
  assert.equal(calls(), 1);
  auth.refresh();
  await answer(ok(account()));
  assert.equal(calls(), 2);
  wait(AUTO_REFRESH_MS);
  auth.refreshIfStale();
  assert.equal(calls(), 3);
  await answer(ok(account({ unlockedAll: true, invited: 1 })));
  assert.equal(auth.get().account?.unlockedAll, true);
});

test('refreshes that overlap share one request', async () => {
  const { auth, answer, calls } = setup({ session, account: null });
  const both = Promise.all([auth.refresh(), auth.refresh()]);
  assert.equal(calls(), 1);
  await answer(ok(account()));
  assert.deepEqual(await both, [ok(account()), ok(account())]);
});

test('an answer that belongs to an earlier login is dropped', async () => {
  const { auth, answer } = setup({ session, account: account() });
  auth.refresh();
  auth.signOut();
  const next = { ...session, token: 't2' };
  auth.signIn(next);
  await answer(ok(account({ email: 'old@b.co' })));
  assert.deepEqual(auth.get(), { session: next, account: null, load: 'loading' });
  await answer(ok(account({ email: 'new@b.co' })));
  assert.equal(auth.get().account?.email, 'new@b.co');
});

test('a change made while a refresh is running is not undone by its older answer', async () => {
  const { auth, answer } = setup({ session, account: account() });
  auth.refresh();
  auth.patch({ marketing: true });
  await answer(ok(account({ marketing: false })));
  assert.equal(auth.get().account?.marketing, true);
});

test('after an unlock the account is asked for again, even while an older request is running', async () => {
  const { auth, answer, calls } = setup({ session, account: account() });
  auth.refresh();
  auth.reload();
  assert.equal(calls(), 2);
  await answer(ok(account()));
  await answer(ok(account({ freeItemId: 'aaa' })));
  assert.equal(auth.get().account?.freeItemId, 'aaa');
});

/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import type { Account } from './api';
import { unlockOffer } from './unlock.ts';

const session = { token: 't', expiresAt: '2099-01-01T00:00:00.000Z' };
const account = (change: Partial<Account> = {}): Account => ({ email: 'a@b.co', inviteCode: 'ABCDEFGH', invited: 0, unlockedAll: false, freeItemId: null, marketing: false, hasPassword: true, isAdmin: false, createdAt: null, ...change });
const offer = (a: Account | null, load: 'loading' | 'ready' | 'failed' = 'ready') => unlockOffer({ session, account: a, load }, 'aaa');

test('what a locked page offers', () => {
  assert.deepEqual(unlockOffer({ session: null, account: null }, 'aaa'), { kind: 'guest' });
  assert.deepEqual(offer(account()), { kind: 'free' });
  assert.deepEqual(offer(account({ freeItemId: 'bbb' })), { kind: 'used', itemId: 'bbb' });
  assert.deepEqual(offer(account({ freeItemId: 'aaa' })), { kind: 'opening' });
  assert.deepEqual(offer(account({ freeItemId: 'bbb', unlockedAll: true })), { kind: 'opening' });
});

test('while the account is unknown the free unlock is not offered', () => {
  assert.deepEqual(offer(null, 'loading'), { kind: 'account', load: 'loading' });
  assert.deepEqual(offer(null, 'failed'), { kind: 'account', load: 'failed' });
});

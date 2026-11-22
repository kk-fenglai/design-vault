/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { parseSession, serializeSession } from './session.ts';

const now = Date.parse('2026-11-22T00:00:00.000Z');
const live = { token: 'u1.123.sig', expiresAt: '2026-12-22T00:00:00.000Z' };

test('a stored session round-trips while it is valid', () => {
  assert.deepEqual(parseSession(serializeSession(live), now), live);
});

test('a cleared or missing session is signed out', () => {
  assert.equal(parseSession(null, now), null);
  assert.equal(parseSession('', now), null);
});

test('an expired session counts as signed out', () => {
  assert.equal(parseSession(serializeSession({ ...live, expiresAt: '2026-11-21T23:59:59.000Z' }), now), null);
});

test('garbage in storage counts as signed out', () => {
  assert.equal(parseSession('{not json', now), null);
  assert.equal(parseSession(JSON.stringify({ token: '', expiresAt: live.expiresAt }), now), null);
  assert.equal(parseSession(JSON.stringify({ token: 'x', expiresAt: 'soon' }), now), null);
});

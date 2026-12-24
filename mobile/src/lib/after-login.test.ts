/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { afterLogin, itemParam } from './after-login.ts';

test('a login that started on a template goes back to it, also for someone who just signed up', () => {
  assert.equal(afterLogin('eb0afc7c2317', false), '/t/eb0afc7c2317');
  assert.equal(afterLogin('eb0afc7c2317', true), '/t/eb0afc7c2317');
});

test('a login from anywhere else goes Home, or to onboarding after a sign-up', () => {
  assert.equal(afterLogin(null, false), '/');
  assert.equal(afterLogin(null, true), '/onboarding');
});

test('nothing but a template id is accepted as the place to return to', () => {
  assert.equal(itemParam('eb0afc7c2317'), 'eb0afc7c2317');
  for (const bad of ['https://evil.example', '//evil.example', '/profile', '../login', 'a/b', 'a?x=1', 'a%2Fb', 'javascript:alert(1)', '', ' ', undefined, null, ['a', 'b'], 7]) {
    assert.equal(itemParam(bad), null, String(bad));
  }
});

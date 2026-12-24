/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import type { Failure, Result } from './api';
import { createCodeRequest, type SignupCheck } from './code-request.ts';

const refused = (code: string | null, status = 429): Failure => ({ kind: 'refused', status, message: 'Try again in a minute', code });
const cooldown = refused('codeCooldown');

function setup() {
  let answer: Result<object> = { ok: true, data: {} };
  let now = 1_000_000_000;
  const asked: { email: string; signup?: SignupCheck }[] = [];
  const codes = createCodeRequest(async (email, signup) => {
    asked.push(signup ? { email, signup } : { email });
    return answer;
  }, () => now);
  const fail = (failure: Failure) => void (answer = { ok: false, failure });
  const succeed = () => void (answer = { ok: true, data: {} });
  return { codes, asked, fail, succeed, wait: (s: number) => void (now += s * 1000) };
}

test('a sent code leads to the code page', async () => {
  const { codes, asked } = setup();
  assert.deepEqual(await codes.request('a@b.co'), { enterCode: true, failure: null, ready: { resendInS: 60, earlier: null } });
  assert.deepEqual(asked, [{ email: 'a@b.co' }]);
});

test('the cooldown means a code is already on its way, so it leads to the code page too', async () => {
  const { codes, fail } = setup();
  fail(cooldown);
  assert.deepEqual(await codes.request('a@b.co'), { enterCode: true, failure: cooldown, ready: { resendInS: 60, earlier: { usableForMs: 540_000 } } });
});

test('going back and on again with the same address uses the code that was sent, without asking for another', async () => {
  const { codes, asked, wait } = setup();
  await codes.request('a@b.co');
  wait(20);
  assert.deepEqual(await codes.request(' A@b.co'), { enterCode: true, failure: null, ready: { resendInS: 40, earlier: { usableForMs: 580_000 } } });
  assert.equal(asked.length, 1);
  await codes.request('other@b.co');
  assert.equal(asked.length, 2);
});

test('sign-up has the invite code checked first, and again without sending when it is corrected', async () => {
  const { codes, asked, fail, succeed } = setup();
  await codes.request('a@b.co', { signup: { invite: 'GOODCODE' } });
  const bad = refused('invalidInvite', 400);
  fail(bad);
  assert.deepEqual(await codes.request('a@b.co', { signup: { invite: 'BADCODE2' } }), { enterCode: false, failure: bad });
  succeed();
  assert.equal((await codes.request('a@b.co', { signup: { invite: 'GOODCODE' } })).enterCode, true);
  assert.deepEqual(asked.map((a) => a.signup), [{ invite: 'GOODCODE' }, { invite: 'BADCODE2', haveCode: true }, { invite: 'GOODCODE', haveCode: true }]);
});

test('a code that is old, used up, or replaced on request is not reused', async () => {
  const { codes, asked, wait } = setup();
  await codes.request('a@b.co');
  wait(9 * 60);
  await codes.request('a@b.co');
  assert.equal(asked.length, 2);
  codes.used();
  await codes.request('a@b.co');
  assert.equal(asked.length, 3);
  await codes.request('a@b.co', { fresh: true });
  assert.equal(asked.length, 4);
});

test('without code in the answer (a website older than the app) the message is shown as before', async () => {
  const { codes, fail } = setup();
  fail(refused(null));
  assert.deepEqual(await codes.request('a@b.co'), { enterCode: false, failure: refused(null) });
});

test('every other failure stays on the form', async () => {
  const { codes, fail } = setup();
  for (const failure of [refused('tooManyCodes'), refused('signupLimitEarly'), refused('invalidEmail', 400), { kind: 'unreachable' } as const]) {
    fail(failure);
    assert.deepEqual(await codes.request('a@b.co'), { enterCode: false, failure });
  }
});

test('during the cooldown an address whose code was reported dead stays on the form until a new code is sent', async () => {
  for (const dead of [refused('codeExpired', 400), refused('tooManyAttempts')]) {
    const { codes, fail, succeed } = setup();
    codes.answered('A@b.co ', dead);
    fail(cooldown);
    assert.equal((await codes.request('a@b.co')).enterCode, false);
    assert.equal((await codes.request('other@b.co')).enterCode, true);
    assert.equal((await codes.request('a@b.co')).enterCode, false);
    succeed();
    await codes.request('a@b.co');
    fail(cooldown);
    assert.equal((await codes.request('a@b.co', { fresh: true })).enterCode, true);
  }
});

test('a wrong code does not count as dead', async () => {
  const { codes, fail } = setup();
  assert.equal(codes.answered('a@b.co', refused('wrongCode', 400)), false);
  fail(cooldown);
  assert.equal((await codes.request('a@b.co')).enterCode, true);
});

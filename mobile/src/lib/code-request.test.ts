/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import type { Failure, Result } from './api';
import { createCodeRequest } from './code-request.ts';

const refused = (code: string | null, status = 429): Failure => ({ kind: 'refused', status, message: 'Try again in a minute', code });
const cooldown = refused('codeCooldown');

function setup() {
  let answer: Result<object> = { ok: true, data: {} };
  const asked: string[] = [];
  const codes = createCodeRequest(async (email) => {
    asked.push(email);
    return answer;
  });
  const fail = (failure: Failure) => void (answer = { ok: false, failure });
  const succeed = () => void (answer = { ok: true, data: {} });
  return { codes, asked, fail, succeed };
}

test('a sent code leads to the code page', async () => {
  const { codes, asked } = setup();
  assert.deepEqual(await codes.request('a@b.co'), { enterCode: true, failure: null });
  assert.deepEqual(asked, ['a@b.co']);
});

test('the cooldown means a code is already on its way, so it leads to the code page too', async () => {
  const { codes, fail } = setup();
  fail(cooldown);
  assert.deepEqual(await codes.request('a@b.co'), { enterCode: true, failure: cooldown });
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
    assert.equal((await codes.request('a@b.co')).enterCode, true);
  }
});

test('a wrong code does not count as dead', async () => {
  const { codes, fail } = setup();
  codes.answered('a@b.co', refused('wrongCode', 400));
  fail(cooldown);
  assert.equal((await codes.request('a@b.co')).enterCode, true);
});

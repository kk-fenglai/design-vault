/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { inviteFrom } from './forms.ts';

test('an invite code can be typed, or taken out of a pasted invite link', () => {
  for (const input of [
    'K7Q2M9XD',
    ' k7q2m9xd ',
    'https://design-vault-chi.vercel.app/?ref=K7Q2M9XD',
    'https://design-vault-chi.vercel.app/?ref=k7q2m9xd&lang=zh',
    'https://design-vault-chi.vercel.app/?lang=zh&ref=K7Q2M9XD#top',
    'HTTPS://DESIGN-VAULT-CHI.VERCEL.APP/?REF=K7Q2M9XD',
    'design-vault-chi.vercel.app/?ref=K7Q2M9XD',
    '来看看 https://design-vault-chi.vercel.app/?ref=K7Q2M9XD，注册就行',
  ]) {
    assert.equal(inviteFrom(input), 'K7Q2M9XD', input);
  }
});

test('anything else stays as typed, so the server can say it is wrong', () => {
  assert.equal(inviteFrom(''), '');
  assert.equal(inviteFrom('k7q'), 'K7Q');
  assert.equal(inviteFrom('https://example.com/?ref=toolongcode1'), 'HTTPS://EXAMPLE.COM/?REF=TOOLONGCODE1');
  assert.equal(inviteFrom('https://example.com/?href=K7Q2M9XD'), 'HTTPS://EXAMPLE.COM/?HREF=K7Q2M9XD');
});

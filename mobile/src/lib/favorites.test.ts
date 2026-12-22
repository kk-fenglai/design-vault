/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import type { ItemSummary } from '@site/types';

import { isSaved, parseSaved, parseStringList, savedItems, takenDownIds, toggleSaved } from './favorites.ts';
import { passwordStrength, validEmail, validPassword } from './forms.ts';

function item(id: string, views = 0): ItemSummary {
  return { id, title: id, description: '', scope: 'section', category: 'Hero 首屏', tags: [], kind: 'html', status: 'published', featured: false, views, createdAt: '2026-11-01T00:00:00.000Z', hasPrompt: true, hasSource: true };
}

test('saving adds newest first, saving again removes it', () => {
  let list = toggleSaved([], item('a'), '2026-11-22T00:00:00.000Z');
  list = toggleSaved(list, item('b'), '2026-11-22T00:01:00.000Z');
  assert.deepEqual(list.map((e) => e.item.id), ['b', 'a']);
  assert.ok(isSaved(list, 'a'));
  list = toggleSaved(list, item('a'), '2026-11-22T00:02:00.000Z');
  assert.deepEqual(list.map((e) => e.item.id), ['b']);
  assert.ok(!isSaved(list, 'a'));
});

test('stored list survives a round trip and drops duplicates and junk', () => {
  const a = { item: item('a'), savedAt: 'x' };
  assert.deepEqual(parseSaved(JSON.stringify([a, a, { nope: 1 }, null])), [a]);
  assert.deepEqual(parseSaved('{oops'), []);
  assert.deepEqual(parseSaved(null), []);
});

test('saved cards prefer fresh data and fall back to the saved copy offline', () => {
  const list = [{ item: item('a', 1), savedAt: 'x' }, { item: item('gone', 2), savedAt: 'y' }];
  assert.deepEqual(savedItems(list, [item('a', 99)]).map((i) => [i.id, i.views]), [['a', 99], ['gone', 2]]);
});

test('a saved template is marked as taken down only when a fresh server list lacks it', () => {
  const list = [{ item: item('a'), savedAt: 'x' }, { item: item('gone'), savedAt: 'y' }];
  assert.deepEqual([...takenDownIds(list, [item('a')])], ['gone']);
  assert.deepEqual([...takenDownIds(list, null)], []);
  assert.deepEqual([...takenDownIds(list, [item('a'), item('gone')])], []);
});

test('interest list keeps unique strings only', () => {
  assert.deepEqual(parseStringList(JSON.stringify(['AI', 'AI', 3, '电商'])), ['AI', '电商']);
  assert.deepEqual(parseStringList('nope'), []);
});

test('sign-up form rules: email shape, 8 to 128 characters, four-step meter', () => {
  assert.ok(validEmail(' me@studio.com '));
  assert.ok(!validEmail('me@studio'));
  assert.ok(!validPassword('1234567'));
  assert.ok(validPassword('12345678'));
  assert.ok(!validPassword('x'.repeat(129)));
  assert.deepEqual(['', 'abc', 'abcdefgh', 'abcdefghij', 'abcdefghijklmn', 'abcdefghijklm1'].map(passwordStrength), [0, 1, 1, 2, 3, 4]);
});

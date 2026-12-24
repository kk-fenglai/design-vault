/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import type { ItemForViewer } from '@site/item-access';

import type { Result } from './api.ts';
import { detailLoad, readyDetail } from './detail.ts';

const listed = { id: 'a', title: 'A' } as ItemForViewer;
const locked = { ...listed, locked: true } as ItemForViewer;
const open = { ...listed, locked: false, prompt: 'P' } as ItemForViewer;
const failed: Result<ItemForViewer> = { ok: false, failure: { kind: 'unreachable' } };

function access(load: ReturnType<typeof detailLoad>) {
  assert.equal(load.status, 'ready');
  return load.status === 'ready' ? load.access : null;
}

test('a listed template stays on screen, and a failed check is told apart from one still running', () => {
  assert.deepEqual(access(detailLoad(null, null, listed)), { status: 'loading' });
  assert.deepEqual(access(detailLoad(failed, null, listed)), { status: 'failed', failure: { kind: 'unreachable' } });
});

test('with nothing to show (opened from a notification) loading and failed are different screens', () => {
  assert.deepEqual(detailLoad(null, null, undefined), { status: 'loading' });
  assert.deepEqual(detailLoad(failed, null, undefined), { status: 'error' });
});

test('only a 404 means the template is gone', () => {
  assert.deepEqual(detailLoad({ ok: false, failure: { kind: 'refused', status: 404, message: null, code: null } }, null, listed), { status: 'missing' });
  assert.equal(access(detailLoad({ ok: false, failure: { kind: 'refused', status: 503, message: null, code: null } }, null, listed))?.status, 'failed');
});

test('a refetch keeps an open template readable, but never offers the old Unlock, while it runs or after it failed', () => {
  assert.equal(access(detailLoad(null, readyDetail(open), listed))?.status, 'open');
  const last = readyDetail(locked);
  assert.deepEqual(access(detailLoad(null, last, listed)), { status: 'loading' });
  assert.equal(access(detailLoad(failed, last, listed))?.status, 'failed');
});

test('an answer decides what the viewer may take', () => {
  assert.deepEqual(access(detailLoad({ ok: true, data: locked }, null, listed)), { status: 'locked' });
  assert.deepEqual(access(detailLoad({ ok: true, data: open }, readyDetail(locked), listed)), { status: 'open', prompt: 'P', source: undefined });
});

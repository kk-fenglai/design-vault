import type { ItemForViewer } from '@site/item-access';
import type { VaultItem } from '@site/types';

import type { Failure, Result } from './api';

export type Shown = Omit<VaultItem, 'prompt' | 'source'>;

/** What this viewer may take from the template; only the detail endpoint knows. */
export type Access =
  | { status: 'loading' }
  | { status: 'failed'; failure: Failure }
  | { status: 'locked' }
  | { status: 'open'; prompt?: string; source?: VaultItem['source'] };

export type DetailLoad =
  | { status: 'loading' }
  | { status: 'ready'; item: Shown; access: Access }
  | { status: 'missing' }
  | { status: 'error' };

export type ReadyDetail = { item: Shown; access: Access };

export function readyDetail(item: ItemForViewer): ReadyDetail {
  if (item.locked) return { item, access: { status: 'locked' } };
  const { prompt, source, ...shown } = item;
  return { item: shown, access: { status: 'open', prompt, source } };
}

/**
 * What the screen shows. result is the answer to the current request (null while it runs), last is what this screen
 * showed before it, listed is the copy from the template list.
 */
export function detailLoad(result: Result<ItemForViewer> | null, last: ReadyDetail | null, listed: Shown | undefined): DetailLoad {
  if (result?.ok) return { status: 'ready', ...readyDetail(result.data) };
  if (result?.failure.kind === 'refused' && result.failure.status === 404) return { status: 'missing' };
  const item = last?.item ?? listed;
  if (!item) return { status: result ? 'error' : 'loading' };
  // The request reruns after an unlock or a login change, so once it fails the earlier access may be wrong: say so instead of offering Unlock again.
  if (result) return { status: 'ready', item, access: { status: 'failed', failure: result.failure } };
  // Asked again because of an unlock or a login change: what was open stays readable, but "locked" may no longer be true.
  return { status: 'ready', item, access: last?.access.status === 'open' ? last.access : { status: 'loading' } };
}

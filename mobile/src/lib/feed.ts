import type { ItemSummary } from '@site/types';

import type { Result } from './api';
import { parseItemList } from './items-data.ts';

export type Feed =
  | { status: 'loading' }
  /** updating: the list from the last visit while the first request runs. offline: the last request failed, so the list may be old. */
  | { status: 'ready'; items: ItemSummary[]; freshness: 'updating' | 'fresh' | 'offline' }
  | { status: 'error' };

type Cache = { get: () => string | null; set: (raw: string) => void };

/** The template list: starts from the copy on the phone, and only a complete answer from the server replaces it. */
export function createFeed(fetchItems: () => Promise<Result<ItemSummary[]>>, cache: Cache) {
  const cached = parseItemList(cache.get());
  let feed: Feed = cached ? { status: 'ready', items: cached, freshness: 'updating' } : { status: 'loading' };
  let running: Promise<void> | null = null;
  const listeners = new Set<() => void>();

  const load = async () => {
    const result = await fetchItems();
    if (result.ok) {
      cache.set(JSON.stringify(result.data));
      feed = { status: 'ready', items: result.data, freshness: 'fresh' };
    } else {
      feed = feed.status === 'ready' ? { ...feed, freshness: 'offline' } : { status: 'error' };
    }
    running = null;
    listeners.forEach((l) => l());
  };

  return {
    get: () => feed,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    /** A pull to refresh during the first load joins it, so a slow failure cannot land on top of a newer list. */
    refresh: () => (running ??= load()),
  };
}

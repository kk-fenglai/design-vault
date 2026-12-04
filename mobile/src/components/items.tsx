import type { ItemSummary } from '@site/types';
import { createContext, use, useCallback, useEffect, useState, type ReactNode } from 'react';

import { fetchItems } from '@/lib/api';
import { KEYS, storage } from '@/lib/storage';

export type Feed =
  | { status: 'loading' }
  | { status: 'ready'; items: ItemSummary[]; offline: boolean }
  | { status: 'error' };

type FeedValue = {
  feed: Feed;
  refreshing: boolean;
  refresh: () => Promise<void>;
  /** createdAt of the newest template the user has seen on the New tab; drives the tab badge. */
  lastSeen: string | null;
  markSeen: (createdAt: string) => void;
};

const ItemsContext = createContext<FeedValue | null>(null);

function cachedItems(): ItemSummary[] | null {
  try {
    const raw = storage.get(KEYS.itemsCache);
    return raw ? (JSON.parse(raw) as ItemSummary[]) : null;
  } catch {
    return null;
  }
}

/** GET /api/items, falling back to the last good list when the network fails. */
async function loadFeed(): Promise<Feed> {
  try {
    const items = await fetchItems();
    storage.set(KEYS.itemsCache, JSON.stringify(items));
    return { status: 'ready', items, offline: false };
  } catch {
    const cached = cachedItems();
    return cached ? { status: 'ready', items: cached, offline: true } : { status: 'error' };
  }
}

export function ItemsProvider({ children }: { children: ReactNode }) {
  const [feed, setFeed] = useState<Feed>({ status: 'loading' });
  const [refreshing, setRefreshing] = useState(false);
  const [lastSeen, setLastSeen] = useState(() => storage.get(KEYS.lastSeen));

  useEffect(() => {
    let live = true;
    loadFeed().then((f) => live && setFeed(f));
    return () => {
      live = false;
    };
  }, []);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    setFeed(await loadFeed());
    setRefreshing(false);
  }, []);

  const markSeen = useCallback((createdAt: string) => {
    storage.set(KEYS.lastSeen, createdAt);
    setLastSeen(createdAt);
  }, []);

  return <ItemsContext value={{ feed, refreshing, refresh, lastSeen, markSeen }}>{children}</ItemsContext>;
}

export function useItems(): FeedValue {
  const value = use(ItemsContext);
  if (!value) throw new Error('useItems outside ItemsProvider');
  return value;
}

export function useReadyItems(): ItemSummary[] {
  const { feed } = useItems();
  return feed.status === 'ready' ? feed.items : [];
}

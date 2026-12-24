import type { ItemSummary } from '@site/types';
import { createContext, use, useCallback, useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';

import { fetchItems } from '@/lib/api';
import { createFeed, type Feed } from '@/lib/feed';
import { KEYS, storage } from '@/lib/storage';

type FeedValue = {
  feed: Feed;
  refreshing: boolean;
  refresh: () => Promise<void>;
  /** createdAt of the newest template the user has seen on the New tab; drives the tab badge. */
  lastSeen: string | null;
  markSeen: (createdAt: string) => void;
};

const ItemsContext = createContext<FeedValue | null>(null);

export function ItemsProvider({ children }: { children: ReactNode }) {
  const [store] = useState(() => createFeed(fetchItems, { get: () => storage.get(KEYS.itemsCache), set: (raw) => storage.set(KEYS.itemsCache, raw) }));
  const feed = useSyncExternalStore(store.subscribe, store.get, store.get);
  const [refreshing, setRefreshing] = useState(false);
  const [lastSeen, setLastSeen] = useState(() => storage.get(KEYS.lastSeen));

  useEffect(() => {
    store.refresh();
  }, [store]);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    await store.refresh();
    setRefreshing(false);
  }, [store]);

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

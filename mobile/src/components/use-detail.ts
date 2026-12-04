import type { ItemForViewer } from '@site/item-access';
import type { VaultItem } from '@site/types';
import { useCallback, useEffect, useState } from 'react';

import { useAuth } from '@/components/auth';
import { useReadyItems } from '@/components/items';
import { ApiError, fetchItem } from '@/lib/api';

export type Shown = Omit<VaultItem, 'prompt' | 'source'>;

/** What this viewer may take from the template; unknown until the detail endpoint answers. */
export type Access = { locked: true } | { locked: false; prompt?: string; source?: VaultItem['source'] };

export type DetailLoad =
  | { status: 'loading' }
  | { status: 'ready'; item: Shown; access: Access | null }
  | { status: 'missing' }
  | { status: 'error' };

function split(item: ItemForViewer): { item: Shown; access: Access } {
  if (item.locked) return { item, access: { locked: true } };
  const { prompt, source, ...shown } = item;
  return { item: shown, access: { locked: false, prompt, source } };
}

/**
 * The list already holds everything the header shows; the detail endpoint adds prompt and source for this viewer.
 * It refetches when the signed-in token changes and when reload() is called (after an unlock).
 */
export function useDetail(id: string): DetailLoad & { reload: () => void } {
  const cached = useReadyItems().find((i) => i.id === id);
  const token = useAuth().session?.token ?? null;
  const [nonce, setNonce] = useState(0);
  const key = `${id}|${token}|${nonce}`;
  const [fetched, setFetched] = useState<{ key: string; load: DetailLoad } | null>(null);
  const [lastReady, setLastReady] = useState<{ id: string; load: DetailLoad } | null>(null);

  useEffect(() => {
    let live = true;
    fetchItem(id)
      .then((item): DetailLoad => ({ status: 'ready', ...split(item) }))
      .catch((e): DetailLoad => (e instanceof ApiError && e.status === 404 ? { status: 'missing' } : { status: 'error' }))
      .then((load) => {
        if (!live) return;
        setFetched({ key, load });
        if (load.status === 'ready') setLastReady({ id, load });
      });
    return () => {
      live = false;
    };
  }, [id, key]);

  const reload = useCallback(() => setNonce((n) => n + 1), []);
  const load: DetailLoad = fetched?.key === key ? fetched.load : { status: 'loading' };
  if (load.status === 'ready' || load.status === 'missing') return { ...load, reload };
  // While a refetch runs (sign-in, unlock), keep showing what this screen already had.
  if (lastReady?.id === id) return { ...lastReady.load, reload };
  return cached ? { status: 'ready', item: cached, access: null, reload } : { ...load, reload };
}

import type { VaultItem } from '@site/types';
import { useEffect, useState } from 'react';

import { useReadyItems } from '@/components/items';
import { ApiError, fetchItem } from '@/lib/api';

export type Shown = Omit<VaultItem, 'prompt' | 'source'>;
export type DetailLoad = { status: 'loading' } | { status: 'ready'; item: Shown } | { status: 'missing' } | { status: 'error' };

/** The list already holds everything this screen shows; the detail endpoint covers deep links and stale lists. */
export function useDetail(id: string): DetailLoad {
  const cached = useReadyItems().find((i) => i.id === id);
  const [fetched, setFetched] = useState<{ id: string; load: DetailLoad } | null>(null);
  useEffect(() => {
    let live = true;
    fetchItem(id)
      .then((item): DetailLoad => ({ status: 'ready', item }))
      .catch((e): DetailLoad => (e instanceof ApiError && e.status === 404 ? { status: 'missing' } : { status: 'error' }))
      .then((load) => live && setFetched({ id, load }));
    return () => {
      live = false;
    };
  }, [id]);
  const load: DetailLoad = fetched?.id === id ? fetched.load : { status: 'loading' };
  if (load.status === 'ready' || load.status === 'missing') return load;
  return cached ? { status: 'ready', item: cached } : load;
}

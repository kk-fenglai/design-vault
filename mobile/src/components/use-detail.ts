import { canAccess, type ItemForViewer } from '@site/item-access';
import { useCallback, useEffect, useState } from 'react';

import { useAuth } from '@/components/auth';
import { useReadyItems } from '@/components/items';
import { fetchItem, type Result } from '@/lib/api';
import { detailLoad, readyDetail, type DetailLoad, type ReadyDetail } from '@/lib/detail';

/**
 * The list already holds everything the header shows; the detail endpoint adds prompt and source for this viewer.
 * It refetches when the signed-in token or what the account opens changes, and when reload() is called (after an unlock, or to retry).
 */
export function useDetail(id: string): DetailLoad & { reload: () => void } {
  const listed = useReadyItems().find((i) => i.id === id);
  const { session, account } = useAuth();
  const token = session?.token ?? null;
  // Turns true when a friend signs up or the free unlock lands here, which changes the answer.
  const mine = canAccess(account, id);
  const [nonce, setNonce] = useState(0);
  const key = `${id}|${token}|${mine}|${nonce}`;
  const [fetched, setFetched] = useState<{ key: string; result: Result<ItemForViewer> } | null>(null);
  const [last, setLast] = useState<({ id: string } & ReadyDetail) | null>(null);

  useEffect(() => {
    let live = true;
    fetchItem(id).then((result) => {
      if (!live) return;
      setFetched({ key, result });
      if (result.ok) setLast({ id, ...readyDetail(result.data) });
      else setLast((l) => l && { ...l, access: { status: 'loading' } });
    });
    return () => {
      live = false;
    };
  }, [id, key]);

  const reload = useCallback(() => setNonce((n) => n + 1), []);
  return { ...detailLoad(fetched?.key === key ? fetched.result : null, last?.id === id ? last : null, listed), reload };
}

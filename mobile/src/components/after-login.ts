import { router, useLocalSearchParams } from 'expo-router';

import { afterLogin, itemParam } from '@/lib/after-login';

/** The template this login started from; welcome, login, sign-up and the code page hand it on to each other. */
export function useLoginItem(): string | null {
  return itemParam(useLocalSearchParams<{ item?: string }>().item);
}

export function loginHref(pathname: '/welcome' | '/signup' | '/login' | '/verify', item: string | null) {
  return { pathname, params: item ? { item } : {} };
}

export function leaveLogin(item: string | null, signedUp = false) {
  const to = afterLogin(item, signedUp);
  // The template page is still open underneath, scrolled where it was; without it (a reload on the web) this opens it.
  if (item) return router.dismissTo(to);
  if (router.canDismiss()) router.dismissAll();
  router.replace(to);
}

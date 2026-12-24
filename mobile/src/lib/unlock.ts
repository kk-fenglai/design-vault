// With the extension (not @site/) so node --test can load it too.
import { canAccess } from '../../../src/lib/item-access.ts';

import type { Auth } from './account-store';

/** What a locked template page offers. The free unlock is only offered when the account is known to still have it. */
export type Offer =
  | { kind: 'guest' }
  | { kind: 'account'; load: 'loading' | 'failed' }
  /** The account already opens this template; the page is asking the server again. */
  | { kind: 'opening' }
  | { kind: 'free' }
  | { kind: 'used'; itemId: string };

export function unlockOffer(auth: Auth, itemId: string): Offer {
  if (!auth.session) return { kind: 'guest' };
  if (!auth.account) return { kind: 'account', load: auth.load === 'failed' ? 'failed' : 'loading' };
  if (canAccess(auth.account, itemId)) return { kind: 'opening' };
  return auth.account.freeItemId ? { kind: 'used', itemId: auth.account.freeItemId } : { kind: 'free' };
}

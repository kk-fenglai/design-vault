import { useSyncExternalStore } from 'react';

import { currentMessage } from '@/components/locale';
import { toast } from '@/components/toast';
import { fetchAccount, isAccount, onSessionEnded, setApiToken, type Account } from '@/lib/api';
import { parseSession, serializeSession, type Session } from '@/lib/session';
import { KEYS, storage } from '@/lib/storage';
import { stored } from '@/lib/stored';
import { tokenStore } from '@/lib/token-store';

/** Signed out, or signed in with the last account data seen (null until the first GET /api/account answers). */
export type Auth = { session: null; account: null } | { session: Session; account: Account | null };

function cachedAccount(): Account | null {
  try {
    const raw = storage.get(KEYS.account);
    const account: unknown = raw ? JSON.parse(raw) : null;
    return isAccount(account) ? account : null;
  } catch {
    return null;
  }
}

function initial(): Auth {
  const session = parseSession(tokenStore.get(), Date.now());
  return session ? { session, account: cachedAccount() } : { session: null, account: null };
}

let auth = initial();
setApiToken(auth.session?.token ?? null);
const listeners = new Set<() => void>();

function publish(next: Auth) {
  auth = next;
  setApiToken(next.session?.token ?? null);
  storage.set(KEYS.account, next.account ? JSON.stringify(next.account) : '');
  listeners.forEach((l) => l());
}

export function useAuth(): Auth {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => auth,
    () => auth,
  );
}

/** Once the welcome screen has been passed (browse first or signed in) the app opens on Home. */
export const welcomed = stored(KEYS.welcomed, (raw) => raw === 'true');

export async function signIn(session: Session) {
  tokenStore.set(serializeSession(session));
  welcomed.set(true);
  publish({ session, account: null });
  await refreshAccount();
}

export function signOut() {
  tokenStore.clear();
  publish({ session: null, account: null });
}

/** The token stopped working (expired, or the account was deleted elsewhere). Every request reports it here, so no screen keeps showing a login that is gone. */
onSessionEnded((token) => {
  if (auth.session?.token !== token) return;
  signOut();
  toast(currentMessage('sessionEnded'));
});

/** Offline keeps the cached account. */
export async function refreshAccount() {
  const session = auth.session;
  if (!session) return;
  const account = await fetchAccount();
  if (account.ok && auth.session === session) publish({ session, account: account.data });
}

export function patchAccount(change: Partial<Account>) {
  if (auth.session && auth.account) publish({ session: auth.session, account: { ...auth.account, ...change } });
}

/** Sign-up fields carried from the form to the code screen; kept in memory only, never stored. */
export type SignupDraft = { email: string; password?: string; invite?: string; marketing?: boolean };
let draft: SignupDraft | null = null;
export const signupDraft = {
  get: () => draft,
  set: (next: SignupDraft | null) => {
    draft = next;
  },
};

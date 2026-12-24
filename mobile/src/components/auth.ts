import { useSyncExternalStore } from 'react';

import { currentMessage } from '@/components/locale';
import { toast } from '@/components/toast';
import { fetchAccount, isAccount, onSessionEnded, sendCode, setApiToken, type Account } from '@/lib/api';
import { createAuth, type Auth } from '@/lib/account-store';
import { createCodeRequest, type CodeReady } from '@/lib/code-request';
import { parseSession, serializeSession, type Session } from '@/lib/session';
import { KEYS, storage } from '@/lib/storage';
import { stored } from '@/lib/stored';
import { tokenStore } from '@/lib/token-store';

function cachedAccount(): Account | null {
  try {
    const raw = storage.get(KEYS.account);
    const account: unknown = raw ? JSON.parse(raw) : null;
    return isAccount(account) ? account : null;
  } catch {
    return null;
  }
}

const session = parseSession(tokenStore.get(), Date.now());
setApiToken(session?.token ?? null);
const auth = createAuth({
  initial: { session, account: session && cachedAccount() },
  fetchAccount,
  now: Date.now,
  save: (next) => {
    setApiToken(next.session?.token ?? null);
    storage.set(KEYS.account, next.account ? JSON.stringify(next.account) : '');
  },
});

export function useAuth(): Auth {
  return useSyncExternalStore(auth.subscribe, auth.get, auth.get);
}

/** Once the welcome screen has been passed (browse first or signed in) the app opens on Home. */
export const welcomed = stored(KEYS.welcomed, (raw) => raw === 'true');

/** Returns at once, so the caller can leave the login screen; the account loads in the background. */
export function signIn(session: Session) {
  tokenStore.set(serializeSession(session));
  welcomed.set(true);
  auth.signIn(session);
}

export function signOut() {
  tokenStore.clear();
  auth.signOut();
}

/** The token stopped working (expired, or the account was deleted elsewhere). Every request reports it here, so no screen keeps showing a login that is gone. */
onSessionEnded((token) => {
  if (auth.get().session?.token !== token) return;
  signOut();
  toast(currentMessage('sessionEnded'));
});

export const refreshAccount = auth.refresh;
export const reloadAccount = auth.reload;
export const refreshAccountIfStale = auth.refreshIfStale;
export const patchAccount = auth.patch;

export const emailCode = createCodeRequest(sendCode);

/** Sign-up fields carried from the form to the code screen; kept in memory only, never stored. */
export type SignupDraft = { email: string; ready: CodeReady; password?: string; invite?: string; marketing?: boolean };
let draft: SignupDraft | null = null;
export const signupDraft = {
  get: () => draft,
  set: (next: SignupDraft | null) => {
    draft = next;
  },
};

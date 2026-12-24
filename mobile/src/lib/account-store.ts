import type { Account, Result } from './api';
import type { Session } from './session';

/** load says how the last GET /api/account went; account is the last answer seen and survives a failed one. */
export type Auth = { session: null; account: null } | { session: Session; account: Account | null; load: 'loading' | 'ready' | 'failed' };

/** Returning to the app or to Profile asks again at most this often. */
export const AUTO_REFRESH_MS = 30_000;

type Deps = {
  initial: { session: Session | null; account: Account | null };
  fetchAccount: () => Promise<Result<Account>>;
  now: () => number;
  /** Runs before listeners hear about the change, so requests they start already carry the new login. */
  save: (auth: Auth) => void;
};

export function createAuth({ initial, fetchAccount, now, save }: Deps) {
  let auth: Auth = initial.session ? { session: initial.session, account: initial.account, load: 'loading' } : { session: null, account: null };
  let running: Promise<Result<Account> | null> | null = null;
  let askedAt = -Infinity;
  let version = 0;
  const listeners = new Set<() => void>();

  const publish = (next: Auth) => {
    auth = next;
    save(next);
    listeners.forEach((l) => l());
  };

  /** The login or the account changed: the answer to a request sent before that is out of date. */
  const dropRunning = () => {
    version++;
    running = null;
  };

  const load = async (session: Session) => {
    const asked = version;
    const result = await fetchAccount();
    if (version !== asked) return null;
    running = null;
    publish(result.ok ? { session, account: result.data, load: 'ready' } : { session, account: auth.account, load: 'failed' });
    return result;
  };

  /** Resolves to null when signed out, or when the answer was out of date by the time it came. */
  const refresh = (): Promise<Result<Account> | null> => {
    if (!auth.session) return Promise.resolve(null);
    if (running) return running;
    askedAt = now();
    if (!auth.account) publish({ ...auth, load: 'loading' });
    return (running = load(auth.session));
  };

  return {
    get: () => auth,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    /** Does not wait for the account: a login has succeeded even when reading the account right after it fails. */
    signIn(session: Session) {
      dropRunning();
      publish({ session, account: null, load: 'loading' });
      void refresh();
    },
    signOut() {
      dropRunning();
      publish({ session: null, account: null });
    },
    refresh,
    /** For after a change on the server, which a request already running may not have seen. */
    reload() {
      dropRunning();
      void refresh();
    },
    refreshIfStale() {
      if (now() - askedAt >= AUTO_REFRESH_MS) void refresh();
    },
    patch(change: Partial<Account>) {
      if (!auth.session || !auth.account) return;
      dropRunning();
      publish({ session: auth.session, account: { ...auth.account, ...change }, load: 'ready' });
    },
  };
}

// Synchronous reads let the first render already know the language and last-seen date.
import './install-local-storage';

export const storage = {
  get(key: string): string | null {
    try {
      return globalThis.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string) {
    try {
      globalThis.localStorage.setItem(key, value);
    } catch {}
  },
};

export const KEYS = {
  lang: 'dv.lang',
  lastSeen: 'dv.newLastSeen',
  itemsCache: 'dv.itemsCache',
  account: 'dv.account',
  saved: 'dv.saved',
  interests: 'dv.interests',
  welcomed: 'dv.welcomed',
  push: 'dv.push',
  pushToken: 'dv.pushToken',
} as const;

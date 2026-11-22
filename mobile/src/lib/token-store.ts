// The web build has no Keychain; it is only used for automated checks, so localStorage stands in.
const KEY = 'dv.session';

export const tokenStore = {
  get(): string | null {
    try {
      return globalThis.localStorage.getItem(KEY);
    } catch {
      return null;
    }
  },
  set(value: string) {
    try {
      globalThis.localStorage.setItem(KEY, value);
    } catch {}
  },
  clear() {
    try {
      globalThis.localStorage.removeItem(KEY);
    } catch {}
  },
};

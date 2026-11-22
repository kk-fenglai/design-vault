import * as SecureStore from 'expo-secure-store';

// The iPhone Keychain. Synchronous reads let the first render already know whether the user is signed in.
const KEY = 'dv.session';

export const tokenStore = {
  get(): string | null {
    try {
      return SecureStore.getItem(KEY);
    } catch {
      return null;
    }
  },
  set(value: string) {
    SecureStore.setItem(KEY, value);
  },
  clear() {
    SecureStore.deleteItemAsync(KEY).catch(() => {});
  },
};

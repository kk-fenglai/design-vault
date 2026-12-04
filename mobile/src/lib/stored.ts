import { useSyncExternalStore } from 'react';

import { storage } from './storage';

/**
 * A value kept in local storage that screens subscribe to, so a change on one screen shows everywhere at once.
 * Read it in components through useValue(): the React Compiler only treats calls named use<Something> as hooks,
 * and a plain .use() let it reuse stale output after the value changed.
 */
export function stored<T>(key: string, parse: (raw: string | null) => T) {
  let value = parse(storage.get(key));
  const listeners = new Set<() => void>();
  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };
  const get = () => value;
  return {
    get,
    set(next: T) {
      value = next;
      storage.set(key, JSON.stringify(next));
      listeners.forEach((l) => l());
    },
    useValue: () => useSyncExternalStore(subscribe, get, get),
  };
}

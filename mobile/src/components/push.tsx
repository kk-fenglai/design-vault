import { router } from 'expo-router';
import { useEffect } from 'react';

import { useAuth } from '@/components/auth';
import { useT } from '@/components/locale';
import { askPermission, devicePushToken, pushSupported, useNotificationTaps } from '@/components/push-device';
import { registerPush, unregisterPush } from '@/lib/api';
import type { Locale, MessageKey } from '@/lib/i18n';
import { KEYS, storage } from '@/lib/storage';
import { stored } from '@/lib/stored';

export { pushSupported };

/** null until the user answers the New tab card or flips the Profile switch. */
export type PushPref = 'on' | 'off' | null;

export const pushPref = stored<PushPref>(KEYS.push, (raw) => (raw === '"on"' ? 'on' : raw === '"off"' ? 'off' : null));

/**
 * Brings the server in line with the preference: "on" registers this phone with its current language and account,
 * "off" removes the last registered token. Runs one at a time so the last language or account change wins.
 */
let queue = Promise.resolve();
function syncPush(pref: PushPref, locale: Locale) {
  queue = queue.then(async () => {
    if (pref === 'on') {
      const token = await devicePushToken();
      if (!token) return;
      if ((await registerPush(token, locale)).ok) storage.set(KEYS.pushToken, token);
    } else if (pref === 'off') {
      const token = storage.get(KEYS.pushToken);
      if (!token) return;
      if ((await unregisterPush(token)).ok) storage.set(KEYS.pushToken, '');
    }
  }).catch(() => {});
}

/** Asks for permission and returns the toast to show. Registering follows from the preference change. */
export async function turnOnPush(): Promise<MessageKey> {
  if (!pushSupported) return 'pushUnavailable';
  try {
    const ok = await askPermission();
    pushPref.set(ok ? 'on' : 'off');
    return ok ? 'pushOn' : 'pushDenied';
  } catch {
    return 'pushFailed';
  }
}

export function turnOffPush() {
  pushPref.set('off');
}

const openTemplate = (id: string) => router.push(`/t/${id}`);

/** Mounted once in the root layout: re-registers on launch, language change, sign-in and sign-out, and routes notification taps. */
export function PushBridge() {
  const { locale } = useT();
  const { session } = useAuth();
  const pref = pushPref.useValue();
  const token = session?.token ?? null;
  useEffect(() => {
    if (pushSupported) syncPush(pref, locale);
  }, [pref, locale, token]);
  useNotificationTaps(openTemplate);
  return null;
}

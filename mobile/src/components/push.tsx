import { router } from 'expo-router';
import { useEffect, useSyncExternalStore } from 'react';
import { Alert, AppState, Linking } from 'react-native';

import { useAuth } from '@/components/auth';
import { useT } from '@/components/locale';
import { devicePushToken, pushSupported, readPermission, requestPermission, useNotificationTaps } from '@/components/push-device';
import { registerPush, unregisterPush } from '@/lib/api';
import type { Locale, MessageKey } from '@/lib/i18n';
import { alertsOn, type Permission, type PushPref } from '@/lib/push-state';
import { KEYS, storage } from '@/lib/storage';
import { stored } from '@/lib/stored';

export { pushSupported };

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

/** Never stored: it can change in the phone's settings while the app is away. */
let permission: Permission | null = null;
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const getPermission = () => permission;

/** The user went to the phone's settings to turn alerts on. The preference follows once the phone allows them, because that change is what registers this phone. */
let wanted = false;

function setPermission(next: Permission) {
  permission = next;
  if (wanted && next === 'allowed') {
    wanted = false;
    pushPref.set('on');
  }
  listeners.forEach((l) => l());
}

/** A failed read keeps the last known answer. */
const rereadPermission = () => readPermission().then(setPermission, () => {});

const usePermission = () => useSyncExternalStore(subscribe, getPermission, getPermission);

export function useAlertsOn(): boolean {
  return alertsOn(pushPref.useValue(), usePermission());
}

function offerSettings(t: (key: MessageKey) => string) {
  Alert.alert(t('pushAlerts'), t('pushDenied'), [
    { text: t('pushNotNow'), style: 'cancel' },
    {
      text: t('openSettings'),
      onPress: () => {
        wanted = true;
        void Linking.openSettings();
      },
    },
  ]);
}

/** Returns the toast to show, or null when a dialog offers the phone's settings instead: after an earlier refusal the system no longer asks. */
export async function turnOnPush(t: (key: MessageKey) => string): Promise<MessageKey | null> {
  if (!pushSupported) return 'pushUnavailable';
  try {
    const before = await readPermission();
    if (before === 'denied') {
      setPermission(before);
      offerSettings(t);
      return null;
    }
    const answer = before === 'allowed' ? before : await requestPermission();
    setPermission(answer);
    pushPref.set(answer === 'allowed' ? 'on' : 'off');
    return answer === 'allowed' ? 'pushOn' : 'pushDenied';
  } catch {
    return 'pushFailed';
  }
}

export function turnOffPush() {
  wanted = false;
  pushPref.set('off');
}

const openTemplate = (id: string) => router.push(`/t/${id}`);

/** Mounted once in the root layout: re-registers on launch, language change, sign-in, sign-out and a change of the permission, reads the permission again whenever the app comes back, and routes notification taps. */
export function PushBridge() {
  const { locale } = useT();
  const { session } = useAuth();
  const pref = pushPref.useValue();
  const token = session?.token ?? null;
  const phone = usePermission();
  // Waiting for the first read keeps a launch to one registration.
  const ready = pref !== 'on' || phone !== null;
  useEffect(() => {
    if (pushSupported && ready) syncPush(pref, locale);
  }, [pref, locale, token, phone, ready]);
  useEffect(() => {
    if (!pushSupported) return;
    void rereadPermission();
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') void rereadPermission();
    });
    return () => sub.remove();
  }, []);
  useNotificationTaps(openTemplate);
  return null;
}

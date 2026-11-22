import { isRunningInExpoGo } from 'expo';
import Constants from 'expo-constants';
import * as Notifications from 'expo-notifications';
import { useEffect } from 'react';
import { Platform } from 'react-native';

// A notification that arrives while the app is open still shows as a banner.
Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
});

/** Expo Go on Android lost remote push in SDK 53. On iOS, Expo Go still hands out a token, but Expo documents development builds as the supported path. */
export const pushSupported = !(Platform.OS === 'android' && isRunningInExpoGo());

/** Shows the system prompt only while iOS still allows asking; afterwards the answer lives in iPhone Settings. */
export async function askPermission(): Promise<boolean> {
  const current = await Notifications.getPermissionsAsync();
  if (current.granted || !current.canAskAgain) return current.granted;
  return (await Notifications.requestPermissionsAsync()).granted;
}

/** The Expo push token, or null when notifications are not allowed. Never prompts. */
export async function devicePushToken(): Promise<string | null> {
  if (!(await Notifications.getPermissionsAsync()).granted) return null;
  const projectId = Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;
  return (await Notifications.getExpoPushTokenAsync({ projectId })).data;
}

/** Calls open(id) when a template notification is tapped, while running or from a cold start. */
export function useNotificationTaps(open: (id: string) => void) {
  useEffect(() => {
    let handled: string | null = null;
    const handle = (response: Notifications.NotificationResponse | null) => {
      if (!response || response.actionIdentifier !== Notifications.DEFAULT_ACTION_IDENTIFIER) return;
      const { identifier, content } = response.notification.request;
      // The launch tap can arrive both as the last response and through the listener.
      if (identifier === handled) return;
      handled = identifier;
      Notifications.clearLastNotificationResponse();
      const id = content.data?.id;
      if (typeof id === 'string') open(id);
    };
    handle(Notifications.getLastNotificationResponse());
    const sub = Notifications.addNotificationResponseReceivedListener(handle);
    return () => sub.remove();
  }, [open]);
}

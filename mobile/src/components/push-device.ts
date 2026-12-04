// The web build is for automated checks only; browsers get no Expo push.
export const pushSupported = false;

export async function askPermission(): Promise<boolean> {
  return false;
}

export async function devicePushToken(): Promise<string | null> {
  return null;
}

export function useNotificationTaps(_open: (id: string) => void) {}

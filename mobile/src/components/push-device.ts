import type { Permission } from '@/lib/push-state';

// The web build is for automated checks only; browsers get no Expo push.
export const pushSupported = false;

export async function readPermission(): Promise<Permission> {
  return 'denied';
}

export async function requestPermission(): Promise<Permission> {
  return 'denied';
}

export async function devicePushToken(): Promise<string | null> {
  return null;
}

export function useNotificationTaps(_open: (id: string) => void) {}

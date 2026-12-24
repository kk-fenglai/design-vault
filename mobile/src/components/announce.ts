import { useEffect } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';

/** React Native implements live regions on Android only, and on the iPhone role="alert" is not read out by itself, so VoiceOver has to be told. */
export function announce(message: string) {
  // Queued, or it would be cut off by VoiceOver reading the button that was just tapped.
  if (Platform.OS === 'ios') AccessibilityInfo.announceForAccessibilityWithOptions(message, { queue: true });
}

/** For messages that stay on screen: announced when they appear or change. */
export function useAnnounce(message: string | null) {
  useEffect(() => {
    if (message) announce(message);
  }, [message]);
}

import { useIsFocused } from 'expo-router';
import { useEffect, useEffectEvent } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';

/** React Native implements live regions on Android only, and on the iPhone role="alert" is not read out by itself, so VoiceOver has to be told. */
export function announce(message: string) {
  // Queued, or it would be cut off by VoiceOver reading the button that was just tapped.
  if (Platform.OS === 'ios') AccessibilityInfo.announceForAccessibilityWithOptions(message, { queue: true });
}

/**
 * For messages that stay on a screen: announced when they appear or change, by the screen being looked at.
 * Tabs that were opened stay mounted, so two of them can show the same message at once. Only works inside a route.
 */
export function useAnnounce(message: string | null) {
  const focused = useIsFocused();
  const say = useEffectEvent((text: string) => {
    if (focused) announce(text);
  });
  useEffect(() => {
    if (message) say(message);
  }, [message]);
}

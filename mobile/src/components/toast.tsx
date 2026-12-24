import { useEffect, useState, useSyncExternalStore } from 'react';
import { Animated, Keyboard, Platform, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { announce } from '@/components/announce';
import { Text } from '@/components/text';
import { color, radius } from '@/theme';

let current: { id: number; message: string; keyboard: number } | null = null;
const listeners = new Set<() => void>();

export function toast(message: string) {
  // The web version of Keyboard has no metrics().
  current = { id: (current?.id ?? 0) + 1, message, keyboard: Keyboard.metrics?.()?.height ?? 0 };
  listeners.forEach((l) => l());
  announce(message);
}

export function ToastHost() {
  const shown = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => current,
    () => current,
  );
  const insets = useSafeAreaInsets();
  const [fade] = useState(() => new Animated.Value(0));
  useEffect(() => {
    if (!shown) return;
    const native = Platform.OS !== 'web';
    fade.setValue(0);
    const run = Animated.sequence([
      Animated.timing(fade, { toValue: 1, duration: 180, useNativeDriver: native }),
      Animated.delay(1800),
      Animated.timing(fade, { toValue: 0, duration: 220, useNativeDriver: native }),
    ]);
    run.start();
    return () => run.stop();
  }, [shown, fade]);
  if (!shown) return null;
  return (
    <Animated.View
      pointerEvents="none"
      accessibilityLiveRegion="polite"
      role="status"
      style={[styles.toast, { bottom: Math.max(insets.bottom + 110, shown.keyboard + 16), opacity: fade, transform: [{ translateY: fade.interpolate({ inputRange: [0, 1], outputRange: [16, 0] }) }] }]}>
      <Text weight="medium" style={styles.text}>
        {shown.message}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: { position: 'absolute', alignSelf: 'center', maxWidth: '90%', paddingVertical: 12, paddingHorizontal: 18, borderRadius: radius.pill, backgroundColor: color.ink },
  text: { color: '#fff', fontSize: 14, textAlign: 'center' },
});

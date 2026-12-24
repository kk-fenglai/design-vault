import * as WebBrowser from 'expo-web-browser';
import type { ReactNode } from 'react';

import { Text } from '@/components/text';
import { color } from '@/theme';

/** A tappable word inside a sentence. */
export function InlineLink({ onPress, children, testID }: { onPress: () => void; children: ReactNode; testID?: string }) {
  return (
    <Text weight="semibold" style={{ color: color.accent }} onPress={onPress} accessibilityRole="link" testID={testID}>
      {children}
    </Text>
  );
}

export function openPage(url: string) {
  void WebBrowser.openBrowserAsync(url);
}

import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/text';
import { color } from '@/theme';

export function PageHead({ title, subtitle }: { title: string; subtitle?: string }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.head, { paddingTop: insets.top + 18 }]}>
      <Text weight="bold" style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      {subtitle ? <Text style={styles.sub}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  head: { paddingHorizontal: 22, paddingBottom: 6 },
  title: { fontSize: 32, letterSpacing: -1.1 },
  sub: { marginTop: 6, color: color.sub, fontSize: 14.5, lineHeight: 20 },
});

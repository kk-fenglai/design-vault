import { router, useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/icon';
import { LiveFrame } from '@/components/live-frame';
import { useT } from '@/components/locale';
import { ErrorState } from '@/components/states';
import { Text } from '@/components/text';
import { useDetail } from '@/components/use-detail';
import { previewUrl } from '@/lib/api';
import { itemText } from '@/lib/i18n';
import { color } from '@/theme';

export default function PreviewScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, locale } = useT();
  const insets = useSafeAreaInsets();
  const load = useDetail(id);
  const item = load.status === 'ready' ? load.item : null;
  const uri = item ? previewUrl(item) : null;

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <View style={styles.bar}>
        <Pressable style={styles.round} onPress={() => (router.canGoBack() ? router.back() : router.replace(`/t/${id}`))} accessibilityRole="button" accessibilityLabel={t('close')}>
          <Icon name="close" />
        </Pressable>
        <Text weight="semibold" style={styles.title} numberOfLines={1}>
          {item ? itemText(item, locale).title : ''}
        </Text>
        <View style={{ width: 44 }} />
      </View>
      <View style={styles.frame}>
        {load.status === 'loading' ? (
          <ActivityIndicator color={color.accent} style={{ flex: 1 }} />
        ) : uri && item ? (
          <LiveFrame uri={uri} title={itemText(item, locale).title} />
        ) : load.status === 'error' ? (
          <ErrorState onRetry={load.reload} />
        ) : (
          <ErrorState message={load.status === 'missing' ? 'notFound' : 'noPreview'} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  bar: { minHeight: 56, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  round: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f0f0ee' },
  title: { flex: 1, textAlign: 'center', fontSize: 15, marginHorizontal: 8 },
  frame: { flex: 1, borderTopWidth: 1, borderTopColor: color.line },
});

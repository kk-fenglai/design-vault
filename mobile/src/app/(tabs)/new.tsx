import { Image } from 'expo-image';
import { Link, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, RefreshControl, StyleSheet, View } from 'react-native';

import { useItems } from '@/components/items';
import { useT } from '@/components/locale';
import { PageHead } from '@/components/page-head';
import { ErrorState, OfflineBanner } from '@/components/states';
import { Text } from '@/components/text';
import { coverUrl } from '@/lib/api';
import { newestDate } from '@/lib/browse';
import { categoryLabel, formatDate, itemText } from '@/lib/i18n';
import { color } from '@/theme';

export default function NewScreen() {
  const { t, locale } = useT();
  const { feed, refreshing, refresh, lastSeen, markSeen } = useItems();
  const items = feed.status === 'ready' ? [...feed.items].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 30) : [];
  // Dots compare against the last-seen date from before this visit, so they stay visible while the list is open.
  const [seenBefore, setSeenBefore] = useState<string | null | undefined>(undefined);
  const newest = newestDate(items);

  useFocusEffect(
    useCallback(() => {
      if (!newest) return;
      setSeenBefore(lastSeen);
      if (newest !== lastSeen) markSeen(newest);
      // Re-running when lastSeen changes would overwrite seenBefore with the value just written and hide the dots.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [newest]),
  );

  if (feed.status === 'error') return <ErrorState onRetry={refresh} busy={refreshing} />;

  const isNew = (createdAt: string, index: number) => (seenBefore === undefined ? false : seenBefore ? createdAt > seenBefore : index < 5);

  return (
    <View style={styles.screen}>
      <PageHead title={t('new')} subtitle={t('newSubtitle')} />
      {feed.status === 'ready' && feed.offline ? <OfflineBanner /> : null}
      {feed.status === 'loading' ? (
        <ActivityIndicator color={color.accent} style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={items}
          keyExtractor={(i) => i.id}
          contentContainerStyle={{ paddingTop: 8, paddingBottom: 140 }}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={color.accent} />}
          renderItem={({ item, index }) => {
            const uri = coverUrl(item);
            return (
              <Link href={`/t/${item.id}`} asChild>
                <Pressable style={styles.row}>
                  <View style={styles.thumb}>{uri ? <Image source={{ uri }} style={StyleSheet.absoluteFill} contentFit="cover" /> : null}</View>
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text weight="semibold" style={styles.title} numberOfLines={2}>
                      {itemText(item, locale).title}
                    </Text>
                    <Text style={styles.sub}>
                      {categoryLabel(item.category, locale)} · {formatDate(item.createdAt, locale)}
                    </Text>
                  </View>
                  {isNew(item.createdAt, index) ? <View style={styles.dot} accessibilityLabel={t('newDot')} /> : null}
                </Pressable>
              </Link>
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.bg },
  row: { flexDirection: 'row', gap: 12, alignItems: 'center', paddingVertical: 12, paddingHorizontal: 20 },
  thumb: { width: 96, aspectRatio: 16 / 10, borderRadius: 14, overflow: 'hidden', backgroundColor: color.coverBg },
  title: { fontSize: 15, lineHeight: 19.5 },
  sub: { fontSize: 13, color: color.sub, marginTop: 3 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: color.accent },
});

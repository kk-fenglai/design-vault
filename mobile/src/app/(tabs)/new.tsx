import { Image } from 'expo-image';
import { Link, useFocusEffect, useNavigation, useRoute } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, RefreshControl, StyleSheet, View } from 'react-native';

import { Button, LinkButton } from '@/components/form';
import { useItems } from '@/components/items';
import { useT } from '@/components/locale';
import { PageHead } from '@/components/page-head';
import { pushPref, pushSupported, turnOffPush, turnOnPush } from '@/components/push';
import { ErrorState, OfflineBanner } from '@/components/states';
import { Text } from '@/components/text';
import { toast } from '@/components/toast';
import { coverUrl } from '@/lib/api';
import { isUnseen, newestDate, startVisit, type Visit } from '@/lib/browse';
import { categoryLabel, formatDate, itemText } from '@/lib/i18n';
import { color, radius } from '@/theme';

export default function NewScreen() {
  const { t, locale } = useT();
  const { feed, refreshing, refresh, lastSeen, markSeen } = useItems();
  const items = feed.status === 'ready' ? [...feed.items].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 30) : [];
  const [visit, setVisit] = useState<Visit | null>(null);
  const navigation = useNavigation();
  const { key } = useRoute();
  const newest = newestDate(items);
  const updating = feed.status === 'ready' && feed.freshness === 'updating';
  const askPush = pushPref.useValue() === null && pushSupported;

  useFocusEffect(
    useCallback(() => {
      // Wait for the first update: marking the saved list as seen would drop its dots when the new one lands a moment later.
      if (!newest || updating) return;
      setVisit((current) => startVisit(current, lastSeen));
      if (newest !== lastSeen) markSeen(newest);
    }, [newest, updating, lastSeen, markSeen, setVisit]),
  );

  // Losing focus is not enough to end the visit: a template opened from this list covers it, and going back should show the other dots.
  useEffect(
    () =>
      navigation.addListener('state', ({ data: { state } }) => {
        if (state.routes[state.index]?.key !== key) setVisit(null);
      }),
    [navigation, key],
  );

  if (feed.status === 'error') return <ErrorState onRetry={refresh} busy={refreshing} />;

  return (
    <View style={styles.screen}>
      <PageHead title={t('new')} subtitle={t('newSubtitle')} />
      {feed.status === 'ready' && feed.freshness === 'offline' ? <OfflineBanner /> : null}
      {feed.status === 'loading' ? (
        <ActivityIndicator color={color.accent} style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={items}
          keyExtractor={(i) => i.id}
          contentContainerStyle={{ paddingTop: 8, paddingBottom: 140 }}
          ListHeaderComponent={askPush ? <PushCard /> : undefined}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={color.accent} />}
          renderItem={({ item, index }) => {
            const uri = coverUrl(item);
            return (
              <Link href={`/t/${item.id}`} asChild>
                <Pressable style={styles.row}>
                  <View style={styles.thumb}>{uri ? <Image source={{ uri }} style={StyleSheet.absoluteFill} contentFit="cover" /> : null}</View>
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text weight="semibold" style={styles.title}>
                      {itemText(item, locale).title}
                    </Text>
                    <Text style={styles.sub}>
                      {categoryLabel(item.category, locale)} · {formatDate(item.createdAt, locale)}
                    </Text>
                  </View>
                  {isUnseen(item, index, visit) ? <View style={styles.dot} accessibilityLabel={t('newDot')} /> : null}
                </Pressable>
              </Link>
            );
          }}
        />
      )}
    </View>
  );
}

/** Asked here rather than at launch: this tab is the list the notifications feed, so the value is on screen when the prompt appears. */
function PushCard() {
  const { t } = useT();
  const turnOn = async () => {
    const result = await turnOnPush(t);
    if (result) toast(t(result));
  };
  return (
    <View style={styles.card} testID="push-card">
      <Text weight="semibold" style={styles.cardTitle}>
        {t('pushCardTitle')}
      </Text>
      <Text style={styles.cardBody}>{t('pushCardBody')}</Text>
      <View style={styles.cardActions}>
        <Button label={t('pushTurnOn')} onPress={turnOn} icon="bell" style={{ flex: 1, minHeight: 44 }} testID="push-on" />
        <LinkButton label={t('pushNotNow')} onPress={turnOffPush} tint={color.sub} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: 20, marginBottom: 8, padding: 16, gap: 6, borderRadius: radius.mini, borderWidth: 1, borderColor: color.line, backgroundColor: '#f6f3ff' },
  cardTitle: { fontSize: 15.5 },
  cardBody: { fontSize: 13.5, lineHeight: 19.5, color: color.sub },
  cardActions: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 8 },
  screen: { flex: 1, backgroundColor: color.bg },
  row: { flexDirection: 'row', gap: 12, alignItems: 'center', paddingVertical: 12, paddingHorizontal: 20 },
  thumb: { width: 96, aspectRatio: 16 / 10, borderRadius: 14, overflow: 'hidden', backgroundColor: color.coverBg },
  title: { fontSize: 15, lineHeight: 19.5 },
  sub: { fontSize: 13, color: color.sub, marginTop: 3 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: color.accent },
});

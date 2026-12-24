import { FlatList, StyleSheet, View } from 'react-native';

import { useItems } from '@/components/items';
import { useT } from '@/components/locale';
import { PageHead } from '@/components/page-head';
import { savedStore } from '@/components/saved';
import { TakenDownCard, TemplateCard } from '@/components/template-card';
import { Text } from '@/components/text';
import { savedItems, takenDownIds } from '@/lib/favorites';
import { color } from '@/theme';

export default function SavedScreen() {
  const { t } = useT();
  const { feed } = useItems();
  const saved = savedStore.useValue();
  const items = savedItems(saved, feed.status === 'ready' ? feed.items : []);
  const takenDown = takenDownIds(saved, feed.status === 'ready' && feed.freshness === 'fresh' ? feed.items : null);
  return (
    <View style={styles.screen}>
      <PageHead title={t('saved')} subtitle={t('savedSubtitle')} />
      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        extraData={takenDown}
        renderItem={({ item }) => (takenDown.has(item.id) ? <TakenDownCard item={item} /> : <TemplateCard item={item} />)}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>{t('savedEmpty')}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.bg },
  list: { paddingTop: 18, paddingHorizontal: 20, paddingBottom: 140, gap: 28 },
  empty: { paddingVertical: 60, paddingHorizontal: 24, textAlign: 'center', color: color.sub, lineHeight: 24 },
});

import { FlatList, StyleSheet, View } from 'react-native';

import { useReadyItems } from '@/components/items';
import { useT } from '@/components/locale';
import { PageHead } from '@/components/page-head';
import { savedStore } from '@/components/saved';
import { TemplateCard } from '@/components/template-card';
import { Text } from '@/components/text';
import { savedItems } from '@/lib/favorites';
import { color } from '@/theme';

export default function SavedScreen() {
  const { t } = useT();
  const items = savedItems(savedStore.useValue(), useReadyItems());
  return (
    <View style={styles.screen}>
      <PageHead title={t('saved')} subtitle={t('savedSubtitle')} />
      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => <TemplateCard item={item} />}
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

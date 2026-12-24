import { SCOPE_CATEGORIES, type ItemSummary } from '@site/types';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, RefreshControl, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, iconFor } from '@/components/icon';
import { LinkButton } from '@/components/form';
import { useItems } from '@/components/items';
import { useT } from '@/components/locale';
import { SortSheet } from '@/components/sort-sheet';
import { ErrorState, OfflineBanner } from '@/components/states';
import { interestsStore } from '@/components/saved';
import { TemplateCard } from '@/components/template-card';
import { Text } from '@/components/text';
import { TYPE_FILTERS, categoryTabs, isScope, visibleItems, type Browse, type CategoryTab, type TypeFilter } from '@/lib/browse';
import { categoryLabel } from '@/lib/i18n';
import { color, font, glass, radius, shadow } from '@/theme';

function openAny(items: ItemSummary[]) {
  const pool = items.filter((i) => i.entry);
  const pick = pool[Math.floor(Math.random() * pool.length)];
  if (pick) router.push(`/preview/${pick.id}`);
}

export default function HomeScreen() {
  const { t, site, locale } = useT();
  const insets = useSafeAreaInsets();
  const { feed, refreshing, refresh } = useItems();
  const params = useLocalSearchParams<{ type?: TypeFilter; category?: string; at?: string }>();
  const interests = new Set(interestsStore.useValue());
  const [browse, setBrowse] = useState<Browse>({ type: 'all', category: null, sort: 'featured', query: '' });
  const [sortOpen, setSortOpen] = useState(false);

  // "See all" on a detail page links here with a preset type and category plus a tap time; apply it once per tap.
  const preset = params.type ? `${params.type}|${params.category ?? ''}|${params.at ?? ''}` : '';
  const [appliedPreset, setAppliedPreset] = useState('');
  if (preset !== appliedPreset) {
    setAppliedPreset(preset);
    if (params.type) setBrowse((b) => ({ ...b, type: params.type!, category: params.category ?? null, query: '' }));
  }

  // The search bar and chips render right away, so a slow or unreachable network shows a spinner or a retry under them, never a blank screen.
  const items = feed.status === 'ready' ? feed.items : [];
  const { items: visible, nearMiss, suggestions = [] } = visibleItems(items, browse, interests);
  const tabs: CategoryTab[] = [null, ...categoryTabs(items, browse.type, SCOPE_CATEGORIES)];
  const tabLabel = (c: CategoryTab) => (c === null ? t('all') : isScope(c) ? t(`type_${c}`) : categoryLabel(c, locale));

  return (
    <View style={styles.screen}>
      <View style={[styles.head, { paddingTop: insets.top + 14 }]}>
        <View style={styles.searchRow}>
          <View style={[styles.search, glass, shadow.soft]}>
            <Icon name="search" />
            <TextInput
              value={browse.query}
              onChangeText={(query) => setBrowse((b) => ({ ...b, query }))}
              placeholder={t('searchPlaceholder')}
              placeholderTextColor={color.placeholder}
              style={styles.input}
              returnKeyType="search"
              autoCorrect={false}
              clearButtonMode="while-editing"
              accessibilityLabel={t('searchPlaceholder')}
            />
          </View>
          <Pressable style={styles.round} onPress={() => setSortOpen(true)} accessibilityRole="button" accessibilityLabel={t('sort')}>
            <Icon name="sliders" size={26} />
          </Pressable>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={styles.chipsScroll} contentContainerStyle={styles.chips} accessibilityRole="tablist">
          {TYPE_FILTERS.map((type) => {
            const on = browse.type === type;
            return (
              <Pressable key={type} style={[styles.chip, on && styles.chipOn]} accessibilityRole="tab" aria-selected={on} onPress={() => setBrowse((b) => ({ ...b, type, category: null }))}>
                <Text weight="semibold" style={[styles.chipText, on && styles.chipTextOn]}>
                  {t(`type_${type}`)}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={styles.catsScroll} contentContainerStyle={styles.cats}>
          {tabs.map((c) => {
            const on = browse.category === c;
            return (
              <Pressable key={c ?? 'all'} style={styles.cat} accessibilityRole="tab" aria-selected={on} onPress={() => setBrowse((b) => ({ ...b, category: c }))}>
                <View style={styles.catIcon}>
                  <Icon name={c === null ? 'all' : iconFor(c)} tint={color.accent} />
                </View>
                <Text weight={on ? 'semibold' : 'regular'} style={[styles.catText, on && { color: color.ink }]}>
                  {tabLabel(c)}
                </Text>
                {on ? <View style={styles.underline} /> : null}
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
      {feed.status === 'ready' && feed.freshness === 'offline' ? <OfflineBanner /> : null}
      {feed.status === 'loading' ? <ActivityIndicator color={color.accent} style={styles.loading} testID="home-loading" /> : null}
      {feed.status === 'error' ? <ErrorState onRetry={refresh} busy={refreshing} /> : null}
      {feed.status === 'ready' ? (
        <FlatList
          data={visible}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => <TemplateCard item={item} />}
          contentContainerStyle={styles.list}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={color.accent} />}
          ListHeaderComponent={nearMiss ? <Text style={styles.nearMiss}>{site.search.nearMiss(nearMiss)}</Text> : undefined}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>{suggestions.length ? site.search.noneTryCategories : t('noMatch')}</Text>
              {suggestions.map(({ scope, category }) => (
                <LinkButton key={`${scope}/${category}`} label={categoryLabel(category, locale)} tint={color.accent} onPress={() => setBrowse((b) => ({ ...b, type: scope, category, query: '' }))} />
              ))}
            </View>
          }
        />
      ) : null}
      <Pressable style={[styles.fab, shadow.fab, { bottom: Math.max(insets.bottom - 10, 16) + 88 }]} onPress={() => openAny(visible)} accessibilityRole="button">
        <Icon name="shuffle" tint="#fff" />
        <Text weight="semibold" style={styles.fabText}>
          {t('surprise')}
        </Text>
      </Pressable>
      <SortSheet open={sortOpen} value={browse.sort} onChange={(sort) => setBrowse((b) => ({ ...b, sort }))} onClose={() => setSortOpen(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.bg },
  loading: { marginTop: 48 },
  head: { paddingHorizontal: 20, backgroundColor: color.bg },
  searchRow: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  search: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 52, borderRadius: radius.pill, paddingHorizontal: 18 },
  input: { flex: 1, minWidth: 0, fontSize: 16, fontFamily: font.regular, color: color.ink, alignSelf: 'stretch' },
  round: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  chipsScroll: { marginTop: 16, flexGrow: 0 },
  chips: { gap: 6 },
  chip: { minHeight: 40, paddingVertical: 8, paddingHorizontal: 18, borderRadius: radius.pill, justifyContent: 'center' },
  chipOn: { backgroundColor: color.accent },
  chipText: { fontSize: 15, color: color.chipInk },
  chipTextOn: { color: '#fff' },
  catsScroll: { marginTop: 14, marginHorizontal: -20, flexGrow: 0, borderBottomWidth: 1, borderBottomColor: color.line },
  cats: { gap: 22, paddingHorizontal: 20 },
  cat: { alignItems: 'center', gap: 6, paddingTop: 6, paddingBottom: 10 },
  catIcon: { width: 30, height: 30, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: color.accentSoft },
  catText: { maxWidth: 320, textAlign: 'center', fontSize: 13.5, color: color.sub },
  underline: { position: 'absolute', left: 0, right: 0, bottom: -1, height: 2.5, borderRadius: 2, backgroundColor: color.ink },
  list: { paddingTop: 18, paddingHorizontal: 20, paddingBottom: 180, gap: 28 },
  nearMiss: { fontSize: 14, lineHeight: 20, color: color.sub },
  empty: { paddingVertical: 60, paddingHorizontal: 24, gap: 10 },
  emptyText: { textAlign: 'center', color: color.sub, lineHeight: 24 },
  fab: { position: 'absolute', alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 48, paddingVertical: 8, paddingHorizontal: 22, borderRadius: radius.pill, backgroundColor: color.accent },
  fabText: { flexShrink: 1, color: '#fff', fontSize: 16 },
});

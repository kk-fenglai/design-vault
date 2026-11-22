import { Link, router, useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Cover } from '@/components/cover';
import { Icon, iconFor } from '@/components/icon';
import { useReadyItems } from '@/components/items';
import { useT } from '@/components/locale';
import { ErrorState } from '@/components/states';
import { useDetail } from '@/components/use-detail';
import { Text } from '@/components/text';
import { categoryLabel, formatDate, formatViews, itemText } from '@/lib/i18n';
import { color, glass, radius, shadow } from '@/theme';

export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, locale } = useT();
  const insets = useSafeAreaInsets();
  const all = useReadyItems();
  const load = useDetail(id);

  const back = (
    <Pressable style={[styles.back, glass, { top: insets.top + 12 }]} onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} accessibilityLabel={t('back')}>
      <Icon name="back" />
    </Pressable>
  );

  if (load.status !== 'ready') {
    return (
      <View style={styles.screen}>
        {load.status === 'loading' ? <ActivityIndicator color={color.accent} style={{ flex: 1 }} /> : <ErrorState message={load.status === 'missing' ? 'notFound' : 'loadFailed'} />}
        {back}
      </View>
    );
  }

  const item = load.item;
  const text = itemText(item, locale);
  const similar = all.filter((x) => x.category === item.category && x.id !== item.id).slice(0, 8);

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 40 }}>
        <View style={[styles.hero, { paddingTop: insets.top + 66 }]}>
          <View style={[styles.tilt, shadow.tilt]}>
            <Cover item={item} radius={22} />
            {item.model ? (
              <View style={styles.stamp}>
                <View style={styles.stampIcon}>
                  <Icon name="box" size={14} tint="#fff" />
                </View>
                <Text weight="bold" style={{ fontSize: 14 }}>
                  3D
                </Text>
              </View>
            ) : null}
          </View>
        </View>
        <View style={styles.body}>
          <Text weight="bold" style={styles.title} accessibilityRole="header">
            {text.title}
          </Text>
          <View style={styles.rows}>
            <Row icon={iconFor(item.category)} text={`${t(`type_${item.scope}`)} · ${categoryLabel(item.category, locale)}`} />
            {text.tags.length ? <Row icon="tag" text={text.tags.slice(0, 5).join(' · ')} /> : null}
            <Row icon="cal" text={`${t('uploaded')} ${formatDate(item.createdAt, locale)} · ${formatViews(item.views)} ${t('views')}`} />
          </View>
          {item.entry ? (
            <Link href={`/preview/${item.id}`} asChild>
              <Pressable style={styles.primary}>
                <Icon name="play" size={16} tint="#fff" />
                <Text weight="semibold" style={styles.primaryText}>
                  {t('openPreview')}
                </Text>
              </Pressable>
            </Link>
          ) : (
            <Text style={styles.desc}>{t('noPreview')}</Text>
          )}
          {text.description ? <Text style={styles.desc}>{text.description}</Text> : null}
          {similar.length ? (
            <>
              <View style={styles.sec}>
                <Text weight="bold" style={styles.secTitle}>
                  {t('similar')}
                </Text>
                <Link href={{ pathname: '/', params: { type: item.scope, category: item.category } }} asChild>
                  <Pressable>
                    <Text weight="semibold" style={styles.seeAll}>
                      {t('seeAll')}
                    </Text>
                  </Pressable>
                </Link>
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hscroll} contentContainerStyle={styles.hscrollContent}>
                {similar.map((s) => (
                  <Link key={s.id} href={`/t/${s.id}`} asChild push>
                    <Pressable style={styles.mini}>
                      <Cover item={s} radius={radius.mini} />
                      <Text weight="semibold" style={styles.miniTitle} numberOfLines={2}>
                        {itemText(s, locale).title}
                      </Text>
                    </Pressable>
                  </Link>
                ))}
              </ScrollView>
            </>
          ) : null}
        </View>
      </ScrollView>
      {back}
    </View>
  );
}

function Row({ icon, text }: { icon: Parameters<typeof Icon>[0]['name']; text: string }) {
  return (
    <View style={styles.row}>
      <Icon name={icon} tint={color.sub} />
      <Text style={styles.rowText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.bg },
  back: { position: 'absolute', left: 20, width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  hero: { paddingHorizontal: 26, paddingBottom: 10, backgroundImage: `linear-gradient(180deg, ${color.accentSoft}, ${color.bg})` },
  tilt: { transform: [{ rotate: '-2.5deg' }], borderRadius: 26, borderWidth: 4, borderColor: '#fff', backgroundColor: '#ddd' },
  stamp: { position: 'absolute', left: 10, bottom: 10, flexDirection: 'row', alignItems: 'center', gap: 6, height: 36, paddingLeft: 8, paddingRight: 14, borderRadius: radius.pill, backgroundColor: '#fff', transform: [{ rotate: '-3deg' }], boxShadow: '0 4px 12px rgba(0,0,0,0.12)' },
  stampIcon: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center', backgroundColor: color.accent },
  body: { paddingTop: 18, paddingHorizontal: 22, gap: 14 },
  title: { fontSize: 28, letterSpacing: -0.84, lineHeight: 32 },
  rows: { gap: 12, marginTop: 2, marginBottom: 6 },
  row: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  rowText: { flex: 1, fontSize: 15.5, lineHeight: 21.7, color: color.ink2 },
  primary: { height: 54, borderRadius: radius.pill, backgroundColor: color.ink, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  primaryText: { color: '#fff', fontSize: 16 },
  desc: { fontSize: 15, lineHeight: 24, color: color.body },
  sec: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 14 },
  secTitle: { fontSize: 19, letterSpacing: -0.38 },
  seeAll: { color: color.accent, fontSize: 15 },
  hscroll: { marginHorizontal: -22 },
  hscrollContent: { gap: 12, paddingHorizontal: 22, paddingVertical: 4 },
  mini: { width: 200, gap: 6 },
  miniTitle: { fontSize: 14, lineHeight: 18.2 },
});

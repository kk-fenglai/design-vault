import Constants from 'expo-constants';
import * as WebBrowser from 'expo-web-browser';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/icon';
import { useT } from '@/components/locale';
import { PageHead } from '@/components/page-head';
import { Text } from '@/components/text';
import { SITE_URL } from '@/lib/api';
import type { Locale, MessageKey } from '@/lib/i18n';
import { color, radius } from '@/theme';

const LINKS: { label: MessageKey; path: string }[] = [
  { label: 'aboutDv', path: '/explore' },
  { label: 'privacy', path: '/privacy' },
  { label: 'terms', path: '/terms' },
];

const LANGS: { value: Locale; label: string }[] = [
  { value: 'en', label: 'EN' },
  { value: 'zh', label: '中文' },
];

export default function ProfileScreen() {
  const { t, locale, setLocale } = useT();
  return (
    <View style={styles.screen}>
      <PageHead title={t('profile')} />
      <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
        <View style={styles.card}>
          <View style={styles.top}>
            <View style={styles.avatar}>
              <Icon name="user" size={24} tint="#8b8b92" />
            </View>
            <View style={{ flex: 1 }}>
              <Text weight="semibold" style={styles.name}>
                {t('guest')}
              </Text>
              <Text style={styles.since}>{t('browsingGuest')}</Text>
            </View>
          </View>
          <Text style={styles.soon}>{t('profileSoon')}</Text>
        </View>

        <Text style={styles.groupLabel}>{t('settings')}</Text>
        <View style={styles.group}>
          <View style={styles.item}>
            <Text style={styles.itemText}>{t('language')}</Text>
            <View style={styles.seg} accessibilityRole="radiogroup" accessibilityLabel={t('language')}>
              {LANGS.map((l) => {
                const on = locale === l.value;
                return (
                  <Pressable key={l.value} style={[styles.segBtn, on && styles.segOn]} accessibilityRole="radio" aria-checked={on} onPress={() => setLocale(l.value)}>
                    <Text weight="semibold" style={[styles.segText, on && { color: color.ink }]}>
                      {l.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>

        <Text style={styles.groupLabel}>{t('about')}</Text>
        <View style={styles.group}>
          {LINKS.map((link) => (
            <Pressable key={link.path} style={[styles.item, styles.itemBorder]} accessibilityRole="link" onPress={() => WebBrowser.openBrowserAsync(SITE_URL + link.path)}>
              <Text style={styles.itemText}>{t(link.label)}</Text>
              <Icon name="external" size={16} tint={color.sub} />
            </Pressable>
          ))}
          <View style={[styles.item, styles.itemBorder]}>
            <Text style={styles.itemText}>{t('version')}</Text>
            <Text style={styles.value}>{Constants.expoConfig?.version ?? ''}</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.bg },
  card: { marginTop: 12, marginHorizontal: 20, padding: 18, borderRadius: 24, borderWidth: 1, borderColor: color.line, gap: 16, backgroundImage: 'linear-gradient(135deg, #f1ecff, #ffffff 60%)' },
  top: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: { width: 58, height: 58, borderRadius: 29, backgroundColor: '#e9e8e4', alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 16.5 },
  since: { fontSize: 13.5, color: color.sub, marginTop: 2 },
  soon: { fontSize: 14, color: color.body, lineHeight: 21 },
  groupLabel: { marginTop: 20, marginHorizontal: 32, fontSize: 12, letterSpacing: 0.7, textTransform: 'uppercase', color: color.sub },
  group: { marginTop: 8, marginHorizontal: 20, backgroundColor: color.card, borderWidth: 1, borderColor: color.line, borderRadius: 22, overflow: 'hidden' },
  item: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingVertical: 15, paddingHorizontal: 16, minHeight: 52 },
  itemBorder: { borderTopWidth: 1, borderTopColor: color.line, marginTop: -1 },
  itemText: { fontSize: 15.5 },
  value: { fontSize: 14.5, color: color.sub },
  seg: { flexDirection: 'row', backgroundColor: '#efefed', borderRadius: radius.pill, padding: 3 },
  segBtn: { paddingVertical: 5, paddingHorizontal: 12, borderRadius: radius.pill },
  segOn: { backgroundColor: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
  segText: { fontSize: 13, color: color.sub },
});

import type { ItemSummary } from '@site/types';
import { Image } from 'expo-image';
import { Redirect, router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { loginHref, useLoginItem } from '@/components/after-login';
import { useAuth, welcomed } from '@/components/auth';
import { Button, LinkButton } from '@/components/form';
import { Icon } from '@/components/icon';
import { useReadyItems } from '@/components/items';
import { useT } from '@/components/locale';
import { Logo } from '@/components/logo';
import { Text } from '@/components/text';
import { coverUrl } from '@/lib/api';
import { color, glass } from '@/theme';

/** The prototype's three irregular blobs, laid out on a 390 pt wide stage and scaled to the screen. */
const BLOBS: ViewStyle[] = [
  { left: 28, top: 70, width: 180, height: 230, borderTopLeftRadius: 90, borderTopRightRadius: 110, borderBottomRightRadius: 80, borderBottomLeftRadius: 120, transform: [{ rotate: '-7deg' }] },
  { left: 150, top: 20, width: 210, height: 270, borderTopLeftRadius: 120, borderTopRightRadius: 90, borderBottomRightRadius: 115, borderBottomLeftRadius: 95, transform: [{ rotate: '5deg' }], zIndex: 2 },
  { left: 96, top: 230, width: 190, height: 170, borderTopLeftRadius: 95, borderTopRightRadius: 85, borderBottomRightRadius: 100, borderBottomLeftRadius: 80, transform: [{ rotate: '-3deg' }], zIndex: 3 },
];

function newestThree(items: ItemSummary[]): ItemSummary[] {
  return [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 3);
}

export default function WelcomeScreen() {
  const { t } = useT();
  const { session } = useAuth();
  const item = useLoginItem();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const scale = Math.min(width, 430) / 390;
  const covers = newestThree(useReadyItems());

  // Reached again by going back after a login that started from a notification.
  if (session) return <Redirect href="/" />;

  const back = () => (router.canGoBack() ? router.back() : router.replace(item ? `/t/${item}` : '/'));
  const browse = () => {
    welcomed.set(true);
    if (item) back();
    else router.replace('/');
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ paddingTop: insets.top + 18, paddingBottom: insets.bottom + 24 }}>
      {item ? (
        <Pressable style={[styles.back, glass, { top: insets.top + 12 }]} onPress={back} accessibilityRole="button" accessibilityLabel={t('back')}>
          <Icon name="back" />
        </Pressable>
      ) : null}
      <View style={styles.brand}>
        <Logo size={28} />
        <Text weight="bold" style={styles.brandText}>
          Design Vault
        </Text>
      </View>
      <View style={{ height: 430 * scale, width: 390 * scale, alignSelf: 'center', marginTop: 16 }}>
        {BLOBS.map((blob, k) => {
          const uri = covers[k] ? coverUrl(covers[k]) : null;
          const scaled = scaleBlob(blob, scale);
          return (
            <View key={k} style={[styles.blob, scaled]}>
              {uri ? <Image source={{ uri }} style={StyleSheet.absoluteFill} contentFit="cover" transition={200} /> : null}
            </View>
          );
        })}
      </View>
      <View style={styles.body}>
        <Text weight="bold" style={styles.title} accessibilityRole="header">
          {t('welcomeA')}
          <Text weight="bold" style={[styles.title, { color: color.accent }]}>
            {t('welcomeB')}
          </Text>
          {t('welcomeC')}
        </Text>
        <Button label={t('signUpEmail')} icon="mail" onPress={() => router.push(loginHref('/signup', item))} />
        <Button label={t('logInEmail')} tone="light" onPress={() => router.push(loginHref('/login', item))} />
        <LinkButton label={t('browseFirst')} onPress={browse} />
      </View>
    </ScrollView>
  );
}

function scaleBlob(blob: ViewStyle, s: number): ViewStyle {
  const out: Record<string, unknown> = { ...blob };
  for (const key of ['left', 'top', 'width', 'height', 'borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomRightRadius', 'borderBottomLeftRadius'] as const) {
    out[key] = (blob[key] as number) * s;
  }
  return out as ViewStyle;
}

const styles = StyleSheet.create({
  back: { position: 'absolute', left: 20, zIndex: 1, width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  screen: { flex: 1, backgroundColor: color.bg },
  brand: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  brandText: { fontSize: 18, letterSpacing: -0.36 },
  blob: { position: 'absolute', overflow: 'hidden', borderWidth: 4, borderColor: '#fff', backgroundColor: '#ddd', boxShadow: '0 18px 40px rgba(20,20,22,0.14)' },
  body: { paddingHorizontal: 24, gap: 12 },
  title: { textAlign: 'center', fontSize: 34, letterSpacing: -1.2, lineHeight: 38, marginBottom: 10 },
});

import type { ItemSummary } from '@site/types';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, useWindowDimensions, View, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { welcomed } from '@/components/auth';
import { Button, LinkButton } from '@/components/form';
import { useReadyItems } from '@/components/items';
import { useT } from '@/components/locale';
import { Logo } from '@/components/logo';
import { Text } from '@/components/text';
import { coverUrl } from '@/lib/api';
import { color } from '@/theme';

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
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const scale = Math.min(width, 430) / 390;
  const covers = newestThree(useReadyItems());

  const browse = () => {
    welcomed.set(true);
    router.replace('/');
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ paddingTop: insets.top + 18, paddingBottom: insets.bottom + 24 }}>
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
        <Button label={t('signUpEmail')} icon="mail" onPress={() => router.push('/signup')} />
        <Button label={t('logInEmail')} tone="light" onPress={() => router.push('/login')} />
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
  screen: { flex: 1, backgroundColor: color.bg },
  brand: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  brandText: { fontSize: 18, letterSpacing: -0.36 },
  blob: { position: 'absolute', overflow: 'hidden', borderWidth: 4, borderColor: '#fff', backgroundColor: '#ddd', boxShadow: '0 18px 40px rgba(20,20,22,0.14)' },
  body: { paddingHorizontal: 24, gap: 12 },
  title: { textAlign: 'center', fontSize: 34, letterSpacing: -1.2, lineHeight: 38, marginBottom: 10 },
});

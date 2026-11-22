import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/icon';
import { useT } from '@/components/locale';
import { Logo } from '@/components/logo';
import { Text } from '@/components/text';
import { color, glass } from '@/theme';

export function goBackOr(fallback: '/welcome' | '/' | '/signup') {
  if (router.canGoBack()) router.back();
  else router.replace(fallback);
}

export function FormScreen({ back, title, logo = true, children }: { back: 'close' | 'back'; title: string; logo?: boolean; children: ReactNode }) {
  const { t } = useT();
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[styles.top, { paddingTop: insets.top + 12 }]}>
        <Pressable style={[styles.round, glass]} onPress={() => goBackOr('/welcome')} accessibilityRole="button" accessibilityLabel={t(back)}>
          <Icon name={back} />
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={[styles.form, { paddingBottom: insets.bottom + 40 }]} keyboardShouldPersistTaps="handled">
        {logo ? (
          <View style={{ alignSelf: 'center' }}>
            <Logo size={52} />
          </View>
        ) : null}
        <Text weight="bold" style={styles.title} accessibilityRole="header">
          {title}
        </Text>
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.bg },
  top: { paddingHorizontal: 20, paddingBottom: 8, flexDirection: 'row' },
  round: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  form: { paddingTop: 8, paddingHorizontal: 24, gap: 6 },
  title: { marginTop: 12, marginBottom: 18, textAlign: 'center', fontSize: 30, letterSpacing: -0.9 },
});

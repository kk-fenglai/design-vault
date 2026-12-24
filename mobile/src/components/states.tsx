import { useEffect } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { announce, useAnnounce } from '@/components/announce';
import { useT } from '@/components/locale';
import { Text } from '@/components/text';
import { API_BASE } from '@/lib/api';
import type { MessageKey } from '@/lib/i18n';
import { color, radius } from '@/theme';

type ErrorProps = { onRetry?: () => void; busy?: boolean; message?: MessageKey };

export function ErrorState({ message = 'loadFailed', ...props }: ErrorProps) {
  const { t } = useT();
  // Silent while busy, so a retry that fails again is said again.
  useAnnounce(props.busy ? null : t(message));
  return <ErrorBody {...props} message={message} />;
}

/** Shown in place of the whole app, outside any route, so it is always the screen being looked at. */
export function CrashState({ onRetry }: { onRetry: () => void }) {
  const { t } = useT();
  const text = t('crashed');
  useEffect(() => announce(text), [text]);
  return <ErrorBody message="crashed" onRetry={onRetry} />;
}

function ErrorBody({ onRetry, busy, message }: ErrorProps & { message: MessageKey }) {
  const { t } = useT();
  return (
    <View style={styles.center}>
      <Text style={styles.message}>{t(message)}</Text>
      {/* Names the server, so "cannot load" on a phone can be told apart from a network that blocks that host. */}
      {message === 'loadFailed' ? (
        <Text style={styles.host}>
          {t('apiHost')}: {API_BASE.replace(/^https?:\/\//, '')}
        </Text>
      ) : null}
      {onRetry ? (
        <Pressable style={styles.button} onPress={onRetry} disabled={busy} accessibilityRole="button" accessibilityLabel={t('retry')} accessibilityState={{ disabled: busy, busy }}>
          {busy ? <ActivityIndicator color="#fff" /> : <Text weight="semibold" style={styles.buttonText}>{t('retry')}</Text>}
        </Pressable>
      ) : null}
    </View>
  );
}

export function OfflineBanner() {
  const { t } = useT();
  useAnnounce(t('offline'));
  return (
    <View style={styles.banner} accessibilityRole="alert">
      <Text weight="medium" style={styles.bannerText}>
        {t('offline')}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24, backgroundColor: color.bg },
  message: { fontSize: 16, color: color.body, textAlign: 'center' },
  host: { marginTop: -8, fontSize: 13, color: color.sub, textAlign: 'center' },
  button: { minHeight: 48, minWidth: 140, paddingVertical: 8, paddingHorizontal: 24, borderRadius: radius.pill, backgroundColor: color.ink, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: '#fff', fontSize: 16 },
  banner: { marginHorizontal: 20, marginTop: 12, paddingVertical: 10, paddingHorizontal: 14, borderRadius: 14, backgroundColor: color.accentSoft },
  bannerText: { fontSize: 13.5, color: color.accentInk },
});

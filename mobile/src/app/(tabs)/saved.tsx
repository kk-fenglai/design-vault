import { StyleSheet, View } from 'react-native';

import { Icon } from '@/components/icon';
import { useT } from '@/components/locale';
import { PageHead } from '@/components/page-head';
import { Text } from '@/components/text';
import { color } from '@/theme';

export default function SavedScreen() {
  const { t } = useT();
  return (
    <View style={styles.screen}>
      <PageHead title={t('saved')} subtitle={t('savedSubtitle')} />
      <View style={styles.soon}>
        <Icon name="heart" size={28} tint={color.accent} />
        <Text style={styles.text}>{t('savedSoon')}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.bg },
  soon: { marginTop: 60, paddingHorizontal: 32, alignItems: 'center', gap: 14 },
  text: { textAlign: 'center', color: color.sub, fontSize: 15, lineHeight: 23 },
});

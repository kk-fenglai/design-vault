import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/icon';
import { useT } from '@/components/locale';
import { Text } from '@/components/text';
import { SORTS, type Sort } from '@/lib/browse';
import { color } from '@/theme';

export function SortSheet({ open, value, onChange, onClose }: { open: boolean; value: Sort; onChange: (s: Sort) => void; onClose: () => void }) {
  const { t } = useT();
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.scrim} onPress={onClose} accessibilityRole="button" accessibilityLabel={t('close')} />
      <View style={[styles.sheet, { paddingBottom: 36 + insets.bottom }]} accessibilityRole="menu">
        <View style={styles.grab} />
        <Text weight="bold" style={styles.heading}>
          {t('sortBy')}
        </Text>
        {SORTS.map((s) => (
          <Pressable
            key={s}
            style={styles.opt}
            accessibilityRole="menuitem"
            aria-selected={s === value}
            onPress={() => {
              onChange(s);
              onClose();
            }}>
            <Text style={styles.optText}>{t(`sort_${s}`)}</Text>
            {s === value ? <Icon name="check" tint={color.accent} /> : null}
          </Pressable>
        ))}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: { ...StyleSheet.absoluteFill, backgroundColor: color.scrim },
  sheet: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: color.card, borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingTop: 10, paddingHorizontal: 22 },
  grab: { width: 40, height: 5, borderRadius: 3, backgroundColor: '#dcdcd8', alignSelf: 'center', marginBottom: 14 },
  heading: { fontSize: 19, marginBottom: 8 },
  opt: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 2, borderBottomWidth: 1, borderBottomColor: color.line, minHeight: 52 },
  optText: { fontSize: 16 },
});

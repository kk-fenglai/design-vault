import { Redirect } from 'expo-router';
import { TabList, TabSlot, TabTrigger, Tabs, type TabTriggerSlotProps } from 'expo-router/ui';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAuth, welcomed } from '@/components/auth';
import { Icon, type IconName } from '@/components/icon';
import { useItems, useReadyItems } from '@/components/items';
import { useT } from '@/components/locale';
import { Text } from '@/components/text';
import { unseenCount } from '@/lib/browse';
import type { MessageKey } from '@/lib/i18n';
import { color, glass, shadow } from '@/theme';

const TABS: { name: string; href: '/' | '/saved' | '/new' | '/profile'; icon: IconName; label: MessageKey }[] = [
  { name: 'index', href: '/', icon: 'home', label: 'home' },
  { name: 'saved', href: '/saved', icon: 'heart', label: 'saved' },
  { name: 'new', href: '/new', icon: 'bell', label: 'new' },
  { name: 'profile', href: '/profile', icon: 'user', label: 'profile' },
];

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const items = useReadyItems();
  const { lastSeen } = useItems();
  const unseen = items.length ? unseenCount(items, lastSeen) : 0;
  const { session } = useAuth();
  const passedWelcome = welcomed.useValue();

  if (!session && !passedWelcome) return <Redirect href="/welcome" />;

  return (
    <Tabs style={{ flex: 1 }}>
      <TabSlot style={{ flex: 1 }} />
      {/* asChild spreads the child's style into an object, so an array style would reach the DOM with numeric keys on web. */}
      <TabList asChild>
        <View style={StyleSheet.flatten([styles.bar, glass, shadow.bar, { bottom: Math.max(insets.bottom - 10, 16) }])}>
          {TABS.map((tab) => (
            <TabTrigger key={tab.name} name={tab.name} href={tab.href} asChild>
              <TabButton icon={tab.icon} label={tab.label} badge={tab.name === 'new' ? unseen : 0} />
            </TabTrigger>
          ))}
        </View>
      </TabList>
    </Tabs>
  );
}

/**
 * The only text with a limit on enlarging: four tabs share the width of the screen, and at the largest text sizes
 * the single word "Profile" would be wider than its tab, however tall the bar gets.
 */
const TAB_TEXT_LIMIT = 1.5;

function TabButton({ icon, label, badge, isFocused, ...props }: Omit<TabTriggerSlotProps, 'ref'> & { icon: IconName; label: MessageKey; badge: number }) {
  const { t } = useT();
  const tint = isFocused ? color.accent : color.chipInk;
  return (
    <Pressable {...props} style={[styles.tab, isFocused && styles.tabOn]} accessibilityRole="tab" aria-selected={isFocused}>
      <Icon name={icon} tint={tint} />
      <Text weight="medium" maxFontSizeMultiplier={TAB_TEXT_LIMIT} style={[styles.label, { color: tint }]}>
        {t(label)}
      </Text>
      {badge > 0 ? (
        <View style={styles.dot} testID="new-badge">
          <Text weight="bold" maxFontSizeMultiplier={TAB_TEXT_LIMIT} style={styles.dotText}>
            {badge > 9 ? '9+' : badge}
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: { position: 'absolute', left: 14, right: 14, minHeight: 72, borderRadius: 36, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 6 },
  tab: { flex: 1, minHeight: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center', gap: 3 },
  tabOn: { backgroundColor: 'rgba(124,92,255,0.08)' },
  label: { fontSize: 12 },
  dot: { position: 'absolute', top: 4, left: '50%', marginLeft: 6, minWidth: 20, minHeight: 20, paddingHorizontal: 6, borderRadius: 10, backgroundColor: color.danger, alignItems: 'center', justifyContent: 'center' },
  dotText: { color: '#fff', fontSize: 11 },
});

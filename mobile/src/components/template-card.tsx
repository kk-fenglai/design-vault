import type { ItemSummary } from '@site/types';
import { Link } from 'expo-router';
import { Pressable, Share, StyleSheet, View } from 'react-native';

import { Cover } from '@/components/cover';
import { Icon } from '@/components/icon';
import { useT } from '@/components/locale';
import { Text } from '@/components/text';
import { shareUrl } from '@/lib/api';
import { categoryLabel, formatDate, formatViews, itemText } from '@/lib/i18n';
import { color, glass, radius } from '@/theme';

export function shareTemplate(item: ItemSummary, title: string) {
  const url = shareUrl(item.id);
  Share.share({ message: `${title} ${url}`, url, title }).catch(() => {});
}

export function TemplateCard({ item }: { item: ItemSummary }) {
  const { locale, t } = useT();
  const { title } = itemText(item, locale);
  return (
    <View style={styles.card}>
      <View>
        <Link href={`/t/${item.id}`} asChild>
          <Pressable accessibilityLabel={title}>
            <Cover item={item} radius={radius.card} />
          </Pressable>
        </Link>
        <View style={styles.acts}>
          <Pressable style={[styles.act, glass]} accessibilityLabel={t('share')} onPress={() => shareTemplate(item, title)}>
            <Icon name="share" />
          </Pressable>
        </View>
      </View>
      <Link href={`/t/${item.id}`} asChild>
        <Pressable>
          <Text weight="semibold" style={styles.title}>
            {title}
          </Text>
        </Pressable>
      </Link>
      <Text style={styles.meta}>
        {categoryLabel(item.category, locale)} · {formatDate(item.createdAt, locale)}
      </Text>
      <View style={styles.badges}>
        <View style={styles.views}>
          <Icon name="eye" size={16} />
          <Text weight="semibold" style={styles.viewsText}>
            {formatViews(item.views)} {t('views')}
          </Text>
        </View>
        {item.model ? (
          <View style={styles.badge}>
            <Text weight="semibold" style={styles.badgeText}>
              {t('badge3d')}
            </Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: 6 },
  acts: { position: 'absolute', top: 10, right: 10, flexDirection: 'row', gap: 8 },
  act: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  title: { marginTop: 8, fontSize: 18, letterSpacing: -0.36, lineHeight: 22.5 },
  meta: { fontSize: 14, color: color.sub },
  badges: { flexDirection: 'row', gap: 6, alignItems: 'center', flexWrap: 'wrap', marginTop: 2 },
  views: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  viewsText: { fontSize: 13.5, fontVariant: ['tabular-nums'] },
  badge: { height: 24, paddingHorizontal: 9, borderRadius: radius.pill, backgroundColor: color.badgeBg, justifyContent: 'center' },
  badgeText: { fontSize: 12, color: color.badgeInk },
});

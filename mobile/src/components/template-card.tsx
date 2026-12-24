import { isFreeItem } from '@site/site-config';
import type { ItemSummary } from '@site/types';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { useAuth } from '@/components/auth';
import { Cover } from '@/components/cover';
import { Icon } from '@/components/icon';
import { useT } from '@/components/locale';
import { toggleSave, useIsSaved } from '@/components/saved';
import { shareLink } from '@/components/share';
import { Text } from '@/components/text';
import { shareUrl, type Account } from '@/lib/api';
import { categoryLabel, formatDate, formatViews, itemText, type MessageKey } from '@/lib/i18n';
import { color, glass, radius } from '@/theme';

/** Same rule as canAccess() on the website: the free sample for everyone, otherwise invite-unlocked or this template's free unlock. */
export function hasAccess(account: Account | null, id: string): boolean {
  return isFreeItem(id) || Boolean(account && (account.unlockedAll || account.freeItemId === id));
}

export function cardBadges(item: ItemSummary, account: Account | null): MessageKey[] {
  const badges: MessageKey[] = [];
  if (isFreeItem(item.id)) badges.push('free');
  else if (hasAccess(account, item.id)) badges.push('unlocked');
  if (item.model) badges.push('badge3d');
  return badges;
}

export function shareTemplate(item: ItemSummary, title: string, copied: string) {
  shareLink({ url: shareUrl(item.id), title, copied });
}

export function HeartButton({ item, size = 38 }: { item: ItemSummary; size?: number }) {
  const { t } = useT();
  const saved = useIsSaved(item.id);
  return (
    <Pressable
      style={[styles.act, glass, { width: size, height: size, borderRadius: size / 2 }]}
      accessibilityRole="button"
      accessibilityLabel={t(saved ? 'savedState' : 'saveAction')}
      onPress={() => toggleSave(item, { saved: t('savedToast'), removed: t('removedToast') })}>
      <Icon name={saved ? 'heartFill' : 'heart'} tint={saved ? color.danger : color.ink} />
    </Pressable>
  );
}

/** A saved template that was taken down: nothing to open or share, only the notice and the heart to remove it. */
export function TakenDownCard({ item }: { item: ItemSummary }) {
  const { locale, t } = useT();
  return (
    <View style={styles.takenDown} testID="taken-down">
      <View style={{ flex: 1, gap: 4 }}>
        <Text weight="semibold" style={[styles.title, { marginTop: 0 }]}>
          {itemText(item, locale).title}
        </Text>
        <Text style={styles.meta}>{t('takenDown')}</Text>
      </View>
      <HeartButton item={item} />
    </View>
  );
}

export function TemplateCard({ item }: { item: ItemSummary }) {
  const { locale, t } = useT();
  const { account } = useAuth();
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
          <Pressable style={[styles.act, glass]} accessibilityRole="button" accessibilityLabel={t('share')} onPress={() => shareTemplate(item, title, t('linkCopied'))}>
            <Icon name="share" />
          </Pressable>
          <HeartButton item={item} />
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
        {cardBadges(item, account).map((b) => (
          <View key={b} style={[styles.badge, b === 'free' && styles.badgeFree, b === 'unlocked' && styles.badgeOk]}>
            {b === 'unlocked' ? <Icon name="check" size={13} tint={BADGE_INK.unlocked} strokeWidth={2.4} /> : null}
            <Text weight="semibold" style={[styles.badgeText, { color: BADGE_INK[b] ?? color.badgeInk }]}>
              {t(b)}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const BADGE_INK: Partial<Record<MessageKey, string>> = { free: '#4b34c7', unlocked: '#1e7a41' };

const styles = StyleSheet.create({
  card: { gap: 6 },
  takenDown: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: radius.card, backgroundColor: color.badgeBg },
  acts: { position: 'absolute', top: 10, right: 10, flexDirection: 'row', gap: 8 },
  act: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  title: { marginTop: 8, fontSize: 18, letterSpacing: -0.36, lineHeight: 22.5 },
  meta: { fontSize: 14, color: color.sub },
  badges: { flexDirection: 'row', gap: 6, alignItems: 'center', flexWrap: 'wrap', marginTop: 2 },
  views: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  viewsText: { fontSize: 13.5, fontVariant: ['tabular-nums'] },
  badge: { minHeight: 24, paddingVertical: 2, paddingHorizontal: 9, borderRadius: radius.pill, backgroundColor: color.badgeBg, flexDirection: 'row', alignItems: 'center', gap: 4 },
  badgeFree: { backgroundColor: color.accentSoft },
  badgeOk: { backgroundColor: '#e4f6ea' },
  badgeText: { flexShrink: 1, fontSize: 12, color: color.badgeInk },
});

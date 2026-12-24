import { SCOPE_CATEGORIES, type ItemSummary } from '@site/types';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Fragment, useCallback, useEffect, useState, type ReactNode } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AccountFailed } from '@/components/account-failed';
import { useAuth } from '@/components/auth';
import { Button, LinkButton } from '@/components/form';
import { Icon, iconFor } from '@/components/icon';
import { useReadyItems } from '@/components/items';
import { useT } from '@/components/locale';
import { Logo } from '@/components/logo';
import { interestsStore, savedStore, toggleSave } from '@/components/saved';
import { copyText, shareLink } from '@/components/share';
import { Text } from '@/components/text';
import { coverUrl, inviteUrl } from '@/lib/api';
import { pickTemplates, SCOPE_ORDER } from '@/lib/browse';
import { isSaved } from '@/lib/favorites';
import { categoryLabel, itemText } from '@/lib/i18n';
import { color, glass, radius } from '@/theme';

/** After sign-up: interests, a short "picking" beat, six picks, then the invite pitch. Back is only offered where it makes sense. */
type Step = 'interests' | 'preparing' | 'picks' | 'invite';
const DOTS: Record<Step, number> = { interests: 1, preparing: 2, picks: 3, invite: 0 };

function finish() {
  if (router.canDismiss()) router.dismissAll();
  router.replace('/');
}

export default function OnboardingScreen() {
  const [step, setStep] = useState<Step>('interests');
  const insets = useSafeAreaInsets();
  const toPicks = useCallback(() => setStep('picks'), []);
  return (
    <View style={[styles.screen, { paddingTop: insets.top + 8, paddingBottom: insets.bottom }]}>
      {step === 'interests' ? <Interests onNext={() => setStep('preparing')} onSkip={() => setStep('invite')} /> : null}
      {step === 'preparing' ? <Preparing onDone={toPicks} /> : null}
      {step === 'picks' ? <Picks onNext={() => setStep('invite')} /> : null}
      {step === 'invite' ? <Invite /> : null}
    </View>
  );
}

function Top({ step, right }: { step: Step; right?: ReactNode }) {
  return (
    <View style={styles.top}>
      <View style={{ width: 44 }} />
      <View style={styles.dots} aria-hidden>
        {DOTS[step] ? [1, 2, 3].map((n) => <View key={n} style={[styles.dot, n <= DOTS[step] && styles.dotOn]} />) : null}
      </View>
      <View style={{ minWidth: 44, alignItems: 'flex-end' }}>{right}</View>
    </View>
  );
}

function Foot({ children }: { children: ReactNode }) {
  return <View style={styles.foot}>{children}</View>;
}

function Interests({ onNext, onSkip }: { onNext: () => void; onSkip: () => void }) {
  const { t, locale } = useT();
  const chosen = new Set(interestsStore.useValue());
  const present = new Set(useReadyItems().map((i) => i.category));
  const toggle = (c: string) => {
    const next = new Set(chosen);
    if (next.has(c)) next.delete(c);
    else next.add(c);
    interestsStore.set([...next]);
  };
  const group = (label: string, all: readonly string[]) => {
    const list = all.filter((c) => present.size === 0 || present.has(c));
    if (!list.length) return null;
    return (
      <>
        <Text weight="semibold" style={styles.grp}>
          {label}
        </Text>
        <View style={styles.tags}>
          {list.map((c) => {
            const on = chosen.has(c);
            return (
              <Pressable key={c} style={[styles.tag, on && styles.tagOn]} onPress={() => toggle(c)} accessibilityRole="checkbox" aria-checked={on}>
                <Icon name={iconFor(c)} size={16} tint={on ? '#fff' : color.ink} />
                <Text weight="medium" style={[styles.tagText, on && { color: '#fff' }]}>
                  {categoryLabel(c, locale)}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </>
    );
  };
  return (
    <>
      <Top step="interests" right={<LinkButton label={t('skip')} onPress={onSkip} tint={color.sub} />} />
      <ScrollView contentContainerStyle={styles.body}>
        <Text weight="bold" style={styles.h2} accessibilityRole="header">
          {t('interestsTitle')}
        </Text>
        <Text style={styles.p}>{t('interestsSub')}</Text>
        {SCOPE_ORDER.map((s) => (
          <Fragment key={s}>{group(t(`type_${s}`), SCOPE_CATEGORIES[s])}</Fragment>
        ))}
      </ScrollView>
      <Foot>
        <Button label={t('next')} onPress={onNext} disabled={chosen.size === 0} testID="ob-next" />
      </Foot>
    </>
  );
}

function Preparing({ onDone }: { onDone: () => void }) {
  const { t } = useT();
  const count = useReadyItems().length;
  const [ticks, setTicks] = useState(0);
  useEffect(() => {
    const timers = [350, 750, 1150].map((ms, k) => setTimeout(() => setTicks(k + 1), ms));
    timers.push(setTimeout(onDone, 1700));
    return () => timers.forEach(clearTimeout);
  }, [onDone]);
  const lines = [t('prep1'), t('prep2').replace('{n}', String(count)), t('prep3')];
  return (
    <>
      <Top step="preparing" />
      <View style={styles.prep}>
        <ActivityIndicator size="large" color={color.accent} />
        <Text weight="bold" style={[styles.h2, { textAlign: 'center', fontSize: 28 }]}>
          {t('preparingTitle')}
        </Text>
        <View style={{ gap: 10, alignSelf: 'center' }}>
          {lines.map((line, k) => (
            <View key={k} style={[styles.prepLine, { opacity: k < ticks ? 1 : 0.25 }]}>
              <View style={styles.tick}>
                <Icon name="check" size={14} tint="#fff" strokeWidth={2.6} />
              </View>
              <Text weight="medium" style={{ fontSize: 15 }}>
                {line}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </>
  );
}

function Picks({ onNext }: { onNext: () => void }) {
  const { t } = useT();
  const picks = pickTemplates(useReadyItems(), new Set(interestsStore.get()));
  return (
    <>
      <Top step="picks" />
      <ScrollView contentContainerStyle={styles.body}>
        <Text weight="bold" style={styles.h2} accessibilityRole="header">
          {t('picksTitle')}
        </Text>
        <Text style={styles.p}>{t('picksSub')}</Text>
        <View style={{ gap: 10, marginTop: 8 }}>
          {picks.map((item) => (
            <Pick key={item.id} item={item} />
          ))}
        </View>
      </ScrollView>
      <Foot>
        <Button label={t('next')} onPress={onNext} testID="picks-next" />
      </Foot>
    </>
  );
}

function Pick({ item }: { item: ItemSummary }) {
  const { t, locale } = useT();
  const on = isSaved(savedStore.useValue(), item.id);
  const uri = coverUrl(item);
  return (
    <View style={styles.pick}>
      <View style={styles.pickImg}>{uri ? <Image source={{ uri }} style={StyleSheet.absoluteFill} contentFit="cover" /> : null}</View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text weight="semibold" style={{ fontSize: 14.5, lineHeight: 19 }}>
          {itemText(item, locale).title}
        </Text>
        <Text style={{ fontSize: 12.5, color: color.sub, marginTop: 3 }}>{categoryLabel(item.category, locale)}</Text>
      </View>
      <Pressable
        style={[styles.sv, on && styles.svOn]}
        onPress={() => toggleSave(item, { saved: t('savedToast'), removed: t('removedToast') })}
        accessibilityRole="button">
        <Text weight="semibold" style={[styles.svText, on && { color: color.badgeInk }]}>
          {on ? t('savedState') : t('saveAction')}
        </Text>
      </Pressable>
    </View>
  );
}

function Invite() {
  const { t, site } = useT();
  const auth = useAuth();
  const { account } = auth;
  const url = account ? inviteUrl(account.inviteCode) : null;
  return (
    <>
      <Top
        step="invite"
        right={
          <Pressable style={[styles.round, glass]} onPress={finish} accessibilityRole="button" accessibilityLabel={t('close')}>
            <Icon name="close" />
          </Pressable>
        }
      />
      <ScrollView contentContainerStyle={styles.body}>
        <View style={{ alignSelf: 'center' }}>
          <Logo size={52} />
        </View>
        <Text weight="bold" style={[styles.h2, { textAlign: 'center' }]} accessibilityRole="header">
          {t('inviteTitle')}
        </Text>
        <Text style={[styles.p, { textAlign: 'center' }]}>{site.unlock.invite}</Text>
        <Text style={[styles.p, { textAlign: 'center' }]}>{t('inviteFree')}</Text>
        {auth.session && !account && auth.load === 'failed' ? <AccountFailed /> : null}
        <View style={styles.inviteCard}>
          <Text selectable style={styles.inviteUrl} testID="invite-url">
            {url ?? '…'}
          </Text>
          <Button label={site.unlock.copyLink} icon="copy" disabled={!url} onPress={() => url && copyText(url, site.unlock.copied)} />
          <Button label={t('share')} icon="share" tone="soft" disabled={!url} onPress={() => url && shareLink({ url, title: 'Design Vault', copied: site.unlock.copied })} />
        </View>
        <View style={{ marginTop: 14 }}>
          <LinkButton label={t('maybeLater')} onPress={finish} />
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.bg },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 6, paddingBottom: 6, minHeight: 56 },
  dots: { flexDirection: 'row', gap: 6 },
  dot: { width: 22, height: 5, borderRadius: 3, backgroundColor: '#e2e2df' },
  dotOn: { backgroundColor: color.accent },
  round: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  body: { paddingTop: 14, paddingHorizontal: 24, paddingBottom: 24, gap: 10 },
  h2: { fontSize: 30, letterSpacing: -0.9, lineHeight: 34 },
  p: { color: color.sub, fontSize: 15, lineHeight: 22.5 },
  grp: { marginTop: 14, fontSize: 15 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 },
  tag: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 36, paddingVertical: 6, paddingHorizontal: 14, borderRadius: radius.pill, borderWidth: 1, borderColor: color.line, backgroundColor: '#fff' },
  tagOn: { backgroundColor: color.accent, borderColor: color.accent },
  tagText: { flexShrink: 1, fontSize: 14 },
  foot: { paddingHorizontal: 24, paddingTop: 12, paddingBottom: 26 },
  prep: { flex: 1, justifyContent: 'center', gap: 14, paddingHorizontal: 30 },
  prepLine: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  tick: { width: 22, height: 22, borderRadius: 11, backgroundColor: color.accent, alignItems: 'center', justifyContent: 'center' },
  pick: { flexDirection: 'row', gap: 12, alignItems: 'center', padding: 10, borderWidth: 1, borderColor: color.line, backgroundColor: '#fff', borderRadius: 20 },
  pickImg: { width: 92, aspectRatio: 16 / 10, borderRadius: 12, overflow: 'hidden', backgroundColor: '#ddd' },
  sv: { minHeight: 34, paddingVertical: 6, paddingHorizontal: 14, borderRadius: radius.pill, backgroundColor: color.accentSoft, justifyContent: 'center' },
  svOn: { backgroundColor: color.badgeBg },
  svText: { fontSize: 13.5, color: color.accentInk },
  inviteCard: { marginTop: 10, backgroundColor: '#fff', borderWidth: 1, borderColor: color.line, borderRadius: 22, padding: 16, gap: 10 },
  inviteUrl: { fontFamily: 'Menlo', fontSize: 13.5, backgroundColor: '#f2f2ef', borderRadius: 12, padding: 12, color: color.ink },
});

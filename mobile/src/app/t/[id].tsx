import type { Messages } from '@site/i18n';
import { bilingualRestriction, codeWithLicense, creditLine, licenseException, promptWithLicense } from '@site/license';
import { isFreeItem } from '@site/site-config';
import type { ItemSummary } from '@site/types';
import { Link, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AccountFailed } from '@/components/account-failed';
import { loginHref } from '@/components/after-login';
import { reloadAccount, useAuth } from '@/components/auth';
import { Confetti } from '@/components/confetti';
import { Cover } from '@/components/cover';
import { errorMessage } from '@/components/errors';
import { Button, ErrorText } from '@/components/form';
import { Icon, iconFor } from '@/components/icon';
import { useItems, useReadyItems } from '@/components/items';
import { useT } from '@/components/locale';
import { copyText } from '@/components/share';
import { InlineLink, openPage } from '@/components/site-link';
import { ErrorState } from '@/components/states';
import { HeartButton } from '@/components/template-card';
import { Text } from '@/components/text';
import { toast } from '@/components/toast';
import { useDetail } from '@/components/use-detail';
import { countView, inviteUrl, sitePage, unlockItem } from '@/lib/api';
import type { Access, Shown } from '@/lib/detail';
import { categoryLabel, formatDate, formatViews, itemText } from '@/lib/i18n';
import { unlockOffer } from '@/lib/unlock';
import { color, glass, radius, shadow } from '@/theme';

export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, locale } = useT();
  const insets = useSafeAreaInsets();
  const all = useReadyItems();
  const load = useDetail(id);
  const [burst, setBurst] = useState(0);

  useEffect(() => {
    void countView(id);
  }, [id]);

  const back = (
    <Pressable style={[styles.back, glass, { top: insets.top + 12 }]} onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} accessibilityRole="button" accessibilityLabel={t('back')}>
      <Icon name="back" />
    </Pressable>
  );

  if (load.status !== 'ready') {
    return (
      <View style={styles.screen}>
        {load.status === 'loading' ? <ActivityIndicator color={color.accent} style={{ flex: 1 }} /> : null}
        {load.status === 'missing' ? <ErrorState message="notFound" /> : null}
        {load.status === 'error' ? <ErrorState onRetry={load.reload} /> : null}
        {back}
      </View>
    );
  }

  const item = load.item;
  const access = load.access;
  const text = itemText(item, locale);
  const unlockedStamp = access.status === 'open' && !isFreeItem(item.id);
  const similar = all.filter((x) => x.category === item.category && x.id !== item.id).slice(0, 8);

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 40 }}>
        <View style={[styles.hero, { paddingTop: insets.top + 66 }]}>
          <View style={[styles.tilt, shadow.tilt]}>
            <Cover item={item} radius={22} />
            {unlockedStamp || item.model ? (
              <View style={styles.stamp}>
                <View style={styles.stampIcon}>
                  <Icon name={unlockedStamp ? 'check' : 'box'} size={14} tint="#fff" strokeWidth={unlockedStamp ? 2.6 : 1.8} />
                </View>
                <Text weight="bold" style={{ fontSize: 14 }}>
                  {unlockedStamp ? t('unlocked') : '3D'}
                </Text>
              </View>
            ) : null}
          </View>
        </View>
        <View style={styles.body}>
          <Text weight="bold" style={styles.title} accessibilityRole="header">
            {text.title}
          </Text>
          <View style={styles.rows}>
            <Row icon={iconFor(item.category)} text={`${t(`type_${item.scope}`)} · ${categoryLabel(item.category, locale)}`} />
            {text.tags.length ? <Row icon="tag" text={text.tags.slice(0, 5).join(' · ')} /> : null}
            <Row icon="cal" text={`${t('uploaded')} ${formatDate(item.createdAt, locale)} · ${formatViews(item.views)} ${t('views')}`} />
          </View>
          {item.entry ? (
            <Link href={`/preview/${item.id}`} asChild>
              <Pressable style={styles.primary}>
                <Icon name="play" size={16} tint="#fff" />
                <Text weight="semibold" style={styles.primaryText}>
                  {t('openPreview')}
                </Text>
              </Pressable>
            </Link>
          ) : (
            <Text style={styles.desc}>{t('noPreview')}</Text>
          )}
          <LicenseNotice id={item.id} />
          <Take item={item} title={text.title} access={access} reload={load.reload} onUnlocked={() => setBurst((n) => n + 1)} />
          {item.kind === 'html' || item.kind === 'site' || item.model ? <Text style={styles.note}>{t(isFreeItem(item.id) ? 'downloadsSample' : 'downloads')}</Text> : null}
          {text.description ? <Text style={styles.desc}>{text.description}</Text> : null}
          {access.status === 'open' && access.prompt ? <PromptBox prompt={promptWithLicense(item.id, access.prompt, locale)} /> : null}
          {similar.length ? (
            <>
              <View style={styles.sec}>
                <Text weight="bold" style={styles.secTitle}>
                  {t('similar')}
                </Text>
                {/* "at" makes every tap a new preset, so it re-applies even after the filters were changed by hand. */}
                <Pressable onPress={() => router.navigate({ pathname: '/', params: { type: item.scope, category: item.category, at: String(Date.now()) } })} accessibilityRole="link">
                  <Text weight="semibold" style={styles.seeAll}>
                    {t('seeAll')}
                  </Text>
                </Pressable>
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hscroll} contentContainerStyle={styles.hscrollContent}>
                {similar.map((s) => (
                  <Link key={s.id} href={`/t/${s.id}`} asChild push>
                    <Pressable style={styles.mini}>
                      <Cover item={s} radius={radius.mini} />
                      <Text weight="semibold" style={styles.miniTitle}>
                        {itemText(s, locale).title}
                      </Text>
                    </Pressable>
                  </Link>
                ))}
              </ScrollView>
            </>
          ) : null}
        </View>
      </ScrollView>
      {back}
      <View style={[styles.heart, { top: insets.top + 12 }]}>
        <HeartButton item={all.find((x) => x.id === item.id) ?? ({ hasPrompt: false, hasSource: false, ...item } satisfies ItemSummary)} size={44} />
      </View>
      <Confetti burst={burst} />
    </View>
  );
}

function Take({ item, title, access, reload, onUnlocked }: { item: Shown; title: string; access: Access; reload: () => void; onUnlocked: () => void }) {
  const { t, site, locale } = useT();

  if (access.status === 'loading') return <Button label={t('unlock')} tone="soft" busy onPress={() => {}} />;

  if (access.status === 'failed') {
    return (
      <>
        <ErrorText message={errorMessage(access.failure, t)} />
        <Button label={t('retry')} tone="soft" onPress={reload} testID="access-retry" />
      </>
    );
  }

  if (access.status === 'open') {
    const { prompt, source } = access;
    return (
      <>
        {prompt ? <Button label={t('copyPrompt')} icon="copy" tone="soft" onPress={() => copyText(promptWithLicense(item.id, prompt, locale), t('promptCopied'))} testID="copy-prompt" /> : null}
        {source ? <Button label={t('copySource')} icon="code" tone="light" onPress={() => copyText(codeWithLicense(item.id, source.code, source.lang), t('sourceCopied'))} testID="copy-source" /> : null}
      </>
    );
  }

  return <Locked itemId={item.id} title={title} texts={site.unlock} reload={reload} onUnlocked={onUnlocked} />;
}

function Locked({ itemId, title, texts, reload, onUnlocked }: { itemId: string; title: string; texts: Messages['unlock']; reload: () => void; onUnlocked: () => void }) {
  const { t } = useT();
  const { feed } = useItems();
  const auth = useAuth();
  const offer = unlockOffer(auth, itemId);
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  // Two taps can arrive before busy has disabled the button.
  const sending = useRef(false);

  const unlock = async () => {
    if (sending.current) return;
    sending.current = true;
    setBusy(true);
    const unlocked = await unlockItem(itemId);
    sending.current = false;
    setBusy(false);
    if (unlocked.ok) {
      onUnlocked();
      toast(t('unlockedToast'));
    } else {
      toast(errorMessage(unlocked.failure, t));
    }
    // Also after a failure: the unlock may have gone through and only its answer got lost.
    reload();
    reloadAccount();
  };

  switch (offer.kind) {
    case 'guest':
      return (
        <>
          <Button
            label={t('unlock')}
            icon="lock"
            tone="soft"
            onPress={() => {
              toast(t('loginToUnlock'));
              router.push(loginHref('/welcome', itemId));
            }}
            testID="unlock"
          />
          <Text style={styles.note}>{texts.guest}</Text>
        </>
      );
    case 'account':
      return offer.load === 'failed' ? <AccountFailed /> : <Button label={t('unlock')} tone="soft" busy onPress={() => {}} />;
    case 'opening':
      return <Button label={t('unlock')} tone="soft" busy onPress={() => {}} />;
    case 'free':
      return confirming ? (
        <View style={styles.confirm} testID="unlock-confirm">
          <Text weight="bold" style={styles.confirmTitle} accessibilityRole="header">
            {t('useOn').replace('{title}', () => title)}
          </Text>
          <Text style={styles.confirmText}>{texts.free}</Text>
          <Button label={texts.confirm} busy={busy} onPress={unlock} testID="unlock-yes" />
          <Button label={t('cancel')} tone="light" disabled={busy} onPress={() => setConfirming(false)} testID="unlock-no" />
        </View>
      ) : (
        <>
          <Button label={texts.useFree} icon="lock" tone="soft" onPress={() => setConfirming(true)} testID="unlock" />
          <Text style={styles.note}>{texts.free}</Text>
          <Text style={styles.note}>{texts.invite}</Text>
        </>
      );
    case 'used': {
      const withdrawn = feed.status === 'ready' && feed.freshness === 'fresh' && !feed.items.some((i) => i.id === offer.itemId);
      const code = auth.account?.inviteCode;
      return (
        <>
          <Button label={texts.copyLink} icon="copy" tone="soft" onPress={() => code && copyText(inviteUrl(code), texts.copied)} testID="copy-invite" />
          <Text style={styles.note}>
            {texts.used} {withdrawn ? texts.usedWithdrawn : <InlineLink onPress={() => router.push(`/t/${offer.itemId}`)} testID="used-item">{texts.usedLink}</InlineLink>}
          </Text>
          <Text style={styles.note}>{texts.invite}</Text>
        </>
      );
    }
  }
}

function LicenseNotice({ id }: { id: string }) {
  const { site, locale } = useT();
  const exception = licenseException(id);
  if (!exception) return null;
  return (
    <View style={styles.license} testID="license">
      <Text weight="bold" style={styles.confirmTitle} accessibilityRole="header">
        {site.license.title}
      </Text>
      <Text weight="semibold" style={styles.confirmText}>
        {bilingualRestriction(exception)}
      </Text>
      <Text style={styles.confirmText}>
        <InlineLink onPress={() => openPage(exception.sourceUrl)}>{creditLine(exception)}</InlineLink>
      </Text>
      <Text style={styles.confirmText}>{site.license.body}</Text>
      <Text style={styles.confirmText}>
        <InlineLink onPress={() => openPage(sitePage('/terms', locale, 'license-exceptions'))}>{site.license.terms}</InlineLink>
      </Text>
    </View>
  );
}

function PromptBox({ prompt }: { prompt: string }) {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const long = prompt.length > 600;
  return (
    <>
      <View style={styles.sec}>
        <Text weight="bold" style={styles.secTitle}>
          {t('prompt')}
        </Text>
        {long ? (
          <Pressable onPress={() => setOpen((o) => !o)} accessibilityRole="button">
            <Text weight="semibold" style={styles.seeAll}>
              {open ? t('showLess') : t('showMore')}
            </Text>
          </Pressable>
        ) : null}
      </View>
      <View style={styles.prompt} testID="prompt-text">
        <Text selectable style={styles.promptText} numberOfLines={open ? undefined : 12}>
          {prompt}
        </Text>
      </View>
    </>
  );
}

function Row({ icon, text }: { icon: Parameters<typeof Icon>[0]['name']; text: string }) {
  return (
    <View style={styles.row}>
      <Icon name={icon} tint={color.sub} />
      <Text style={styles.rowText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.bg },
  heart: { position: 'absolute', right: 20 },
  note: { fontSize: 13.5, lineHeight: 19.5, color: color.sub, textAlign: 'center' },
  confirm: { gap: 10, padding: 16, borderRadius: 22, borderWidth: 1, borderColor: color.line, backgroundColor: '#fff' },
  confirmTitle: { fontSize: 17, lineHeight: 23 },
  confirmText: { fontSize: 14.5, lineHeight: 21.5, color: color.body },
  license: { gap: 6, padding: 16, borderRadius: 22, borderWidth: 1, borderColor: '#f0d9a8', backgroundColor: '#fff9ec' },
  prompt: { backgroundColor: '#fff', borderWidth: 1, borderColor: color.line, borderRadius: 18, paddingVertical: 14, paddingHorizontal: 16 },
  promptText: { fontSize: 14, lineHeight: 21.7, color: color.body },
  back: { position: 'absolute', left: 20, width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  hero: { paddingHorizontal: 26, paddingBottom: 10, backgroundImage: `linear-gradient(180deg, ${color.accentSoft}, ${color.bg})` },
  tilt: { transform: [{ rotate: '-2.5deg' }], borderRadius: 26, borderWidth: 4, borderColor: '#fff', backgroundColor: '#ddd' },
  stamp: { position: 'absolute', left: 10, bottom: 10, flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 36, paddingLeft: 8, paddingRight: 14, borderRadius: radius.pill, backgroundColor: '#fff', transform: [{ rotate: '-3deg' }], boxShadow: '0 4px 12px rgba(0,0,0,0.12)' },
  stampIcon: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center', backgroundColor: color.accent },
  body: { paddingTop: 18, paddingHorizontal: 22, gap: 14 },
  title: { fontSize: 28, letterSpacing: -0.84, lineHeight: 32 },
  rows: { gap: 12, marginTop: 2, marginBottom: 6 },
  row: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  rowText: { flex: 1, fontSize: 15.5, lineHeight: 21.7, color: color.ink2 },
  primary: { minHeight: 54, paddingVertical: 10, paddingHorizontal: 20, borderRadius: radius.pill, backgroundColor: color.ink, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  primaryText: { flexShrink: 1, color: '#fff', fontSize: 16, textAlign: 'center' },
  desc: { fontSize: 15, lineHeight: 24, color: color.body },
  sec: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 14 },
  secTitle: { fontSize: 19, letterSpacing: -0.38 },
  seeAll: { color: color.accent, fontSize: 15 },
  hscroll: { marginHorizontal: -22 },
  hscrollContent: { gap: 12, paddingHorizontal: 22, paddingVertical: 4 },
  mini: { width: 200, gap: 6 },
  miniTitle: { fontSize: 14, lineHeight: 18.2 },
});

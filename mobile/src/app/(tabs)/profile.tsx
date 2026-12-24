import { siteConfig } from '@site/site-config';
import Constants from 'expo-constants';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ActivityIndicator, Pressable, RefreshControl, ScrollView, StyleSheet, View, type ScrollViewInstance } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { AccountFailed } from '@/components/account-failed';
import { patchAccount, refreshAccount, refreshAccountIfStale, signOut, useAuth, welcomed } from '@/components/auth';
import { errorMessage } from '@/components/errors';
import { Button, ErrorText, Field, LinkButton } from '@/components/form';
import { Icon } from '@/components/icon';
import { useT } from '@/components/locale';
import { PageHead } from '@/components/page-head';
import { turnOffPush, turnOnPush, useAlertsOn } from '@/components/push';
import { savedStore } from '@/components/saved';
import { copyText } from '@/components/share';
import { openPage } from '@/components/site-link';
import { Text } from '@/components/text';
import { toast } from '@/components/toast';
import { deleteAccount, inviteUrl, sitePage, updateAccount, type Account } from '@/lib/api';
import { validPassword } from '@/lib/forms';
import { formatLongDate, type Locale, type MessageKey } from '@/lib/i18n';
import { color, radius } from '@/theme';

const LANGS: { value: Locale; label: string }[] = [
  { value: 'en', label: 'EN' },
  { value: 'zh', label: '中文' },
];

/** The V logo's gradient, drawn with SVG so it renders the same on iOS and the web. */
const AVATAR_BG =
  '<svg viewBox="0 0 58 58" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="av" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7cc4ff"/><stop offset=".5" stop-color="#b18cff"/><stop offset="1" stop-color="#ff8fb1"/></linearGradient></defs><circle cx="29" cy="29" r="29" fill="url(#av)"/></svg>';

export default function ProfileScreen() {
  const { t, site, locale } = useT();
  const links = [
    { label: t('aboutDv'), url: sitePage('/explore', locale) },
    { label: site.privacy.title, url: sitePage('/privacy', locale) },
    { label: site.terms.title, url: sitePage('/terms', locale) },
    // Hidden when the website has no invite configured, same rule as the website footer.
    ...(siteConfig.discordInvite ? [{ label: t('discord'), url: siteConfig.discordInvite }] : []),
  ];
  const auth = useAuth();
  const { session, account } = auth;
  const scroll = useRef<ScrollViewInstance>(null);
  const [pulling, setPulling] = useState(false);
  useFocusEffect(useCallback(() => refreshAccountIfStale(), []));
  const pull = async () => {
    setPulling(true);
    const asked = await refreshAccount();
    setPulling(false);
    if (asked && !asked.ok) toast(errorMessage(asked.failure, t));
  };
  return (
    <View style={styles.screen}>
      <PageHead title={t('profile')} />
      <ScrollView ref={scroll} contentContainerStyle={{ paddingBottom: 140 }} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets refreshControl={session ? <RefreshControl refreshing={pulling} onRefresh={pull} tintColor={color.accent} /> : undefined}>
        {!auth.session ? <GuestCard /> : auth.account ? <MemberCard account={auth.account} /> : <NoAccountYet failed={auth.load === 'failed'} />}
        {session && account ? <MemberGroups account={account} /> : null}
        <Group label="settings">
          {session && account && !account.isAdmin ? <PasswordRow account={account} /> : null}
          {session && account ? <EmailsRow account={account} /> : null}
          <AlertsRow />
          <LanguageRow />
        </Group>
        <Group label="about">
          {links.map((link) => (
            <Pressable key={link.url} style={[styles.item, { flexWrap: 'nowrap' }]} accessibilityRole="link" onPress={() => openPage(link.url)}>
              <Text style={styles.itemText}>{link.label}</Text>
              <Icon name="external" size={16} tint={color.sub} />
            </Pressable>
          ))}
          <View style={styles.item}>
            <Text style={styles.itemText}>{t('version')}</Text>
            <Text style={styles.value}>{Constants.expoConfig?.version ?? ''}</Text>
          </View>
        </Group>
        {session ? <AccountGroup canDelete={!account?.isAdmin} onConfirmShown={() => scroll.current?.scrollToEnd()} /> : null}
      </ScrollView>
    </View>
  );
}

function Group({ label, children }: { label: MessageKey; children: ReactNode }) {
  const { t } = useT();
  return (
    <>
      <Text style={styles.groupLabel}>{t(label)}</Text>
      <View style={styles.group}>{children}</View>
    </>
  );
}

function NoAccountYet({ failed }: { failed: boolean }) {
  if (!failed) return <ActivityIndicator color={color.accent} style={{ marginTop: 30 }} />;
  return (
    <View style={styles.card}>
      <AccountFailed />
    </View>
  );
}

function GuestCard() {
  const { t } = useT();
  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={[styles.avatar, { backgroundColor: '#e9e8e4' }]}>
          <Icon name="user" size={24} tint="#8b8b92" />
        </View>
        <View style={{ flex: 1 }}>
          <Text weight="semibold" style={styles.name}>
            {t('guest')}
          </Text>
          <Text style={styles.since}>{t('browsingGuest')}</Text>
        </View>
      </View>
      <View style={{ gap: 10 }}>
        <Button label={t('signUp')} onPress={() => router.push('/signup')} />
        <Button label={t('logIn')} tone="light" onPress={() => router.push('/login')} />
      </View>
    </View>
  );
}

function MemberCard({ account }: { account: Account }) {
  const { t, locale } = useT();
  const saved = savedStore.useValue().length;
  return (
    <View style={styles.card} testID="member-card">
      <View style={styles.top}>
        <View style={styles.avatar} aria-hidden>
          <SvgXml xml={AVATAR_BG} width={58} height={58} style={StyleSheet.absoluteFill} />
          {/* eslint-disable-next-line no-restricted-syntax -- a decoration in a round picture of a fixed size, not read out; the email is next to it */}
          <Text weight="bold" allowFontScaling={false} style={styles.initial} testID="avatar-initial">
            {account.email.trim().charAt(0).toUpperCase()}
          </Text>
        </View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text weight="semibold" style={styles.name} testID="member-email">
            {account.email}
          </Text>
          {account.createdAt ? (
            <Text style={styles.since}>
              {t('memberSince')} {formatLongDate(account.createdAt, locale)}
            </Text>
          ) : null}
        </View>
      </View>
      <View style={styles.stats}>
        <Pressable style={styles.stat} onPress={() => router.navigate('/saved')} accessibilityRole="button" testID="stat-saved">
          <Text weight="bold" style={styles.statNum}>
            {saved}
          </Text>
          <Text style={styles.statLabel}>{t('saved')}</Text>
        </Pressable>
        <View style={styles.stat} testID="stat-unlocked">
          <Text weight="bold" style={styles.statNum}>
            {account.unlockedAll ? t('all') : account.freeItemId ? 1 : 0}
          </Text>
          <Text style={styles.statLabel}>{t('unlocked')}</Text>
        </View>
        <View style={styles.stat} testID="stat-free">
          <Text weight="bold" style={styles.statNum}>
            {account.unlockedAll ? '–' : account.freeItemId ? 0 : 1}
          </Text>
          <Text style={styles.statLabel}>{t('freeLeft')}</Text>
        </View>
      </View>
    </View>
  );
}

function MemberGroups({ account }: { account: Account }) {
  const { t } = useT();
  const url = inviteUrl(account.inviteCode);
  const done = account.unlockedAll;
  return (
    <Group label="inviteUnlock">
      <Pressable style={styles.item} onPress={() => copyText(url, t('copied'))} accessibilityRole="button" testID="copy-invite">
        <Text style={styles.itemText}>{t('inviteLink')}</Text>
        <View style={styles.valueRow}>
          <Text style={styles.value}>?ref={account.inviteCode}</Text>
          <Icon name="copy" size={18} tint={color.sub} />
        </View>
      </Pressable>
      <View style={[styles.item, styles.itemStacked, { gap: 4 }]}>
        <Text style={styles.itemText}>{t('invites')}</Text>
        <Text style={styles.hint}>{account.isAdmin ? t('adminAll') : done ? t('invitesDone') : t('invitesNeeded')}</Text>
        <View style={styles.progress}>
          <View style={[styles.progressFill, { width: done ? '100%' : `${Math.min(account.invited, 1) * 100}%` }]} />
        </View>
      </View>
    </Group>
  );
}

function PasswordRow({ account }: { account: Account }) {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const save = async () => {
    setBusy(true);
    setError(null);
    const saved = await updateAccount({ password });
    setBusy(false);
    if (!saved.ok) return setError(errorMessage(saved.failure, t));
    patchAccount({ hasPassword: true });
    setOpen(false);
    setPassword('');
    toast(t('passwordSaved'));
  };
  return (
    <View style={[styles.item, open && styles.itemStacked]}>
      <Pressable style={styles.rowPress} onPress={() => setOpen((o) => !o)} accessibilityRole="button" aria-expanded={open} testID="set-password">
        <Text style={styles.itemText}>{t(account.hasPassword ? 'changePassword' : 'setPassword')}</Text>
        <Icon name="chev" size={18} tint={color.sub} />
      </Pressable>
      {open ? (
        <View style={{ gap: 10, marginTop: 6 }}>
          <Field value={password} onChangeText={setPassword} secure placeholder={t('newPassword')} autoComplete="new-password" textContentType="newPassword" accessibilityLabel={t('newPassword')} testID="new-password" />
          <ErrorText message={error} />
          <Button label={t('savePassword')} onPress={save} disabled={!validPassword(password)} busy={busy} testID="save-password" />
        </View>
      ) : null}
    </View>
  );
}

function EmailsRow({ account }: { account: Account }) {
  const { t } = useT();
  const set = async (marketing: boolean) => {
    if (marketing === account.marketing) return;
    patchAccount({ marketing });
    const saved = await updateAccount({ marketing });
    // Said again, so an account answer from before the change cannot put the old choice back.
    if (saved.ok) return patchAccount({ marketing });
    patchAccount({ marketing: !marketing });
    toast(errorMessage(saved.failure, t));
  };
  return (
    <View style={styles.item}>
      <Text style={styles.itemText}>{t('templateEmails')}</Text>
      <Segmented label={t('templateEmails')} value={account.marketing} options={[{ value: true, label: t('on') }, { value: false, label: t('off') }]} onChange={set} testID="emails" />
    </View>
  );
}

function AlertsRow() {
  const { t } = useT();
  const on = useAlertsOn();
  const set = async (next: boolean) => {
    if (next === on) return;
    if (!next) return turnOffPush();
    const result = await turnOnPush(t);
    if (result && result !== 'pushOn') toast(t(result));
  };
  return (
    <View style={styles.item}>
      <Text style={styles.itemText}>{t('pushAlerts')}</Text>
      <Segmented label={t('pushAlerts')} value={on} options={[{ value: true, label: t('on') }, { value: false, label: t('off') }]} onChange={set} testID="push-alerts" />
    </View>
  );
}

function LanguageRow() {
  const { t, locale, setLocale } = useT();
  return (
    <View style={styles.item}>
      <Text style={styles.itemText}>{t('language')}</Text>
      <Segmented label={t('language')} value={locale} options={LANGS} onChange={setLocale} testID="lang" />
    </View>
  );
}

function Segmented<T extends string | boolean>({ label, value, options, onChange, testID }: { label: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void; testID?: string }) {
  return (
    <View style={styles.seg} accessibilityRole="radiogroup" accessibilityLabel={label} testID={testID}>
      {options.map((o) => {
        const on = value === o.value;
        return (
          <Pressable key={String(o.value)} style={[styles.segBtn, on && styles.segOn]} accessibilityRole="radio" aria-checked={on} onPress={() => onChange(o.value)}>
            <Text weight="semibold" style={[styles.segText, on && { color: color.ink }]}>
              {o.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function AccountGroup({ canDelete, onConfirmShown }: { canDelete: boolean; onConfirmShown: () => void }) {
  const { t } = useT();
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  // The confirmation opens at the very bottom, under the floating tab bar; bring it into view.
  useEffect(() => {
    if (confirm) onConfirmShown();
  }, [confirm, onConfirmShown]);
  const remove = async () => {
    setBusy(true);
    const deleted = await deleteAccount();
    if (!deleted.ok) {
      toast(errorMessage(deleted.failure, t));
      setBusy(false);
      return;
    }
    signOut();
    welcomed.set(false);
    toast(t('accountDeleted'));
    router.replace('/welcome');
  };
  return (
    <Group label="account">
      <Pressable
        style={styles.item}
        onPress={() => {
          signOut();
          toast(t('loggedOut'));
        }}
        accessibilityRole="button"
        testID="logout">
        <Text style={styles.itemText}>{t('logOut')}</Text>
      </Pressable>
      {canDelete ? (
        <Pressable style={styles.item} onPress={() => setConfirm((c) => !c)} accessibilityRole="button" aria-expanded={confirm} testID="delete">
          <Text style={[styles.itemText, { color: color.danger }]}>{t('deleteAccount')}</Text>
        </Pressable>
      ) : null}
      {confirm ? (
        <View style={styles.confirm}>
          <Text style={styles.confirmText}>{t('deleteWarn')}</Text>
          <Button label={t('deleteConfirm')} tone="danger" onPress={remove} busy={busy} style={{ minHeight: 44 }} testID="delete-yes" />
          <LinkButton label={t('cancel')} onPress={() => setConfirm(false)} />
        </View>
      ) : null}
    </Group>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.bg },
  card: { marginTop: 12, marginHorizontal: 20, padding: 18, borderRadius: 24, borderWidth: 1, borderColor: color.line, gap: 16, backgroundColor: '#f6f3ff', backgroundImage: 'linear-gradient(135deg, #f1ecff, #ffffff 60%)' },
  top: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatar: { width: 58, height: 58, borderRadius: 29, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  initial: { fontSize: 24, color: '#121212' },
  name: { fontSize: 16.5 },
  since: { fontSize: 13.5, color: color.sub, marginTop: 2 },
  stats: { flexDirection: 'row', gap: 8 },
  stat: { flex: 1, backgroundColor: '#fff', borderWidth: 1, borderColor: color.line, borderRadius: 16, paddingVertical: 10, paddingHorizontal: 6, alignItems: 'center' },
  statNum: { fontSize: 20, letterSpacing: -0.4, fontVariant: ['tabular-nums'] },
  statLabel: { maxWidth: '100%', fontSize: 12, color: color.sub, textAlign: 'center' },
  groupLabel: { marginTop: 20, marginHorizontal: 32, fontSize: 12, letterSpacing: 0.7, textTransform: 'uppercase', color: color.sub },
  group: { marginTop: 8, marginHorizontal: 20, backgroundColor: color.card, borderWidth: 1, borderColor: color.line, borderRadius: 22, overflow: 'hidden' },
  item: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingVertical: 15, paddingHorizontal: 16, minHeight: 52, borderTopWidth: 1, borderTopColor: color.line, marginTop: -1 },
  rowPress: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flex: 1, alignSelf: 'stretch' },
  itemStacked: { flexDirection: 'column', flexWrap: 'nowrap', alignItems: 'stretch' },
  itemText: { flexShrink: 1, fontSize: 15.5 },
  value: { flexShrink: 1, minWidth: 0, fontSize: 14.5, color: color.sub },
  valueRow: { flexShrink: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  hint: { fontSize: 13.5, color: color.sub, lineHeight: 19.5 },
  progress: { height: 8, borderRadius: 4, backgroundColor: '#eeeeec', overflow: 'hidden', marginTop: 6 },
  progressFill: { height: '100%', borderRadius: 4, backgroundColor: color.accent },
  seg: { flexDirection: 'row', backgroundColor: '#efefed', borderRadius: radius.pill, padding: 3 },
  segBtn: { paddingVertical: 5, paddingHorizontal: 12, borderRadius: radius.pill },
  segOn: { backgroundColor: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
  segText: { fontSize: 13, color: color.sub },
  confirm: { paddingVertical: 14, paddingHorizontal: 16, borderTopWidth: 1, borderTopColor: color.line, backgroundColor: '#fff5f5', gap: 10 },
  confirmText: { fontSize: 14, lineHeight: 21, color: '#7a2a2d' },
});

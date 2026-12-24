import { Redirect, router, Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { leaveLogin, useLoginItem } from '@/components/after-login';
import { emailCode, signIn, signupDraft } from '@/components/auth';
import { errorMessage } from '@/components/errors';
import { Button, ErrorText, Hint, LinkButton } from '@/components/form';
import { FormScreen, goBackOr } from '@/components/form-screen';
import { useT } from '@/components/locale';
import { InlineLink, openPage } from '@/components/site-link';
import { Text } from '@/components/text';
import { toast } from '@/components/toast';
import { sitePage, verifyCode } from '@/lib/api';
import { CODE_LENGTH, cleanCode } from '@/lib/forms';
import { color, font } from '@/theme';

/** Code screen for both sign-up (the draft carries a password) and code login (email only). */
export default function VerifyScreen() {
  const { t, site, locale } = useT();
  const item = useLoginItem();
  const draft = signupDraft.get();
  const [code, setCode] = useState('');
  const [left, setLeft] = useState(draft?.ready.resendInS ?? 0);
  /** Set while a code that was sent earlier still works. */
  const [earlier, setEarlier] = useState(draft?.ready.earlier ?? null);
  const [exists, setExists] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (left <= 0) return;
    const timer = setTimeout(() => setLeft((n) => n - 1), 1000);
    return () => clearTimeout(timer);
  }, [left]);

  useEffect(() => {
    if (!earlier) return;
    const timer = setTimeout(() => setEarlier(null), earlier.usableForMs);
    return () => clearTimeout(timer);
  }, [earlier]);

  if (exists) return <AccountExists onContinue={() => leaveLogin(item)} />;
  // A reload on the web loses the in-memory draft; start over rather than show an empty email.
  if (!draft) return <Redirect href="/welcome" />;
  const isSignup = draft.password !== undefined;

  const submit = async (value = code) => {
    if (value.length !== CODE_LENGTH || busy) return;
    setBusy(true);
    setError(null);
    const res = await verifyCode({ email: draft.email, code: value, invite: draft.invite, marketing: draft.marketing, password: draft.password });
    if (!res.ok) {
      if (emailCode.answered(draft.email, res.failure)) setEarlier(null);
      setError(errorMessage(res.failure, t));
      setBusy(false);
      return;
    }
    emailCode.used();
    signupDraft.set(null);
    signIn(res.data);
    if (isSignup && !res.data.isNew) setExists(true);
    else leaveLogin(item, isSignup);
  };

  const resend = async () => {
    const asked = await emailCode.request(draft.email, { signup: isSignup ? { invite: draft.invite } : undefined, fresh: true });
    if (!asked.enterCode) return setError(errorMessage(asked.failure, t));
    if (asked.failure) return setError(errorMessage(asked.failure, t));
    setEarlier(null);
    setLeft(asked.ready.resendInS);
    toast(t('codeSentAgain'));
  };

  return (
    <FormScreen back="back" title={t('checkEmail')} logo={false}>
      <Hint style={{ textAlign: 'center' }}>
        {earlier ? (
          site.login.codeReuse(draft.email)
        ) : (
          <>
            {t('codeSentTo')}{' '}
            <Text weight="semibold" style={{ color: color.ink }}>
              {draft.email}
            </Text>
          </>
        )}
      </Hint>
      <View style={styles.code}>
        {Array.from({ length: CODE_LENGTH }, (_, k) => (
          <View key={k} style={[styles.digit, k === code.length && styles.digitOn]}>
            <Text weight="semibold" style={styles.digitText}>
              {code[k] ?? ''}
            </Text>
          </View>
        ))}
        {/* One real input over the six boxes keeps paste and iOS code autofill working. */}
        <TextInput
          value={code}
          onChangeText={(v) => {
            const next = cleanCode(v);
            setCode(next);
            if (next.length === CODE_LENGTH) submit(next);
          }}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          autoComplete="one-time-code"
          maxLength={CODE_LENGTH}
          autoFocus
          caretHidden
          accessibilityLabel={t('codeDigits')}
          testID="code-input"
          style={styles.hiddenInput}
        />
      </View>
      {isSignup ? null : (
        <Hint style={{ textAlign: 'center' }}>
          {site.login.codeCreatesAccount}
          {locale === 'zh' ? '' : ' '}
          {site.login.agree} <InlineLink onPress={() => openPage(sitePage('/privacy', locale))}>{site.login.privacy}</InlineLink>
          {site.login.and}
          <InlineLink onPress={() => openPage(sitePage('/terms', locale))}>{site.login.terms}</InlineLink>
          {locale === 'zh' ? '。' : '.'}
        </Hint>
      )}
      <ErrorText message={error} />
      <Button label={t('verifyContinue')} onPress={() => submit()} disabled={code.length !== CODE_LENGTH} busy={busy} style={{ marginTop: 6 }} testID="v-go" />
      <View style={styles.row}>
        <LinkButton label={left > 0 ? t('resendIn').replace('{n}', String(left)) : t('resendCode')} onPress={resend} disabled={left > 0} tint={color.accent} />
      </View>
      <View style={styles.row}>
        <Text style={styles.sub}>{t('wrongEmail')} </Text>
        <LinkButton label={t('changeIt')} onPress={() => goBackOr(isSignup ? '/signup' : '/welcome')} tint={color.accent} />
      </View>
    </FormScreen>
  );
}

/** Signing up with an address that has an account: already logged in, and nothing typed on the form was used. */
function AccountExists({ onContinue }: { onContinue: () => void }) {
  const { t, site } = useT();
  const toProfile = () => {
    if (router.canDismiss()) router.dismissAll();
    router.replace('/profile');
  };
  return (
    <ScrollView style={{ backgroundColor: color.bg }} contentContainerStyle={styles.exists} keyboardShouldPersistTaps="handled" testID="account-exists">
      {/* Behind this is the filled-in form, which has nothing left to do. */}
      <Stack.Screen options={{ gestureEnabled: false }} />
      <Text weight="bold" style={styles.existsTitle} accessibilityRole="header">
        {site.login.existsTitle}
      </Text>
      <Text style={styles.existsText}>{site.login.existsPasswordKept}</Text>
      <Text style={styles.existsText}>
        {site.login.existsSetPassword}
        <InlineLink onPress={toProfile} testID="exists-profile">
          {t('existsProfile')}
        </InlineLink>
      </Text>
      <Text style={[styles.existsText, { color: color.sub }]}>{site.login.existsIgnored}</Text>
      <Button label={site.login.existsContinue} onPress={onContinue} style={{ marginTop: 12 }} testID="exists-continue" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  exists: { flexGrow: 1, justifyContent: 'center', gap: 12, padding: 24 },
  existsTitle: { fontSize: 28, letterSpacing: -0.84, lineHeight: 34 },
  existsText: { fontSize: 16, lineHeight: 24, color: color.body },
  code: { flexDirection: 'row', gap: 8, marginTop: 8, marginBottom: 10 },
  digit: { flex: 1, minHeight: 58, borderRadius: 16, borderWidth: 1, borderColor: color.line, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  digitOn: { borderColor: color.accent },
  digitText: { fontSize: 22 },
  hiddenInput: { ...StyleSheet.absoluteFill, opacity: 0.02, color: 'transparent', backgroundColor: 'transparent', borderWidth: 0, fontFamily: font.regular },
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', marginTop: 6 },
  sub: { fontSize: 14, color: color.sub },
});

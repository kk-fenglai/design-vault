import { inviteFrom } from '@site/invite';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { loginHref, useLoginItem } from '@/components/after-login';
import { emailCode, signupDraft } from '@/components/auth';
import { Button, ErrorText, Field, Hint, Label } from '@/components/form';
import { FormScreen } from '@/components/form-screen';
import { Icon } from '@/components/icon';
import { useT } from '@/components/locale';
import { InlineLink, openPage } from '@/components/site-link';
import { Text } from '@/components/text';
import { errorMessage } from '@/components/errors';
import { sitePage } from '@/lib/api';
import { PASSWORD_MAX, passwordStrength, validEmail, validPassword } from '@/lib/forms';
import { color } from '@/theme';

export default function SignupScreen() {
  const { t, site, locale } = useT();
  const gap = locale === 'zh' ? '' : ' ';
  const item = useLoginItem();
  const prior = signupDraft.get();
  const [email, setEmail] = useState(prior?.email ?? '');
  const [password, setPassword] = useState(prior?.password ?? '');
  const [invite, setInvite] = useState(prior?.invite ?? '');
  const [marketing, setMarketing] = useState(prior?.marketing ?? false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const strength = passwordStrength(password);
  const valid = validEmail(email) && validPassword(password);

  const submit = async () => {
    if (!valid || busy) return;
    setBusy(true);
    setError(null);
    const asked = await emailCode.request(email.trim(), { signup: { invite: invite || undefined } });
    setBusy(false);
    if (!asked.enterCode) return setError(errorMessage(asked.failure, t));
    signupDraft.set({ email: email.trim(), ready: asked.ready, password, invite: invite || undefined, marketing });
    router.push(loginHref('/verify', item));
  };

  return (
    <FormScreen back="close" title={t('createAccount')}>
      <Label>{t('emailAddress')}</Label>
      <Field value={email} onChangeText={setEmail} placeholder="you@studio.com" keyboardType="email-address" autoComplete="email" textContentType="emailAddress" accessibilityLabel={t('emailAddress')} testID="su-email" />
      <Hint>{t('emailHint')}</Hint>
      <Label>{t('password')}</Label>
      <Field value={password} onChangeText={setPassword} secure maxLength={PASSWORD_MAX} autoComplete="new-password" textContentType="newPassword" accessibilityLabel={t('password')} testID="su-pass" />
      <Hint>{t('passwordHint')}</Hint>
      <View style={styles.meter} aria-hidden testID="su-meter">
        {[1, 2, 3, 4].map((n) => (
          <View key={n} style={[styles.seg, n <= strength && styles.segOn]} />
        ))}
      </View>
      <Label>
        {t('inviteCode')} <Text style={styles.optional}>{t('optional')}</Text>
      </Label>
      <Field value={invite} onChangeText={(v) => setInvite(inviteFrom(v))} placeholder="K7Q2M9XD" autoCapitalize="characters" accessibilityLabel={t('inviteCode')} testID="su-invite" />
      <Pressable style={styles.check} onPress={() => setMarketing((m) => !m)} accessibilityRole="checkbox" aria-checked={marketing} testID="su-mail">
        <View style={[styles.box, marketing && styles.boxOn]}>{marketing ? <Icon name="check" size={16} tint="#fff" strokeWidth={2.6} /> : null}</View>
        <Text style={styles.checkText}>{t('marketingOptIn')}</Text>
      </Pressable>
      <ErrorText message={error} />
      <Button label={t('sendCode')} onPress={submit} disabled={!valid} busy={busy} style={{ marginTop: 18 }} testID="su-go" />
      <Text style={styles.terms}>
        {t('agreePrefix')}
        {gap}
        <InlineLink onPress={() => openPage(sitePage('/terms', locale))}>{site.login.terms}</InlineLink>
        {gap}
        {t('and')}
        {gap}
        <InlineLink onPress={() => openPage(sitePage('/privacy', locale))}>{site.login.privacy}</InlineLink>
        {locale === 'zh' ? '。' : '.'}
      </Text>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  meter: { flexDirection: 'row', gap: 6, marginTop: 6 },
  seg: { flex: 1, height: 4, borderRadius: 2, backgroundColor: '#e5e5e3' },
  segOn: { backgroundColor: color.accent },
  optional: { fontSize: 13.5, color: color.sub },
  check: { flexDirection: 'row', gap: 10, alignItems: 'flex-start', marginTop: 14 },
  box: { width: 22, height: 22, borderRadius: 6, borderWidth: 1.5, borderColor: '#c9c9cd', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  boxOn: { backgroundColor: color.accent, borderColor: color.accent },
  checkText: { flex: 1, fontSize: 14.5, lineHeight: 20 },
  terms: { marginTop: 12, fontSize: 13.5, color: color.sub, textAlign: 'center', lineHeight: 20 },
});

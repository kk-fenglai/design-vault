import { router } from 'expo-router';
import { useState } from 'react';

import { leaveLogin, loginHref, useLoginItem } from '@/components/after-login';
import { emailCode, signIn, signupDraft } from '@/components/auth';
import { errorMessage } from '@/components/errors';
import { Button, ErrorText, Field, Label, LinkButton } from '@/components/form';
import { FormScreen } from '@/components/form-screen';
import { useT } from '@/components/locale';
import { passwordLogin } from '@/lib/api';
import { validEmail } from '@/lib/forms';

export default function LoginScreen() {
  const { t } = useT();
  const item = useLoginItem();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState<'password' | 'code' | null>(null);
  const [error, setError] = useState<string | null>(null);

  const login = async () => {
    if (!validEmail(email) || !password || busy) return;
    setBusy('password');
    setError(null);
    const res = await passwordLogin(email.trim(), password);
    if (!res.ok) {
      setError(errorMessage(res.failure, t));
      setBusy(null);
      return;
    }
    signIn(res.data);
    leaveLogin(item);
  };

  const codeLogin = async () => {
    if (!validEmail(email)) return setError(t('enterEmailFirst'));
    setBusy('code');
    setError(null);
    const asked = await emailCode.request(email.trim());
    setBusy(null);
    if (!asked.enterCode) return setError(errorMessage(asked.failure, t));
    signupDraft.set({ email: email.trim(), ready: asked.ready });
    router.push(loginHref('/verify', item));
  };

  return (
    <FormScreen back="close" title={t('welcomeBack')}>
      <Label>{t('emailAddress')}</Label>
      <Field value={email} onChangeText={setEmail} keyboardType="email-address" autoComplete="email" textContentType="emailAddress" accessibilityLabel={t('emailAddress')} testID="li-email" />
      <Label>{t('password')}</Label>
      <Field value={password} onChangeText={setPassword} secure autoComplete="current-password" textContentType="password" onSubmitEditing={login} accessibilityLabel={t('password')} testID="li-pass" />
      <ErrorText message={error} />
      <Button label={t('logIn')} onPress={login} disabled={!validEmail(email) || !password} busy={busy === 'password'} style={{ marginTop: 18 }} testID="li-go" />
      <LinkButton label={t('forgotPassword')} onPress={codeLogin} disabled={busy !== null} />
    </FormScreen>
  );
}

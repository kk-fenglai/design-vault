import { Redirect, router } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { emailCode, signIn, signupDraft } from '@/components/auth';
import { errorMessage } from '@/components/errors';
import { Button, ErrorText, Hint, LinkButton } from '@/components/form';
import { FormScreen, goBackOr } from '@/components/form-screen';
import { useT } from '@/components/locale';
import { Text } from '@/components/text';
import { toast } from '@/components/toast';
import { verifyCode } from '@/lib/api';
import { CODE_LENGTH, cleanCode } from '@/lib/forms';
import { color, font } from '@/theme';

const RESEND_AFTER = 60;

/** Code screen for both sign-up (the draft carries a password) and code login (email only). */
export default function VerifyScreen() {
  const { t } = useT();
  const draft = signupDraft.get();
  const [code, setCode] = useState('');
  const [left, setLeft] = useState(RESEND_AFTER);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (left <= 0) return;
    const timer = setTimeout(() => setLeft((n) => n - 1), 1000);
    return () => clearTimeout(timer);
  }, [left]);

  // A reload on the web loses the in-memory draft; start over rather than show an empty email.
  if (!draft) return <Redirect href="/welcome" />;
  const isSignup = draft.password !== undefined;

  const submit = async (value = code) => {
    if (value.length !== CODE_LENGTH || busy) return;
    setBusy(true);
    setError(null);
    const res = await verifyCode({ email: draft.email, code: value, invite: draft.invite, marketing: draft.marketing, password: draft.password });
    if (!res.ok) {
      emailCode.answered(draft.email, res.failure);
      setError(errorMessage(res.failure, t));
      setBusy(false);
      return;
    }
    signupDraft.set(null);
    signIn(res.data);
    if (router.canDismiss()) router.dismissAll();
    router.replace(isSignup && res.data.isNew ? '/onboarding' : '/');
  };

  const resend = async () => {
    const { failure } = await emailCode.request(draft.email);
    if (failure) return setError(errorMessage(failure, t));
    setLeft(RESEND_AFTER);
    toast(t('codeSentAgain'));
  };

  return (
    <FormScreen back="back" title={t('checkEmail')} logo={false}>
      <Hint style={{ textAlign: 'center' }}>
        {t('codeSentTo')}{' '}
        <Text weight="semibold" style={{ color: color.ink }}>
          {draft.email}
        </Text>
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

const styles = StyleSheet.create({
  code: { flexDirection: 'row', gap: 8, marginTop: 8, marginBottom: 10 },
  digit: { flex: 1, height: 58, borderRadius: 16, borderWidth: 1, borderColor: color.line, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  digitOn: { borderColor: color.accent },
  digitText: { fontSize: 22 },
  hiddenInput: { ...StyleSheet.absoluteFill, opacity: 0.02, color: 'transparent', backgroundColor: 'transparent', borderWidth: 0, fontFamily: font.regular },
  row: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 6 },
  sub: { fontSize: 14, color: color.sub },
});

import { useState, type ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, TextInput, View, type TextInputProps, type ViewStyle } from 'react-native';

import { useAnnounce } from '@/components/announce';
import { Icon, type IconName } from '@/components/icon';
import { useT } from '@/components/locale';
import { Text } from '@/components/text';
import { color, font, radius } from '@/theme';

type Tone = 'dark' | 'light' | 'soft' | 'danger';

export function Button({ label, onPress, tone = 'dark', icon, disabled, busy, style, testID }: { label: string; onPress: () => void; tone?: Tone; icon?: IconName; disabled?: boolean; busy?: boolean; style?: ViewStyle; testID?: string }) {
  const off = disabled || busy;
  const ink = off && !busy ? '#a6a6ac' : TONES[tone].ink;
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      disabled={off}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: off, busy }}
      style={({ pressed }) => [styles.btn, TONES[tone].box, off && !busy && styles.btnOff, pressed && { transform: [{ scale: 0.98 }] }, style]}>
      {busy ? (
        <ActivityIndicator color={ink} />
      ) : (
        <>
          {icon ? <Icon name={icon} size={18} tint={ink} /> : null}
          <Text weight="semibold" style={[styles.btnText, { color: ink }]}>
            {label}
          </Text>
        </>
      )}
    </Pressable>
  );
}

const TONES: Record<Tone, { box: ViewStyle; ink: string }> = {
  dark: { box: { backgroundColor: color.ink }, ink: '#fff' },
  light: { box: { backgroundColor: '#fff', borderWidth: 1, borderColor: color.line }, ink: color.ink },
  soft: { box: { backgroundColor: color.accentSoft }, ink: color.accentInk },
  danger: { box: { backgroundColor: color.danger }, ink: '#fff' },
};

export function LinkButton({ label, onPress, disabled, tint = color.ink }: { label: string; onPress: () => void; disabled?: boolean; tint?: string }) {
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button" hitSlop={8} style={styles.link}>
      <Text weight="semibold" style={[styles.linkText, { color: disabled ? color.sub : tint }]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function Label({ children }: { children: ReactNode }) {
  return (
    <Text weight="semibold" style={styles.label}>
      {children}
    </Text>
  );
}

export function Hint({ children, style }: { children: ReactNode; style?: object }) {
  return <Text style={[styles.hint, style]}>{children}</Text>;
}

export function Field({ secure, ...props }: TextInputProps & { secure?: boolean }) {
  const { t } = useT();
  const [hidden, setHidden] = useState(true);
  return (
    <View style={styles.field}>
      <TextInput placeholderTextColor={color.placeholder} autoCorrect={false} autoCapitalize="none" {...props} secureTextEntry={secure && hidden} style={[styles.input, secure && { paddingRight: 56 }]} />
      {secure ? (
        <Pressable style={styles.eye} onPress={() => setHidden((h) => !h)} accessibilityRole="button" accessibilityLabel={t(hidden ? 'showPassword' : 'hidePassword')}>
          <Icon name={hidden ? 'eye' : 'eyeOff'} tint={color.sub} />
        </Pressable>
      ) : null}
    </View>
  );
}

export function ErrorText({ message }: { message: string | null }) {
  useAnnounce(message);
  return message ? (
    <Text style={styles.error} accessibilityRole="alert">
      {message}
    </Text>
  ) : null;
}

const styles = StyleSheet.create({
  btn: { minHeight: 54, paddingVertical: 10, paddingHorizontal: 20, borderRadius: radius.pill, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, alignSelf: 'stretch' },
  btnOff: { backgroundColor: '#ececea', borderWidth: 0 },
  btnText: { flexShrink: 1, fontSize: 16, textAlign: 'center' },
  link: { alignSelf: 'center', paddingVertical: 6 },
  linkText: { fontSize: 15, textAlign: 'center', textDecorationLine: 'underline', textDecorationColor: color.line },
  label: { fontSize: 15, marginTop: 12 },
  hint: { fontSize: 13.5, color: color.sub, lineHeight: 19.5 },
  field: { justifyContent: 'center' },
  input: { minHeight: 54, borderRadius: radius.pill, borderWidth: 1, borderColor: color.line, backgroundColor: '#fff', paddingHorizontal: 20, fontSize: 16, fontFamily: font.regular, color: color.ink },
  eye: { position: 'absolute', right: 6, width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  error: { marginTop: 10, fontSize: 14, lineHeight: 20, color: color.danger },
});

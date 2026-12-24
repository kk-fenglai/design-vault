import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import { useFonts } from '@expo-google-fonts/inter/useFonts';
import { Stack, type ErrorBoundaryProps } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { AppState } from 'react-native';

import { refreshAccount, refreshAccountIfStale } from '@/components/auth';
import { ItemsProvider } from '@/components/items';
import { LocaleProvider } from '@/components/locale';
import { PushBridge } from '@/components/push';
import { ErrorState } from '@/components/states';
import { ToastHost } from '@/components/toast';
import { color } from '@/theme';

SplashScreen.preventAutoHideAsync();

/** expo-router shows this in place of the whole app when a screen throws while rendering; it sits outside the providers below. */
export function ErrorBoundary({ retry }: ErrorBoundaryProps) {
  return (
    <LocaleProvider>
      <ErrorState message="crashed" onRetry={retry} />
    </LocaleProvider>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({ Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold });
  const ready = loaded || Boolean(error);

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  useEffect(() => {
    refreshAccount();
    // A friend may have signed up while the app was in the background.
    const watch = AppState.addEventListener('change', (state) => {
      if (state === 'active') refreshAccountIfStale();
    });
    return () => watch.remove();
  }, []);

  if (!ready) return null;

  return (
    <LocaleProvider>
      <ItemsProvider>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: color.bg } }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="t/[id]" />
          <Stack.Screen name="preview/[id]" options={{ presentation: 'fullScreenModal', animation: 'slide_from_bottom' }} />
          <Stack.Screen name="welcome" options={({ route }) => ({ animation: 'fade', gestureEnabled: Boolean(route.params && 'item' in route.params) })} />
          <Stack.Screen name="signup" />
          <Stack.Screen name="verify" />
          <Stack.Screen name="login" />
          <Stack.Screen name="onboarding" options={{ gestureEnabled: false }} />
        </Stack>
        <ToastHost />
        <PushBridge />
      </ItemsProvider>
    </LocaleProvider>
  );
}

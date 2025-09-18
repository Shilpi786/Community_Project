import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { AppBackgroundProvider } from '@/components/hooks/app-background';
import { I18nProvider } from '@/components/hooks/i18n';
import { ThemeProviderLocal, useThemeMode } from '@/components/hooks/theme';

function Inner() {
  const { mode } = useThemeMode();

  return (
    <ThemeProvider value={mode === 'dark' ? DarkTheme : DefaultTheme}>
      <I18nProvider>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="result" options={{ headerShown: false }} />
        <Stack.Screen name="history" options={{ headerShown: false }} />
        <Stack.Screen name="help" options={{ headerShown: false }} />
        <Stack.Screen name="settings" options={{ headerShown: false }} />
        <Stack.Screen name="profile" options={{ headerShown: false }} />
        <Stack.Screen name="profile-edit" options={{ headerShown: false }} />
        <Stack.Screen name="feedback" options={{ headerShown: false }} />
      </Stack>
      </I18nProvider>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <ThemeProviderLocal>
      <AppBackgroundProvider>
        <Inner />
      </AppBackgroundProvider>
    </ThemeProviderLocal>
  );
}

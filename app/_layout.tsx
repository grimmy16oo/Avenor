import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { SpaceGrotesk_500Medium, SpaceGrotesk_600SemiBold, SpaceGrotesk_700Bold } from '@expo-google-fonts/space-grotesk';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import '../global.css';
import { colors } from '@/src/theme/tokens';
import { LanguageProvider } from '@/src/context/LanguageContext';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold,
    SpaceGrotesk_500Medium, SpaceGrotesk_600SemiBold, SpaceGrotesk_700Bold,
  });

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <LanguageProvider>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, animation: 'fade_from_bottom', animationDuration: 340, gestureEnabled: true, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="credit-trust" options={{ presentation: 'card', animation: 'ios_from_right' }} />
        <Stack.Screen name="voice-ledger" options={{ presentation: 'card', animation: 'fade_from_bottom' }} />
        <Stack.Screen name="dues-tracker" options={{ presentation: 'card', animation: 'ios_from_right' }} />
        <Stack.Screen name="partner-credit" options={{ presentation: 'card', animation: 'ios_from_right' }} />
        <Stack.Screen name="lender-portal" options={{ presentation: 'card', animation: 'ios_from_right' }} />
      </Stack>
    </LanguageProvider>
  );
}

import {
  NotoSansEthiopic_400Regular,
  NotoSansEthiopic_500Medium,
  NotoSansEthiopic_700Bold,
} from '@expo-google-fonts/noto-sans-ethiopic';
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import WelcomeScreen from '@/app/welcome';
import { NeutralWeatherScreen } from '@/components/common/NeutralWeatherScreen';
import { PinUnlockScreen } from '@/components/common/PinUnlockScreen';
import { QuickExitWrapper } from '@/components/common/QuickExitWrapper';
import { Palette } from '@/constants/theme';
import { AppStateProvider, useAppState } from '@/hooks/useAppState';

export { ErrorBoundary } from 'expo-router';

SplashScreen.preventAutoHideAsync().catch(() => {});

function AppContentShell() {
  const { isReady, isQuickExited, profile, settings, isUnlocked } = useAppState();

  if (!isReady) {
    return (
      <View style={styles.loadingScreen}>
        <ActivityIndicator size="large" color={Palette.plum} />
      </View>
    );
  }

  // Immediate, zero-brand Quick Exit destination
  if (isQuickExited) {
    return <NeutralWeatherScreen />;
  }

  // Global double-tap anywhere wraps entry, lock, tabs, and detail views
  if (!profile || !settings.hasCompletedOnboarding) {
    return (
      <QuickExitWrapper>
        <WelcomeScreen />
      </QuickExitWrapper>
    );
  }

  if (profile.hasPin && !isUnlocked) {
    return (
      <QuickExitWrapper>
        <PinUnlockScreen />
      </QuickExitWrapper>
    );
  }

  return (
    <QuickExitWrapper>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Palette.cream },
          animation: settings.lowBandwidth ? 'none' : 'fade',
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="learn/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="safety" options={{ headerShown: false }} />
        <Stack.Screen name="welcome" options={{ headerShown: false }} />
      </Stack>
    </QuickExitWrapper>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    NotoSansEthiopic_400Regular,
    NotoSansEthiopic_500Medium,
    NotoSansEthiopic_700Bold,
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return (
      <View style={styles.loadingScreen}>
        <ActivityIndicator size="large" color={Palette.plum} />
      </View>
    );
  }

  return (
    <AppStateProvider>
      <StatusBar style="dark" backgroundColor={Palette.cream} />
      <AppContentShell />
    </AppStateProvider>
  );
}

const styles = StyleSheet.create({
  loadingScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Palette.cream,
  },
});

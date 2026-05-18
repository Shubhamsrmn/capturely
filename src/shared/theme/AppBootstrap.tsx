import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import type { PropsWithChildren } from 'react';
import { useEffect } from 'react';

import { useAppBootstrapStore, useThemeStore } from '@/stores';

import { fontAssets } from './tokens/typography';

void SplashScreen.preventAutoHideAsync().catch(() => undefined);

export function AppBootstrap({ children }: PropsWithChildren) {
  const [fontsLoaded, fontError] = useFonts(fontAssets);
  const hydrateThemeMode = useThemeStore((state) => state.hydrateThemeMode);
  const markHydrating = useAppBootstrapStore((state) => state.markHydrating);
  const markReady = useAppBootstrapStore((state) => state.markReady);
  const setBootstrapError = useAppBootstrapStore(
    (state) => state.setBootstrapError,
  );

  useEffect(() => {
    markHydrating();

    try {
      hydrateThemeMode();
    } catch (error) {
      setBootstrapError(
        error instanceof Error ? error.message : 'Failed to hydrate app state.',
      );
    }
  }, [hydrateThemeMode, markHydrating, setBootstrapError]);

  useEffect(() => {
    if (fontsLoaded || fontError) {
      markReady();
      void SplashScreen.hideAsync();
    }
  }, [fontError, fontsLoaded, markReady]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return children;
}

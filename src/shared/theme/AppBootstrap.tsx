import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { PropsWithChildren, useEffect } from 'react';

import { fontAssets } from './tokens/typography';

void SplashScreen.preventAutoHideAsync().catch(() => undefined);

export function AppBootstrap({ children }: PropsWithChildren) {
  const [fontsLoaded, fontError] = useFonts(fontAssets);

  useEffect(() => {
    if (fontsLoaded || fontError) {
      void SplashScreen.hideAsync();
    }
  }, [fontError, fontsLoaded]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return children;
}

import { StatusBar } from 'expo-status-bar';
import { vars } from 'nativewind';
import type { PropsWithChildren } from 'react';
import { createContext, useCallback, useMemo } from 'react';
import { useColorScheme, View } from 'react-native';

import { useAccessibilityPreferences } from '@/shared/hooks';
import { useThemeStore } from '@/stores';

import { darkTheme } from './themes/dark';
import { lightTheme } from './themes/light';
import { createThemeVariables } from './tokens/colors';
import type { ResolvedThemeMode, ThemeContextValue } from './types';

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: PropsWithChildren) {
  const systemColorScheme = useColorScheme();
  const accessibility = useAccessibilityPreferences();
  const mode = useThemeStore((state) => state.mode);
  const setMode = useThemeStore((state) => state.setMode);

  const resolvedMode: ResolvedThemeMode =
    mode === 'system'
      ? systemColorScheme === 'dark'
        ? 'dark'
        : 'light'
      : mode;

  const theme = resolvedMode === 'dark' ? darkTheme : lightTheme;

  const toggleMode = useCallback(() => {
    const activeMode = mode === 'system' ? resolvedMode : mode;

    setMode(activeMode === 'dark' ? 'light' : 'dark');
  }, [mode, resolvedMode, setMode]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      accessibility,
      isDark: resolvedMode === 'dark',
      mode,
      resolvedMode,
      setMode,
      theme,
      toggleMode,
    }),
    [accessibility, mode, resolvedMode, setMode, theme, toggleMode],
  );

  return (
    <ThemeContext.Provider value={value}>
      <View
        className="flex-1 bg-background"
        style={vars(createThemeVariables(theme.colors))}
      >
        <StatusBar style={theme.statusBarStyle} />
        {children}
      </View>
    </ThemeContext.Provider>
  );
}

import { StatusBar } from 'expo-status-bar';
import { vars } from 'nativewind';
import {
  PropsWithChildren,
  createContext,
  useCallback,
  useMemo,
  useState,
} from 'react';
import { useColorScheme, View } from 'react-native';

import { useAccessibilityPreferences } from '@/shared/hooks';

import { createThemeVariables } from './tokens/colors';
import { darkTheme } from './themes/dark';
import { lightTheme } from './themes/light';
import type { ResolvedThemeMode, ThemeContextValue, ThemeMode } from './types';

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: PropsWithChildren) {
  const systemColorScheme = useColorScheme();
  const accessibility = useAccessibilityPreferences();
  const [mode, setMode] = useState<ThemeMode>('system');

  const resolvedMode: ResolvedThemeMode =
    mode === 'system'
      ? systemColorScheme === 'dark'
        ? 'dark'
        : 'light'
      : mode;

  const theme = resolvedMode === 'dark' ? darkTheme : lightTheme;

  const toggleMode = useCallback(() => {
    setMode((currentMode) => {
      const activeMode =
        currentMode === 'system' ? resolvedMode : currentMode;

      return activeMode === 'dark' ? 'light' : 'dark';
    });
  }, [resolvedMode]);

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
    [accessibility, mode, resolvedMode, theme, toggleMode],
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

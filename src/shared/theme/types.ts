import type { StatusBarStyle } from 'expo-status-bar';

import type { ThemeColors } from './tokens/colors';
import type { shadows } from './tokens/shadows';

export type ThemeMode = 'light' | 'dark' | 'system';
export type ResolvedThemeMode = 'light' | 'dark';

export type AppTheme = {
  colors: ThemeColors;
  id: ResolvedThemeMode;
  shadows: typeof shadows;
  statusBarStyle: StatusBarStyle;
};

export type ThemeContextValue = {
  accessibility: {
    isReduceMotionEnabled: boolean;
  };
  isDark: boolean;
  mode: ThemeMode;
  resolvedMode: ResolvedThemeMode;
  setMode: (mode: ThemeMode) => void;
  theme: AppTheme;
  toggleMode: () => void;
};

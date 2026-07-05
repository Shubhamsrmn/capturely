import { palette } from '../tokens/colors';
import { shadows } from '../tokens/shadows';
import type { AppTheme } from '../types';

export const lightTheme: AppTheme = {
  colors: {
    accent: palette.blue[600],
    accentForeground: palette.white,
    accentMuted: palette.blue[50],
    background: palette.slate[50],
    border: palette.slate[200],
    card: palette.white,
    danger: palette.red[600],
    focusRing: palette.blue[500],
    input: palette.white,
    inputBorder: palette.slate[300],
    primary: palette.slate[950],
    secondary: palette.slate[600],
    success: palette.emerald[600],
    surface: palette.white,
    surfaceElevated: palette.white,
    tabIcon: palette.slate[500],
    tabIconActive: palette.blue[600],
    tertiary: palette.slate[500],
    warning: palette.amber[600],
  },
  id: 'light',
  shadows,
  statusBarStyle: 'dark',
};

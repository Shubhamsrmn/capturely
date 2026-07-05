import { palette } from '../tokens/colors';
import { shadows } from '../tokens/shadows';
import type { AppTheme } from '../types';

export const darkTheme: AppTheme = {
  colors: {
    accent: palette.blue[500],
    accentForeground: palette.slate[950],
    accentMuted: palette.slate[800],
    background: palette.slate[950],
    border: palette.slate[800],
    card: palette.slate[900],
    danger: '#F87171',
    focusRing: palette.blue[500],
    input: palette.slate[900],
    inputBorder: palette.slate[700],
    primary: palette.slate[50],
    secondary: palette.slate[400],
    success: '#4ADE80',
    surface: palette.slate[900],
    surfaceElevated: palette.slate[800],
    tabIcon: palette.slate[500],
    tabIconActive: palette.blue[500],
    tertiary: palette.slate[500],
    warning: '#FBBF24',
  },
  id: 'dark',
  shadows,
  statusBarStyle: 'light',
};

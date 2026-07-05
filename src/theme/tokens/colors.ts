export const palette = {
  slate: {
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#334155',
    800: '#1E293B',
    900: '#0F172A',
    950: '#020617',
  },
  blue: {
    50: '#EFF6FF',
    100: '#DBEAFE',
    500: '#3B82F6',
    600: '#2563EB',
    700: '#1D4ED8',
  },
  emerald: {
    100: '#DCFCE7',
    600: '#16A34A',
  },
  amber: {
    100: '#FEF3C7',
    600: '#D97706',
  },
  red: {
    100: '#FEE2E2',
    600: '#DC2626',
  },
  white: '#FFFFFF',
  black: '#000000',
} as const;

export const semanticColorNames = [
  'background',
  'surface',
  'surfaceElevated',
  'card',
  'border',
  'input',
  'inputBorder',
  'primary',
  'secondary',
  'tertiary',
  'accent',
  'accentMuted',
  'accentForeground',
  'success',
  'warning',
  'danger',
  'focusRing',
  'tabIcon',
  'tabIconActive',
] as const;

export type ThemeColorName = (typeof semanticColorNames)[number];

export type ThemeColors = Record<ThemeColorName, string>;

function normalizeHex(hex: string) {
  const value = hex.replace('#', '');

  if (value.length === 3) {
    return value
      .split('')
      .map((character) => `${character}${character}`)
      .join('');
  }

  return value;
}

export function hexToRgbChannels(hex: string) {
  const normalized = normalizeHex(hex);
  const value = Number.parseInt(normalized, 16);

  return `${(value >> 16) & 255} ${(value >> 8) & 255} ${value & 255}`;
}

export function createThemeVariables(colors: ThemeColors) {
  return Object.fromEntries(
    semanticColorNames.map((token) => [
      `--color-${token}`,
      hexToRgbChannels(colors[token]),
    ]),
  ) as Record<`--color-${ThemeColorName}`, string>;
}

import { palette } from './colors';

export const shadows = {
  none: {
    elevation: 0,
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
  },
  sm: {
    elevation: 2,
    shadowColor: palette.slate[950],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  md: {
    elevation: 6,
    shadowColor: palette.slate[950],
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
  },
  lg: {
    elevation: 10,
    shadowColor: palette.slate[950],
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.16,
    shadowRadius: 32,
  },
} as const;

export type ShadowToken = keyof typeof shadows;

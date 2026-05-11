import type { RadiusToken, SpacingToken, ThemeColorName } from '@/shared/theme';

export type CardVariant = 'default' | 'elevated' | 'outline';

export const cardVariants = {
  default: {
    bg: 'card',
    border: true,
    borderColor: 'border',
    padding: 'lg',
    radius: 'xl',
    shadow: 'sm',
  },
  elevated: {
    bg: 'surfaceElevated',
    border: true,
    borderColor: 'border',
    padding: 'lg',
    radius: 'xl',
    shadow: 'md',
  },
  outline: {
    bg: 'surface',
    border: true,
    borderColor: 'border',
    padding: 'lg',
    radius: 'xl',
    shadow: 'none',
  },
} as const satisfies Record<
  CardVariant,
  {
    bg: ThemeColorName;
    border: boolean;
    borderColor: ThemeColorName;
    padding: SpacingToken;
    radius: RadiusToken;
    shadow: 'md' | 'none' | 'sm';
  }
>;

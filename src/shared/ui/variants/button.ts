import type { ResponsiveValue, SpacingToken, TextVariant, ThemeColorName } from '@/shared/theme';

export type ButtonSize = 'lg' | 'md' | 'sm';
export type ButtonVariant = 'danger' | 'ghost' | 'primary' | 'secondary';
export type ButtonState = 'disabled' | 'enabled' | 'loading';

export const buttonVariants = {
  size: {
    lg: {
      minHeightOffset: 8,
      paddingX: { base: 'xl', tablet: '2xl' },
      paddingY: { base: 'md', tablet: 'lg' },
      textVariant: 'button',
    },
    md: {
      minHeightOffset: 4,
      paddingX: { base: 'lg', tablet: 'xl' },
      paddingY: { base: 'sm', tablet: 'md' },
      textVariant: 'button',
    },
    sm: {
      minHeightOffset: 0,
      paddingX: { base: 'md', tablet: 'lg' },
      paddingY: { base: 'xs', tablet: 'sm' },
      textVariant: 'button',
    },
  },
  state: {
    disabled: 'opacity-60',
    enabled: undefined,
    loading: 'opacity-80',
  },
  variant: {
    danger: {
      className: 'bg-danger border border-danger',
      textColor: 'accentForeground',
    },
    ghost: {
      className: 'bg-transparent border border-transparent',
      textColor: 'accent',
    },
    primary: {
      className: 'bg-accent border border-accent',
      textColor: 'accentForeground',
    },
    secondary: {
      className: 'bg-surface border border-border',
      textColor: 'primary',
    },
  },
} as const satisfies {
  size: Record<
    ButtonSize,
    {
      minHeightOffset: number;
      paddingX: ResponsiveValue<SpacingToken>;
      paddingY: ResponsiveValue<SpacingToken>;
      textVariant: TextVariant;
    }
  >;
  state: Record<ButtonState, string | undefined>;
  variant: Record<
    ButtonVariant,
    {
      className: string;
      textColor: ThemeColorName;
    }
  >;
};

export const buttonCompoundVariants = [
  {
    className: 'w-full',
    fullWidth: true,
  },
] as const;

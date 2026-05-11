import type { ResponsiveValue, SpacingToken } from '@/shared/theme';

export const inputVariants = {
  state: {
    disabled: 'opacity-60',
    error: 'border-danger',
    enabled: 'border-inputBorder',
  },
  size: {
    md: {
      paddingX: { base: 'md', tablet: 'lg' },
      paddingY: { base: 'sm', tablet: 'md' },
    },
  },
} as const satisfies {
  state: Record<'disabled' | 'enabled' | 'error', string>;
  size: Record<
    'md',
    {
      paddingX: ResponsiveValue<SpacingToken>;
      paddingY: ResponsiveValue<SpacingToken>;
    }
  >;
};

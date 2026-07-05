export type ButtonSize = 'lg' | 'md' | 'sm';
export type ButtonVariant = 'danger' | 'ghost' | 'primary' | 'secondary';
export type ButtonState = 'disabled' | 'enabled' | 'loading';

export const buttonVariants = {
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
} as const;

export const buttonCompoundVariants = [
  {
    className: 'w-full',
    fullWidth: true,
  },
] as const;

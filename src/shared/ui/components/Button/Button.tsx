import { ActivityIndicator, Pressable } from 'react-native';
import type {
  PressableProps,
  PressableStateCallbackType,
  StyleProp,
  ViewStyle,
} from 'react-native';

import { Text } from '../../primitives/Text';

import { useTheme } from '@/shared/theme';
import { cn } from '@/shared/utils/cn';

const sizeClasses = {
  lg: 'px-xl py-lg',
  md: 'px-lg py-md',
  sm: 'px-md py-sm',
} as const;

const variantClasses = {
  danger: 'bg-danger border border-danger',
  ghost: 'bg-transparent border border-transparent',
  primary: 'bg-accent border border-accent',
  secondary: 'bg-surface border border-border',
} as const;

const textColorByVariant = {
  danger: 'accentForeground',
  ghost: 'accent',
  primary: 'accentForeground',
  secondary: 'primary',
} as const;

type ButtonSize = keyof typeof sizeClasses;
type ButtonVariant = keyof typeof variantClasses;

export type ButtonProps = Omit<PressableProps, 'children'> & {
  children: React.ReactNode;
  className?: string;
  fullWidth?: boolean;
  loading?: boolean;
  size?: ButtonSize;
  textClassName?: string;
  variant?: ButtonVariant;
};

function resolveStyle(
  style: ButtonProps['style'],
  state: PressableStateCallbackType,
) {
  const baseStyle = typeof style === 'function' ? style(state) : style;

  return [{ opacity: state.pressed ? 0.92 : 1 }, baseStyle] as StyleProp<ViewStyle>;
}

export function Button({
  android_ripple,
  children,
  className,
  disabled,
  fullWidth = true,
  loading,
  size = 'md',
  style,
  textClassName,
  variant = 'primary',
  ...props
}: ButtonProps) {
  const { theme } = useTheme();
  const isDisabled = disabled || loading;
  const textColor = textColorByVariant[variant];

  return (
    <Pressable
      android_ripple={
        android_ripple ?? {
          color: theme.colors.accentMuted,
        }
      }
      className={cn(
        'items-center justify-center rounded-pill',
        sizeClasses[size],
        variantClasses[variant],
        fullWidth && 'w-full',
        isDisabled && 'opacity-60',
        className,
      )}
      disabled={isDisabled}
      style={(state) => resolveStyle(style, state)}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          color={
            textColor === 'accentForeground'
              ? theme.colors.accentForeground
              : theme.colors.accent
          }
        />
      ) : typeof children === 'string' || typeof children === 'number' ? (
        <Text className={textClassName} color={textColor} variant="button">
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  );
}

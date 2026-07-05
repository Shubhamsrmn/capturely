import type {
  PressableProps,
  PressableStateCallbackType,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { ActivityIndicator, Pressable } from 'react-native';

import { useTheme } from '@/theme';
import { cn } from '@/utils/cn';

import { Text } from '../Text';
import {
  buttonCompoundVariants,
  type ButtonSize,
  type ButtonVariant,
  buttonVariants,
} from '../variants/button';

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

  return [
    { opacity: state.pressed ? 0.92 : 1 },
    baseStyle,
  ] as StyleProp<ViewStyle>;
}

const sizeClasses = {
  lg: 'h-14 px-xl py-md',
  md: 'h-12 px-lg py-sm',
  sm: 'h-10 px-md py-xs',
} as const;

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
  const variantConfig = buttonVariants.variant[variant];
  const state = loading ? 'loading' : isDisabled ? 'disabled' : 'enabled';
  const textColor = variantConfig.textColor;
  const fullWidthClass = buttonCompoundVariants.find(
    (compoundVariant) => compoundVariant.fullWidth === fullWidth,
  )?.className;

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
        variantConfig.className,
        buttonVariants.state[state],
        fullWidthClass,
        className,
      )}
      disabled={isDisabled}
      style={(pressableState) => resolveStyle(style, pressableState)}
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
        <Text
          {...(textClassName ? { className: textClassName } : {})}
          color={textColor}
          variant="button"
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  );
}

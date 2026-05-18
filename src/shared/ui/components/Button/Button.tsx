import type {
  PressableProps,
  PressableStateCallbackType,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { ActivityIndicator, Pressable } from 'react-native';

import {
  getAdaptiveTouchTarget,
  resolveResponsiveValue,
  responsiveSpacing,
  useResponsiveMetrics,
  useTheme,
} from '@/shared/theme';
import { cn } from '@/shared/utils/cn';

import { Text } from '../../primitives/Text';
import {
  buttonCompoundVariants,
  type ButtonSize,
  type ButtonVariant,
  buttonVariants,
} from '../../variants/button';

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
  const metrics = useResponsiveMetrics();
  const isDisabled = disabled || loading;
  const variantConfig = buttonVariants.variant[variant];
  const sizeConfig = buttonVariants.size[size];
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
        variantConfig.className,
        buttonVariants.state[state],
        fullWidthClass,
        className,
      )}
      disabled={isDisabled}
      style={(pressableState) => [
        {
          minHeight:
            getAdaptiveTouchTarget('sm', metrics) + sizeConfig.minHeightOffset,
          paddingHorizontal: responsiveSpacing(
            resolveResponsiveValue(sizeConfig.paddingX, metrics) ?? 'lg',
            metrics,
          ),
          paddingVertical: responsiveSpacing(
            resolveResponsiveValue(sizeConfig.paddingY, metrics) ?? 'sm',
            metrics,
          ),
        },
        resolveStyle(style, pressableState),
      ]}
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
          variant={sizeConfig.textVariant}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  );
}

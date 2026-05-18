import { forwardRef } from 'react';
import type { StyleProp, TextInputProps, TextStyle } from 'react-native';
import { TextInput, View } from 'react-native';

import {
  getAdaptiveTouchTarget,
  maxFontMultipliers,
  resolveResponsiveValue,
  resolveTypography,
  responsiveSpacing,
  useResponsiveMetrics,
  useTheme,
} from '@/shared/theme';
import { cn } from '@/shared/utils/cn';

import { Text } from '../../primitives/Text';
import { inputVariants } from '../../variants/input';

export type InputProps = TextInputProps & {
  containerClassName?: string | undefined;
  error?: string | undefined;
  helperText?: string | undefined;
  inputClassName?: string | undefined;
  label?: string | undefined;
};

export const Input = forwardRef<TextInput, InputProps>(function Input(
  {
    containerClassName,
    editable = true,
    error,
    helperText,
    inputClassName,
    label,
    multiline,
    placeholderTextColor,
    style,
    ...props
  },
  ref,
) {
  const { theme } = useTheme();
  const metrics = useResponsiveMetrics();
  const message = error ?? helperText;
  const hasError = Boolean(error);
  const sizeConfig = inputVariants.size.md;
  const typographyStyle = resolveTypography('body', metrics);

  return (
    <View className={cn('w-full', containerClassName)}>
      {label ? (
        <Text className="mb-xs" color="secondary" variant="bodySmall">
          {label}
        </Text>
      ) : null}
      <TextInput
        cursorColor={theme.colors.accent}
        editable={editable}
        multiline={multiline}
        placeholderTextColor={placeholderTextColor ?? theme.colors.tertiary}
        ref={ref}
        selectionColor={theme.colors.accent}
        maxFontSizeMultiplier={maxFontMultipliers.body}
        style={
          [
            typographyStyle,
            {
              minHeight: multiline
                ? getAdaptiveTouchTarget('lg', metrics) * 2
                : getAdaptiveTouchTarget('md', metrics),
              paddingHorizontal: responsiveSpacing(
                resolveResponsiveValue(sizeConfig.paddingX, metrics) ?? 'md',
                metrics,
              ),
              paddingVertical: responsiveSpacing(
                resolveResponsiveValue(sizeConfig.paddingY, metrics) ?? 'sm',
                metrics,
              ),
            },
            multiline ? ({ textAlignVertical: 'top' } as TextStyle) : undefined,
            style,
          ] as StyleProp<TextStyle>
        }
        className={cn(
          'w-full rounded-lg border bg-input text-primary',
          hasError ? inputVariants.state.error : inputVariants.state.enabled,
          !editable && inputVariants.state.disabled,
          inputClassName,
        )}
        {...props}
      />
      {message ? (
        <Text
          className="mt-xs"
          color={hasError ? 'danger' : 'secondary'}
          variant="caption"
        >
          {message}
        </Text>
      ) : null}
    </View>
  );
});

import { forwardRef } from 'react';
import type { TextInputProps } from 'react-native';
import { TextInput, View } from 'react-native';

import { useTheme } from '@/theme';
import { cn } from '@/utils/cn';

import { Text } from '../Text';
import { inputVariants } from '../variants/input';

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
  const message = error ?? helperText;
  const hasError = Boolean(error);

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
        maxFontSizeMultiplier={1.7}
        style={style}
        className={cn(
          'w-full rounded-lg border bg-input text-primary text-body p-sm px-md h-11',
          multiline && 'h-24 py-sm px-md text-start',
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

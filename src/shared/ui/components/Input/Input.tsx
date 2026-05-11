import { forwardRef } from 'react';
import { TextInput, View } from 'react-native';
import type { StyleProp, TextInputProps, TextStyle } from 'react-native';

import { Text } from '../../primitives/Text';

import { useTheme } from '@/shared/theme';
import { cn } from '@/shared/utils/cn';

export type InputProps = TextInputProps & {
  containerClassName?: string;
  error?: string;
  helperText?: string;
  inputClassName?: string;
  label?: string;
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
        style={[
          multiline ? ({ textAlignVertical: 'top' } as TextStyle) : undefined,
          style,
        ] as StyleProp<TextStyle>}
        className={cn(
          'w-full rounded-lg border bg-input px-md py-sm text-body font-regular text-primary',
          hasError ? 'border-danger' : 'border-inputBorder',
          !editable && 'opacity-60',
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

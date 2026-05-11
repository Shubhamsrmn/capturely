import type { TextProps as RNTextProps } from 'react-native';
import { Text as RNText } from 'react-native';

import type { FontFamilyToken, TextVariant, ThemeColorName } from '@/shared/theme';
import { textVariantClasses } from '@/shared/theme';
import { cn } from '@/shared/utils/cn';

const alignClasses = {
  center: 'text-center',
  left: 'text-left',
  right: 'text-right',
} as const;

const weightClasses: Record<FontFamilyToken, string> = {
  bold: 'font-bold',
  medium: 'font-medium',
  regular: 'font-regular',
  semibold: 'font-semibold',
};

type TextAlignToken = keyof typeof alignClasses;

export type TextProps = RNTextProps & {
  align?: TextAlignToken;
  className?: string;
  color?: ThemeColorName;
  variant?: TextVariant;
  weight?: FontFamilyToken;
};

export function Text({
  align,
  className,
  color = 'primary',
  variant = 'body',
  weight,
  ...props
}: TextProps) {
  return (
    <RNText
      className={cn(
        textVariantClasses[variant],
        `text-${color}`,
        align && alignClasses[align],
        weight && weightClasses[weight],
        className,
      )}
      {...props}
    />
  );
}

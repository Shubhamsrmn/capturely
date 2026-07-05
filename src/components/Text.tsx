import type { TextProps as RNTextProps } from 'react-native';
import { Text as RNText } from 'react-native';

import type { FontFamilyToken, TextVariant, ThemeColorName } from '@/theme';
import { textVariantClasses } from '@/theme';
import { cn } from '@/utils/cn';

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
  align?: TextAlignToken | undefined;
  className?: string | undefined;
  color?: ThemeColorName | undefined;
  variant?: TextVariant;
  weight?: FontFamilyToken | undefined;
};

export function Text({
  align,
  className,
  color = 'primary',
  maxFontSizeMultiplier,
  style,
  variant = 'body',
  weight,
  ...props
}: TextProps) {
  return (
    <RNText
      maxFontSizeMultiplier={maxFontSizeMultiplier}
      className={cn(
        textVariantClasses[variant],
        `text-${variant}`,
        `text-${color}`,
        align && alignClasses[align],
        weight && weightClasses[weight],
        className,
      )}
      style={style}
      {...props}
    />
  );
}

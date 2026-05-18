import type { TextProps as RNTextProps } from 'react-native';
import { Text as RNText } from 'react-native';

import type {
  FontFamilyToken,
  TextVariant,
  ThemeColorName,
} from '@/shared/theme';
import {
  maxFontMultipliers,
  resolveTypography,
  textVariantClasses,
  useResponsiveMetrics,
} from '@/shared/theme';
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
  const metrics = useResponsiveMetrics();
  const typographyStyle = resolveTypography(variant, metrics);

  return (
    <RNText
      maxFontSizeMultiplier={
        maxFontSizeMultiplier ?? maxFontMultipliers[variant]
      }
      className={cn(
        textVariantClasses[variant],
        `text-${color}`,
        align && alignClasses[align],
        weight && weightClasses[weight],
        className,
      )}
      style={[typographyStyle, style]}
      {...props}
    />
  );
}

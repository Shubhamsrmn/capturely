import type { TextStyle } from 'react-native';
import { PixelRatio } from 'react-native';

import {
  clamp,
  getResponsiveMetrics,
  moderateScale,
  type ResponsiveMetrics,
} from '../responsive';

export const fontFamilies = {
  regular: 'Inter-Regular',
  medium: 'Inter-Medium',
  semibold: 'Inter-SemiBold',
  bold: 'Inter-Bold',
} as const;

export const fontAssets = {
  [fontFamilies.regular]: require('../../../../assets/fonts/Inter-Regular.ttf'),
  [fontFamilies.medium]: require('../../../../assets/fonts/Inter-Medium.ttf'),
  [fontFamilies.semibold]: require('../../../../assets/fonts/Inter-SemiBold.ttf'),
  [fontFamilies.bold]: require('../../../../assets/fonts/Inter-Bold.ttf'),
} as const;

export const typography = {
  display: {
    fontFamily: fontFamilies.bold,
    fontSize: 40,
    lineHeight: 48,
  },
  h1: {
    fontFamily: fontFamilies.bold,
    fontSize: 32,
    lineHeight: 40,
  },
  h2: {
    fontFamily: fontFamilies.semibold,
    fontSize: 24,
    lineHeight: 32,
  },
  h3: {
    fontFamily: fontFamilies.semibold,
    fontSize: 20,
    lineHeight: 28,
  },
  body: {
    fontFamily: fontFamilies.regular,
    fontSize: 16,
    lineHeight: 24,
  },
  bodySmall: {
    fontFamily: fontFamilies.regular,
    fontSize: 14,
    lineHeight: 20,
  },
  caption: {
    fontFamily: fontFamilies.medium,
    fontSize: 12,
    lineHeight: 16,
  },
  button: {
    fontFamily: fontFamilies.semibold,
    fontSize: 15,
    lineHeight: 20,
  },
} as const;

export type TextVariant = keyof typeof typography;

export const textVariantClasses: Record<TextVariant, string> = {
  display: 'font-bold',
  h1: 'font-bold',
  h2: 'font-semibold',
  h3: 'font-semibold',
  body: 'font-regular',
  bodySmall: 'font-regular',
  caption: 'font-medium',
  button: 'font-semibold',
};

export type FontFamilyToken = keyof typeof fontFamilies;

export const maxFontMultipliers: Record<TextVariant, number> = {
  body: 1.7,
  bodySmall: 1.8,
  button: 1.35,
  caption: 1.9,
  display: 1.25,
  h1: 1.3,
  h2: 1.4,
  h3: 1.45,
};

const fontSizeClamp: Record<TextVariant, { max: number; min: number }> = {
  body: { max: 19, min: 15 },
  bodySmall: { max: 17, min: 13 },
  button: { max: 17, min: 14 },
  caption: { max: 14, min: 11 },
  display: { max: 48, min: 34 },
  h1: { max: 40, min: 28 },
  h2: { max: 30, min: 22 },
  h3: { max: 24, min: 18 },
};

type ResponsiveFontOptions = {
  factor?: number;
  max?: number;
  metrics?: Partial<ResponsiveMetrics>;
  min?: number;
  variant?: TextVariant;
};

export function responsiveFont(
  sizeOrVariant: number | TextVariant,
  options: ResponsiveFontOptions = {},
) {
  const variant =
    typeof sizeOrVariant === 'string' ? sizeOrVariant : options.variant;
  const baseSize =
    typeof sizeOrVariant === 'string'
      ? typography[sizeOrVariant].fontSize
      : sizeOrVariant;
  const range = variant ? fontSizeClamp[variant] : undefined;
  const metrics = getResponsiveMetrics(options.metrics);
  const scaled =
    moderateScale(baseSize, options.factor ?? 0.32, metrics) *
    metrics.typeScale;

  return PixelRatio.roundToNearestPixel(
    clamp(
      scaled,
      options.min ?? range?.min ?? baseSize,
      options.max ?? range?.max ?? scaled,
    ),
  );
}

export function resolveTypography(
  variant: TextVariant,
  metrics?: Partial<ResponsiveMetrics>,
): Pick<TextStyle, 'fontFamily' | 'fontSize' | 'lineHeight'> {
  const token = typography[variant];
  const fontSize = responsiveFont(variant, metrics ? { metrics } : undefined);
  const lineHeightRatio = token.lineHeight / token.fontSize;

  return {
    fontFamily: token.fontFamily,
    fontSize,
    lineHeight: PixelRatio.roundToNearestPixel(fontSize * lineHeightRatio),
  };
}

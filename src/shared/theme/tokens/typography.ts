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
  display: 'text-display font-bold',
  h1: 'text-h1 font-bold',
  h2: 'text-h2 font-semibold',
  h3: 'text-h3 font-semibold',
  body: 'text-body font-regular',
  bodySmall: 'text-bodySmall font-regular',
  caption: 'text-caption font-medium',
  button: 'text-button font-semibold',
};

export type FontFamilyToken = keyof typeof fontFamilies;

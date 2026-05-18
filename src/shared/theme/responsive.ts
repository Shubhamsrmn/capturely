import { Dimensions, PixelRatio, useWindowDimensions } from 'react-native';

import {
  type BreakpointName,
  breakpoints,
  type DeviceType,
  type Orientation,
  type ResponsiveValue,
  type ScreenCategory,
} from './tokens/breakpoints';
import { spacing, type SpacingToken } from './tokens/spacing';

const BASE_WIDTH = 390;
const MIN_TOUCH_TARGET = 44;
const TABLET_TOUCH_TARGET = 48;

export type ResponsiveMetrics = {
  breakpoint: BreakpointName;
  deviceType: DeviceType;
  fontScale: number;
  height: number;
  isLandscape: boolean;
  isPortrait: boolean;
  isTablet: boolean;
  longDimension: number;
  orientation: Orientation;
  pixelRatio: number;
  screenCategory: ScreenCategory;
  shortDimension: number;
  spacingScale: number;
  typeScale: number;
  width: number;
};

type MetricInput = Partial<
  Pick<ResponsiveMetrics, 'fontScale' | 'height' | 'pixelRatio' | 'width'>
>;

export function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(Math.max(value, minimum), maximum);
}

export function getScreenCategory(width: number): ScreenCategory {
  if (width >= breakpoints.largeTablet) {
    return 'largeTablet';
  }

  if (width >= breakpoints.tablet) {
    return 'tablet';
  }

  if (width >= breakpoints.largePhone) {
    return 'largePhone';
  }

  if (width >= breakpoints.phone) {
    return 'phone';
  }

  return 'smallPhone';
}

export function getBreakpoint(width: number): BreakpointName {
  return getScreenCategory(width);
}

export function getResponsiveMetrics(
  input: MetricInput = {},
): ResponsiveMetrics {
  const window = Dimensions.get('window');
  const width = input.width ?? window.width;
  const height = input.height ?? window.height;
  const shortDimension = Math.min(width, height);
  const longDimension = Math.max(width, height);
  const orientation: Orientation = width > height ? 'landscape' : 'portrait';
  const isTablet =
    shortDimension >= 600 || (shortDimension >= 500 && longDimension >= 900);
  const screenCategory = getScreenCategory(isTablet ? width : shortDimension);
  const pixelRatio = input.pixelRatio ?? PixelRatio.get();
  const fontScale = input.fontScale ?? PixelRatio.getFontScale();

  return {
    breakpoint: screenCategory,
    deviceType: isTablet ? 'tablet' : 'phone',
    fontScale,
    height,
    isLandscape: orientation === 'landscape',
    isPortrait: orientation === 'portrait',
    isTablet,
    longDimension,
    orientation,
    pixelRatio,
    screenCategory,
    shortDimension,
    spacingScale: getSpacingScale({ height, width }),
    typeScale: getTypeScale({ height, width }),
    width,
  };
}

export function useResponsiveMetrics() {
  const { fontScale, height, scale, width } = useWindowDimensions();

  return getResponsiveMetrics({
    fontScale,
    height,
    pixelRatio: scale,
    width,
  });
}

export function useBreakpoint() {
  return useResponsiveMetrics().breakpoint;
}

export function useDeviceType() {
  return useResponsiveMetrics().deviceType;
}

export function useOrientation() {
  return useResponsiveMetrics().orientation;
}

export function resolveResponsiveValue<T>(
  value: ResponsiveValue<T> | undefined,
  metrics: ResponsiveMetrics,
): T | undefined {
  if (value === undefined || value === null || typeof value !== 'object') {
    return value as T | undefined;
  }

  const responsiveValue = value as Partial<
    Record<'base' | BreakpointName | DeviceType | Orientation, T>
  >;

  return (
    responsiveValue[metrics.orientation] ??
    responsiveValue[metrics.deviceType] ??
    responsiveValue[metrics.breakpoint] ??
    responsiveValue[metrics.screenCategory] ??
    responsiveValue.base
  );
}

export function useResponsiveValue<T>(value: ResponsiveValue<T>) {
  const metrics = useResponsiveMetrics();

  return resolveResponsiveValue(value, metrics) as T;
}

export function moderateScale(
  size: number,
  factor = 0.45,
  metrics: MetricInput = {},
) {
  const responsiveMetrics = getResponsiveMetrics(metrics);
  const widthScale = responsiveMetrics.shortDimension / BASE_WIDTH;
  const scaled = size + (size * widthScale - size) * factor;

  return PixelRatio.roundToNearestPixel(scaled);
}

function getTypeScale(metrics: MetricInput) {
  const width = metrics.width ?? Dimensions.get('window').width;
  const height = metrics.height ?? Dimensions.get('window').height;
  const shortDimension = Math.min(width, height);
  const longDimension = Math.max(width, height);

  if (width > height && shortDimension < 500) {
    return 0.98;
  }

  if (shortDimension >= 768) {
    return 1.14;
  }

  if (
    shortDimension >= 600 ||
    (shortDimension >= 500 && longDimension >= 900)
  ) {
    return 1.08;
  }

  if (width < 360) {
    return 0.94;
  }

  if (width >= 430) {
    return 1.03;
  }

  return 1;
}

function getSpacingScale(metrics: MetricInput) {
  const width = metrics.width ?? Dimensions.get('window').width;
  const height = metrics.height ?? Dimensions.get('window').height;
  const shortDimension = Math.min(width, height);
  const longDimension = Math.max(width, height);

  if (width > height && shortDimension < 500) {
    return 0.9;
  }

  if (shortDimension >= 768) {
    return 1.35;
  }

  if (
    shortDimension >= 600 ||
    (shortDimension >= 500 && longDimension >= 900)
  ) {
    return 1.22;
  }

  if (width < 360) {
    return 0.9;
  }

  if (width >= 430) {
    return 1.08;
  }

  return 1;
}

export function responsiveSpacing(
  token: SpacingToken,
  metrics: MetricInput = {},
) {
  const responsiveMetrics = getResponsiveMetrics(metrics);
  const value = spacing[token] * responsiveMetrics.spacingScale;

  return PixelRatio.roundToNearestPixel(value);
}

export function getAdaptiveTouchTarget(
  size: 'lg' | 'md' | 'sm' = 'md',
  metrics: MetricInput = {},
) {
  const responsiveMetrics = getResponsiveMetrics(metrics);
  const base = responsiveMetrics.isTablet
    ? TABLET_TOUCH_TARGET
    : MIN_TOUCH_TARGET;
  const sizeOffset = size === 'sm' ? 0 : size === 'lg' ? 8 : 4;

  return PixelRatio.roundToNearestPixel(base + sizeOffset);
}

export const breakpoints = {
  smallPhone: 0,
  phone: 360,
  largePhone: 390,
  tablet: 768,
  largeTablet: 1024,
} as const;

export type BreakpointName = keyof typeof breakpoints;

export type ScreenCategory =
  | 'smallPhone'
  | 'phone'
  | 'largePhone'
  | 'tablet'
  | 'largeTablet';

export type DeviceType = 'phone' | 'tablet';
export type Orientation = 'landscape' | 'portrait';

export type ResponsiveValue<T> =
  | T
  | Partial<Record<'base' | BreakpointName | DeviceType | Orientation, T>>;

export const layout = {
  contentMaxWidth: {
    phone: 560,
    tablet: 720,
    largeTablet: 920,
  },
  readableMaxWidth: 680,
} as const;

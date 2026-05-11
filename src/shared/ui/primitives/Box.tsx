import type { StyleProp, ViewProps, ViewStyle } from 'react-native';
import { View } from 'react-native';

import type { ThemeColorName } from '@/shared/theme';
import type { RadiusToken } from '@/shared/theme';
import type { ResponsiveValue } from '@/shared/theme';
import type { ShadowToken } from '@/shared/theme';
import type { SpacingToken } from '@/shared/theme';
import {
  resolveResponsiveValue,
  responsiveSpacing,
  useResponsiveMetrics,
} from '@/shared/theme';
import { cn } from '@/shared/utils/cn';

const alignClasses = {
  center: 'items-center',
  end: 'items-end',
  start: 'items-start',
  stretch: 'items-stretch',
} as const;

const justifyClasses = {
  around: 'justify-around',
  between: 'justify-between',
  center: 'justify-center',
  end: 'justify-end',
  evenly: 'justify-evenly',
  start: 'justify-start',
} as const;

type AlignToken = keyof typeof alignClasses;
type JustifyToken = keyof typeof justifyClasses;
type ResponsiveSpacingToken = ResponsiveValue<SpacingToken>;

export type BoxProps = ViewProps & {
  align?: AlignToken;
  bg?: ThemeColorName;
  border?: boolean;
  borderColor?: ThemeColorName;
  className?: string;
  flex?: 0 | 1 | boolean;
  gap?: ResponsiveSpacingToken;
  grow?: boolean;
  justify?: JustifyToken;
  m?: ResponsiveSpacingToken;
  mb?: ResponsiveSpacingToken;
  ml?: ResponsiveSpacingToken;
  mr?: ResponsiveSpacingToken;
  mt?: ResponsiveSpacingToken;
  mx?: ResponsiveSpacingToken;
  my?: ResponsiveSpacingToken;
  p?: ResponsiveSpacingToken;
  pb?: ResponsiveSpacingToken;
  pl?: ResponsiveSpacingToken;
  pr?: ResponsiveSpacingToken;
  pt?: ResponsiveSpacingToken;
  px?: ResponsiveSpacingToken;
  py?: ResponsiveSpacingToken;
  rounded?: RadiusToken;
  row?: boolean;
  shadow?: ShadowToken;
  shrink?: boolean;
  wrap?: boolean;
};

function spacingValue(
  value: ResponsiveSpacingToken | undefined,
  metrics: ReturnType<typeof useResponsiveMetrics>,
) {
  const token = resolveResponsiveValue(value, metrics);

  return token ? responsiveSpacing(token, metrics) : undefined;
}

export function Box({
  align,
  bg,
  border,
  borderColor,
  className,
  flex,
  gap,
  grow,
  justify,
  m,
  mb,
  ml,
  mr,
  mt,
  mx,
  my,
  p,
  pb,
  pl,
  pr,
  pt,
  px,
  py,
  rounded,
  row,
  shadow,
  shrink,
  style,
  wrap,
  ...props
}: BoxProps) {
  const metrics = useResponsiveMetrics();
  const spacingStyle: ViewStyle = {
    gap: spacingValue(gap, metrics),
    margin: spacingValue(m, metrics),
    marginBottom: spacingValue(mb ?? my, metrics),
    marginLeft: spacingValue(ml ?? mx, metrics),
    marginRight: spacingValue(mr ?? mx, metrics),
    marginTop: spacingValue(mt ?? my, metrics),
    padding: spacingValue(p, metrics),
    paddingBottom: spacingValue(pb ?? py, metrics),
    paddingLeft: spacingValue(pl ?? px, metrics),
    paddingRight: spacingValue(pr ?? px, metrics),
    paddingTop: spacingValue(pt ?? py, metrics),
  };

  return (
    <View
      className={cn(
        bg && `bg-${bg}`,
        border && 'border',
        borderColor && `border-${borderColor}`,
        rounded && `rounded-${rounded}`,
        shadow && `shadow-${shadow}`,
        row ? 'flex-row' : undefined,
        wrap && 'flex-wrap',
        align && alignClasses[align],
        justify && justifyClasses[justify],
        (flex === true || flex === 1) && 'flex-1',
        flex === 0 && 'flex-none',
        grow && 'flex-grow',
        shrink && 'flex-shrink',
        className,
      )}
      style={[spacingStyle, style] as StyleProp<ViewStyle>}
      {...props}
    />
  );
}

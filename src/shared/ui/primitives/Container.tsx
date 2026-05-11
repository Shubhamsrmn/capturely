import type { PropsWithChildren } from 'react';
import type { ViewStyle } from 'react-native';

import { Box } from './Box';
import type { BoxProps } from './Box';

import type { ResponsiveValue, SpacingToken } from '@/shared/theme';
import {
  layout,
  resolveResponsiveValue,
  useResponsiveMetrics,
} from '@/shared/theme';

type ContainerWidth = 'none' | 'readable' | 'screen' | number;

export type ContainerProps = PropsWithChildren<
  Omit<BoxProps, 'px'> & {
    centered?: boolean;
    maxWidth?: ResponsiveValue<ContainerWidth>;
    paddingX?: ResponsiveValue<SpacingToken>;
  }
>;

function resolveMaxWidth(value: ContainerWidth | undefined) {
  if (value === 'none') {
    return undefined;
  }

  if (value === 'screen') {
    return layout.contentMaxWidth.phone;
  }

  if (value === 'readable') {
    return layout.readableMaxWidth;
  }

  return value;
}

export function Container({
  centered = true,
  maxWidth = {
    base: 'none',
    tablet: layout.contentMaxWidth.tablet,
    largeTablet: layout.contentMaxWidth.largeTablet,
  },
  paddingX = {
    base: 'lg',
    landscape: 'xl',
    tablet: '2xl',
  },
  style,
  ...props
}: ContainerProps) {
  const metrics = useResponsiveMetrics();
  const resolvedMaxWidth = resolveMaxWidth(
    resolveResponsiveValue(maxWidth, metrics),
  );

  const containerStyle: ViewStyle = {
    alignSelf: centered ? 'center' : undefined,
    maxWidth: resolvedMaxWidth,
    width: '100%',
  };

  return <Box px={paddingX} style={[containerStyle, style]} {...props} />;
}

import type { PropsWithChildren } from 'react';
import type { ViewStyle } from 'react-native';

import type { SpacingToken } from '@/theme';
import { layout } from '@/theme';

import type { BoxProps } from './Box';
import { Box } from './Box';

type ContainerWidth = 'none' | 'readable' | 'screen' | number;

export type ContainerProps = PropsWithChildren<
  Omit<BoxProps, 'px'> & {
    centered?: boolean;
    maxWidth?: ContainerWidth;
    paddingX?: SpacingToken;
  }
>;

function resolveMaxWidth(value: ContainerWidth | undefined) {
  if (value === 'none' || !value) {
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
  maxWidth = 'none',
  paddingX = 'lg',
  style,
  ...props
}: ContainerProps) {
  const resolvedMaxWidth = resolveMaxWidth(maxWidth);

  const containerStyle: ViewStyle = {
    alignSelf: centered ? 'center' : undefined,
    maxWidth: resolvedMaxWidth,
    width: '100%',
  };

  return <Box px={paddingX} style={[containerStyle, style]} {...props} />;
}

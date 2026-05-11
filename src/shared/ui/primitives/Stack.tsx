import type { BoxProps } from './Box';
import { Box } from './Box';

import type { ResponsiveValue, SpacingToken } from '@/shared/theme';
import { resolveResponsiveValue, useResponsiveMetrics } from '@/shared/theme';

export type StackProps = Omit<BoxProps, 'gap' | 'row'> & {
  direction?: ResponsiveValue<'column' | 'row'>;
  space?: ResponsiveValue<SpacingToken>;
};

export function Stack({
  direction = 'column',
  space = 'md',
  ...props
}: StackProps) {
  const metrics = useResponsiveMetrics();
  const resolvedDirection = resolveResponsiveValue(direction, metrics);

  return <Box gap={space} row={resolvedDirection === 'row'} {...props} />;
}

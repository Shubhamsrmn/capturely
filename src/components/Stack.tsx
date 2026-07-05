import type { SpacingToken } from '@/theme';

import type { BoxProps } from './Box';
import { Box } from './Box';

export type StackProps = Omit<BoxProps, 'gap' | 'row'> & {
  direction?: 'column' | 'row';
  space?: SpacingToken;
};

export function Stack({
  direction = 'column',
  space = 'md',
  ...props
}: StackProps) {
  return <Box gap={space} row={direction === 'row'} {...props} />;
}

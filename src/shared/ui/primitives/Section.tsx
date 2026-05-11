import type { PropsWithChildren } from 'react';

import type { StackProps } from './Stack';
import { Stack } from './Stack';

import type { ResponsiveValue, SpacingToken } from '@/shared/theme';

export type SectionProps = PropsWithChildren<
  StackProps & {
    paddingY?: ResponsiveValue<SpacingToken>;
  }
>;

export function Section({
  paddingY = {
    base: 'lg',
    tablet: 'xl',
  },
  space = {
    base: 'md',
    tablet: 'lg',
  },
  ...props
}: SectionProps) {
  return <Stack py={paddingY} space={space} {...props} />;
}

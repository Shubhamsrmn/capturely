import type { PropsWithChildren } from 'react';

import type { SpacingToken } from '@/theme';

import type { StackProps } from './Stack';
import { Stack } from './Stack';

export type SectionProps = PropsWithChildren<
  StackProps & {
    paddingY?: SpacingToken;
  }
>;

export function Section({
  paddingY = 'lg',
  space = 'md',
  ...props
}: SectionProps) {
  return <Stack py={paddingY} space={space} {...props} />;
}

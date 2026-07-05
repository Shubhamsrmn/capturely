import type { StackProps } from './Stack';
import { Stack } from './Stack';

export type AdaptiveStackProps = StackProps;

export function AdaptiveStack({
  direction = 'column',
  space = 'md',
  ...props
}: AdaptiveStackProps) {
  return <Stack direction={direction} space={space} {...props} />;
}

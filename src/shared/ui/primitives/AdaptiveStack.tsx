import type { StackProps } from './Stack';
import { Stack } from './Stack';

export type AdaptiveStackProps = StackProps;

export function AdaptiveStack({
  direction = {
    base: 'column',
    tablet: 'row',
  },
  space = {
    base: 'md',
    landscape: 'lg',
    tablet: 'xl',
  },
  ...props
}: AdaptiveStackProps) {
  return <Stack direction={direction} space={space} {...props} />;
}

import type {
  RadiusToken,
  ResponsiveValue,
  SpacingToken,
} from '@/shared/theme';

import type { BoxProps } from '../../primitives/Box';
import { Box } from '../../primitives/Box';
import { type CardVariant, cardVariants } from '../../variants/card';

export type CardProps = BoxProps & {
  padding?: ResponsiveValue<SpacingToken>;
  radius?: RadiusToken;
  variant?: CardVariant;
};

export function Card({
  padding,
  radius,
  variant = 'default',
  ...props
}: CardProps) {
  const tokens = cardVariants[variant];

  return (
    <Box
      bg={tokens.bg}
      border={tokens.border}
      borderColor={tokens.borderColor}
      p={padding ?? tokens.padding}
      rounded={radius ?? tokens.radius}
      shadow={tokens.shadow}
      {...props}
    />
  );
}

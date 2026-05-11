import { Box } from '../../primitives/Box';
import type { BoxProps } from '../../primitives/Box';

import type { RadiusToken, SpacingToken } from '@/shared/theme';

type CardVariant = 'default' | 'elevated' | 'outline';

const variantTokens: Record<
  CardVariant,
  {
    bg: 'card' | 'surface' | 'surfaceElevated';
    border: boolean;
    borderColor: 'border';
    shadow: 'md' | 'none' | 'sm';
  }
> = {
  default: {
    bg: 'card',
    border: true,
    borderColor: 'border',
    shadow: 'sm',
  },
  elevated: {
    bg: 'surfaceElevated',
    border: true,
    borderColor: 'border',
    shadow: 'md',
  },
  outline: {
    bg: 'surface',
    border: true,
    borderColor: 'border',
    shadow: 'none',
  },
};

export type CardProps = BoxProps & {
  padding?: SpacingToken;
  radius?: RadiusToken;
  variant?: CardVariant;
};

export function Card({
  padding = 'lg',
  radius = 'xl',
  variant = 'default',
  ...props
}: CardProps) {
  const tokens = variantTokens[variant];

  return (
    <Box
      bg={tokens.bg}
      border={tokens.border}
      borderColor={tokens.borderColor}
      p={padding}
      rounded={radius}
      shadow={tokens.shadow}
      {...props}
    />
  );
}

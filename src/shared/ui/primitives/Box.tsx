import type { ViewProps } from 'react-native';
import { View } from 'react-native';

import type { ThemeColorName } from '@/shared/theme';
import type { RadiusToken } from '@/shared/theme';
import type { ShadowToken } from '@/shared/theme';
import type { SpacingToken } from '@/shared/theme';
import { cn } from '@/shared/utils/cn';

const alignClasses = {
  center: 'items-center',
  end: 'items-end',
  start: 'items-start',
  stretch: 'items-stretch',
} as const;

const justifyClasses = {
  around: 'justify-around',
  between: 'justify-between',
  center: 'justify-center',
  end: 'justify-end',
  evenly: 'justify-evenly',
  start: 'justify-start',
} as const;

type AlignToken = keyof typeof alignClasses;
type JustifyToken = keyof typeof justifyClasses;

export type BoxProps = ViewProps & {
  align?: AlignToken;
  bg?: ThemeColorName;
  border?: boolean;
  borderColor?: ThemeColorName;
  className?: string;
  flex?: 0 | 1 | boolean;
  gap?: SpacingToken;
  grow?: boolean;
  justify?: JustifyToken;
  m?: SpacingToken;
  mb?: SpacingToken;
  ml?: SpacingToken;
  mr?: SpacingToken;
  mt?: SpacingToken;
  mx?: SpacingToken;
  my?: SpacingToken;
  p?: SpacingToken;
  pb?: SpacingToken;
  pl?: SpacingToken;
  pr?: SpacingToken;
  pt?: SpacingToken;
  px?: SpacingToken;
  py?: SpacingToken;
  rounded?: RadiusToken;
  row?: boolean;
  shadow?: ShadowToken;
  shrink?: boolean;
  wrap?: boolean;
};

function withToken(prefix: string, value?: string) {
  return value ? `${prefix}-${value}` : undefined;
}

export function Box({
  align,
  bg,
  border,
  borderColor,
  className,
  flex,
  gap,
  grow,
  justify,
  m,
  mb,
  ml,
  mr,
  mt,
  mx,
  my,
  p,
  pb,
  pl,
  pr,
  pt,
  px,
  py,
  rounded,
  row,
  shadow,
  shrink,
  wrap,
  ...props
}: BoxProps) {
  return (
    <View
      className={cn(
        bg && `bg-${bg}`,
        border && 'border',
        borderColor && `border-${borderColor}`,
        rounded && `rounded-${rounded}`,
        shadow && `shadow-${shadow}`,
        row ? 'flex-row' : undefined,
        wrap && 'flex-wrap',
        align && alignClasses[align],
        justify && justifyClasses[justify],
        gap && withToken('gap', gap),
        p && withToken('p', p),
        px && withToken('px', px),
        py && withToken('py', py),
        pt && withToken('pt', pt),
        pr && withToken('pr', pr),
        pb && withToken('pb', pb),
        pl && withToken('pl', pl),
        m && withToken('m', m),
        mx && withToken('mx', mx),
        my && withToken('my', my),
        mt && withToken('mt', mt),
        mr && withToken('mr', mr),
        mb && withToken('mb', mb),
        ml && withToken('ml', ml),
        (flex === true || flex === 1) && 'flex-1',
        flex === 0 && 'flex-none',
        grow && 'flex-grow',
        shrink && 'flex-shrink',
        className,
      )}
      {...props}
    />
  );
}

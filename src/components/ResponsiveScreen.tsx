import type { PropsWithChildren } from 'react';
import type { ScrollViewProps, ViewStyle } from 'react-native';
import { ScrollView, View } from 'react-native';
import type { Edge } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { SpacingToken, ThemeColorName } from '@/theme';
import { cn } from '@/utils/cn';

import type { ContainerProps } from './Container';
import { Container } from './Container';

export type ResponsiveScreenProps = PropsWithChildren<{
  background?: ThemeColorName;
  centered?: boolean;
  className?: string;
  contentClassName?: string;
  edges?: Edge[];
  keyboardShouldPersistTaps?: ScrollViewProps['keyboardShouldPersistTaps'];
  maxWidth?: ContainerProps['maxWidth'];
  paddingX?: SpacingToken;
  paddingY?: SpacingToken;
  scroll?: boolean;
}>;

export function ResponsiveScreen({
  background = 'background',
  centered = true,
  children,
  className,
  contentClassName,
  edges = ['top', 'right', 'bottom', 'left'],
  keyboardShouldPersistTaps = 'handled',
  maxWidth,
  paddingX,
  paddingY = 'lg',
  scroll,
}: ResponsiveScreenProps) {
  const containerClasses = cn('flex-1', `bg-${background}`, className);
  const contentStyle: ViewStyle = scroll ? { flexGrow: 1 } : { flex: 1 };

  const containerProps = {
    centered,
    py: paddingY,
    style: contentStyle,
    ...(contentClassName ? { className: contentClassName } : {}),
    ...(maxWidth ? { maxWidth } : {}),
    ...(paddingX ? { paddingX } : {}),
    ...(scroll ? {} : { flex: 1 as const }),
  };

  const content = <Container {...containerProps}>{children}</Container>;

  return (
    <SafeAreaView
      className={`bg-${background}`}
      edges={edges}
      style={{ flex: 1 }}
    >
      {scroll ? (
        <ScrollView
          className={containerClasses}
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps={keyboardShouldPersistTaps}
          showsVerticalScrollIndicator={false}
        >
          {content}
        </ScrollView>
      ) : (
        <View className={containerClasses}>{content}</View>
      )}
    </SafeAreaView>
  );
}

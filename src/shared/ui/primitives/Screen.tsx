import type { PropsWithChildren } from 'react';
import type { ScrollViewProps } from 'react-native';
import { ScrollView, View } from 'react-native';
import type { Edge } from 'react-native-safe-area-context';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { SpacingToken, ThemeColorName } from '@/shared/theme';
import { cn } from '@/shared/utils/cn';

type ScreenProps = PropsWithChildren<{
  background?: ThemeColorName;
  className?: string;
  contentClassName?: string;
  edges?: Edge[];
  keyboardShouldPersistTaps?: ScrollViewProps['keyboardShouldPersistTaps'];
  paddingX?: SpacingToken;
  paddingY?: SpacingToken;
  scroll?: boolean;
}>;

export function Screen({
  background = 'background',
  children,
  className,
  contentClassName,
  edges = ['top', 'right', 'bottom', 'left'],
  keyboardShouldPersistTaps = 'handled',
  paddingX = 'lg',
  paddingY = 'lg',
  scroll,
}: ScreenProps) {
  const containerClasses = cn(
    'flex-1',
    `bg-${background}`,
    className,
  );

  const contentClasses = cn(
    `px-${paddingX}`,
    `py-${paddingY}`,
    scroll ? 'flex-grow' : 'flex-1',
    contentClassName,
  );

  return (
    <SafeAreaView edges={edges} style={{ flex: 1 }}>
      {scroll ? (
        <ScrollView
          className={containerClasses}
          keyboardShouldPersistTaps={keyboardShouldPersistTaps}
          showsVerticalScrollIndicator={false}
        >
          <View className={contentClasses}>{children}</View>
        </ScrollView>
      ) : (
        <View className={containerClasses}>
          <View className={contentClasses}>{children}</View>
        </View>
      )}
    </SafeAreaView>
  );
}

import { Tabs } from 'expo-router';

import {
  fontFamilies,
  getAdaptiveTouchTarget,
  resolveTypography,
  responsiveSpacing,
  useResponsiveMetrics,
  useTheme,
} from '@/shared/theme';

export default function TabsLayout() {
  const { theme } = useTheme();
  const metrics = useResponsiveMetrics();
  const headerTitleStyle = {
    ...resolveTypography('body', metrics),
    fontFamily: fontFamilies.semibold,
  };
  const tabLabelStyle = resolveTypography('caption', metrics);

  return (
    <Tabs
      screenOptions={{
        headerShadowVisible: false,
        headerStyle: {
          backgroundColor: theme.colors.background,
        },
        headerTintColor: theme.colors.primary,
        headerTitleStyle,
        sceneStyle: {
          backgroundColor: theme.colors.background,
        },
        tabBarActiveTintColor: theme.colors.tabIconActive,
        tabBarInactiveTintColor: theme.colors.tabIcon,
        tabBarLabelStyle: tabLabelStyle,
        tabBarStyle: {
          backgroundColor: theme.colors.card,
          borderTopColor: theme.colors.border,
          minHeight: getAdaptiveTouchTarget('lg', metrics),
          paddingBottom: responsiveSpacing('xs', metrics),
          paddingTop: responsiveSpacing('xxs', metrics),
        },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings' }} />
    </Tabs>
  );
}

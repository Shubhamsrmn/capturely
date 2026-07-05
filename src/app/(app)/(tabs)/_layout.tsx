import { Tabs } from 'expo-router';

import { fontFamilies, useTheme } from '@/theme';

export default function TabsLayout() {
  const { theme } = useTheme();

  const headerTitleStyle = {
    fontFamily: fontFamilies.semibold,
    fontSize: 16,
  };
  const tabLabelStyle = {
    fontFamily: fontFamilies.medium,
    fontSize: 12,
  };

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
          minHeight: 52,
          paddingBottom: 8,
          paddingTop: 4,
        },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
      <Tabs.Screen name="settings" options={{ title: 'Settings' }} />
    </Tabs>
  );
}

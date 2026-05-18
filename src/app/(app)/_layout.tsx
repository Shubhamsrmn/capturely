import { Redirect, Stack } from 'expo-router';

import { AuthLoadingScreen, useAuth } from '@/features/auth';
import { useTheme } from '@/shared/theme';
export { RouteErrorBoundary as ErrorBoundary } from '@/shared/ui';

export default function AppLayout() {
  const { isLoading, session } = useAuth();
  const { theme } = useTheme();

  if (isLoading) {
    return <AuthLoadingScreen />;
  }

  if (!session) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Stack
      screenOptions={{
        contentStyle: { backgroundColor: theme.colors.background },
        headerShown: false,
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
    </Stack>
  );
}

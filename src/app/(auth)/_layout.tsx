import { Redirect, Stack } from 'expo-router';

import { AuthLoadingScreen, useAuth } from '@/features/auth';
import { useTheme } from '@/shared/theme';
export { RouteErrorBoundary as ErrorBoundary } from '@/shared/ui';

export default function AuthLayout() {
  const { isLoading, session } = useAuth();
  const { theme } = useTheme();

  if (isLoading) {
    return <AuthLoadingScreen />;
  }

  if (session) {
    return <Redirect href="/(app)/(tabs)" />;
  }

  return (
    <Stack
      screenOptions={{
        contentStyle: { backgroundColor: theme.colors.background },
        headerShown: false,
      }}
    >
      <Stack.Screen name="onboarding" />
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
    </Stack>
  );
}

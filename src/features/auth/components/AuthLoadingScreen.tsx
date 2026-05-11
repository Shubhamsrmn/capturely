import { ActivityIndicator } from 'react-native';

import { Screen, Stack, Text } from '@/shared/ui';
import { useTheme } from '@/shared/theme';

export function AuthLoadingScreen() {
  const { theme } = useTheme();

  return (
    <Screen>
      <Stack align="center" className="flex-1" justify="center" space="sm">
        <ActivityIndicator color={theme.colors.accent} />
        <Text color="secondary">Restoring your session...</Text>
      </Stack>
    </Screen>
  );
}

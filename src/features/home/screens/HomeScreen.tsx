import { router } from 'expo-router';

import { Button, Card, Screen, Stack, Text } from '@/components';

export function HomeScreen() {
  return (
    <Screen scroll>
      <Stack space="xl">
        <Stack space="xs">
          <Text variant="h1">Capturely</Text>
          <Text color="secondary">
            The app shell now has a production-minded theme and design-system
            foundation.
          </Text>
        </Stack>

        <Card variant="elevated">
          <Stack space="sm">
            <Text variant="h3">Semantic theming</Text>
            <Text color="secondary" variant="bodySmall">
              Screens consume `bg-background`, `text-primary`, and shared
              primitives instead of hardcoded styling.
            </Text>
          </Stack>
        </Card>

        <Card>
          <Stack space="sm">
            <Text variant="h3">Scalable UI primitives</Text>
            <Text color="secondary" variant="bodySmall">
              Future features can compose `Screen`, `Stack`, `Text`, `Button`,
              `Input`, and `Card` without rebuilding spacing or typography each
              time.
            </Text>
            <Button
              fullWidth={false}
              onPress={() => router.push('/(app)/(tabs)/settings')}
              size="sm"
              variant="secondary"
            >
              Open theme settings
            </Button>
          </Stack>
        </Card>
      </Stack>
    </Screen>
  );
}

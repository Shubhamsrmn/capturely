import { Link } from 'expo-router';

import { Button, Card, Screen, Stack, Text } from '@/components';

export function OnboardingScreen() {
  return (
    <Screen scroll>
      <Stack className="flex-1" justify="center" space="2xl">
        <Stack space="xs">
          <Text variant="display">Build once, scale calmly</Text>
          <Text color="secondary">
            Onboarding is its own feature slice so activation logic can grow
            without leaking into auth routes.
          </Text>
        </Stack>

        <Card variant="elevated">
          <Stack space="md">
            <Text variant="h3">Platform-ready by default</Text>
            <Text color="secondary" variant="bodySmall">
              Auth, tokens, routing, storage, and server state are separated
              from product screens.
            </Text>
          </Stack>
        </Card>

        <Link asChild href="/(auth)/login">
          <Button>Continue</Button>
        </Link>
      </Stack>
    </Screen>
  );
}

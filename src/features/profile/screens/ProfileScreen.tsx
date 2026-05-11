import { useAuth } from '@/features/auth/hooks/useAuth';
import { Button, Card, Screen, Stack, Text } from '@/shared/ui';

export function ProfileScreen() {
  const { signOut, user } = useAuth();

  return (
    <Screen>
      <Stack space="xl">
        <Text variant="h1">Profile</Text>
        <Card variant="elevated">
          <Stack space="xs">
            <Text color="secondary" variant="caption">
              SIGNED IN AS
            </Text>
            <Text>{user?.email}</Text>
          </Stack>
        </Card>
        <Button onPress={signOut} variant="secondary">
          Sign out
        </Button>
      </Stack>
    </Screen>
  );
}

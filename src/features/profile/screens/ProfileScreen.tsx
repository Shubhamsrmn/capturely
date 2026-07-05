import { Button, Card, Screen, Stack, Text } from '@/components';
import { useAuth } from '@/features/auth';

export function ProfileScreen() {
  const { isGuest, signOut, user } = useAuth();

  return (
    <Screen>
      <Stack space="xl">
        <Text variant="h1">Profile</Text>
        <Card variant="elevated">
          <Stack space="xs">
            <Text color="secondary" variant="caption">
              {isGuest ? 'GUEST SESSION' : 'SIGNED IN AS'}
            </Text>
            <Text>
              {user?.kind === 'authenticated' ? user.email : user?.displayName}
            </Text>
            {isGuest ? (
              <Text color="secondary" variant="bodySmall">
                Guest data stays local until you upgrade to an account.
              </Text>
            ) : null}
          </Stack>
        </Card>
        <Button onPress={signOut} variant="secondary">
          Sign out
        </Button>
      </Stack>
    </Screen>
  );
}

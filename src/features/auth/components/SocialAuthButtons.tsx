import { Platform } from 'react-native';

import { Button, Stack } from '@/components';

import { useAppleSignIn } from '../hooks/useAppleSignIn';
import { useAuth } from '../hooks/useAuth';
import { useGoogleSignIn } from '../hooks/useGoogleSignIn';

export function SocialAuthButtons() {
  const { continueAsGuest } = useAuth();
  const google = useGoogleSignIn();
  const apple = useAppleSignIn();

  return (
    <Stack space="sm">
      {google.isAvailable ? (
        <Button
          accessibilityLabel="Continue with Google"
          disabled={google.signInDisabled}
          loading={google.isLoading}
          onPress={google.signIn}
          variant="secondary"
        >
          Continue with Google
        </Button>
      ) : null}

      {Platform.OS === 'ios' && apple.isAvailable ? (
        <Button
          accessibilityLabel="Continue with Apple"
          loading={apple.isLoading}
          onPress={apple.signIn}
          variant="secondary"
        >
          Continue with Apple
        </Button>
      ) : null}

      <Button
        accessibilityLabel="Continue as guest"
        onPress={continueAsGuest}
        variant="ghost"
      >
        Continue as Guest
      </Button>
    </Stack>
  );
}

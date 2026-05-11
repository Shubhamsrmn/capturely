import { Link } from 'expo-router';
import { Pressable } from 'react-native';
import { useState } from 'react';

import { useAuth } from '@/features/auth/hooks/useAuth';
import { Button, Card, Input, Screen, Stack, Text } from '@/shared/ui';

export function RegisterScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('new-user@capturely.app');
  const [password, setPassword] = useState('');

  return (
    <Screen scroll>
      <Stack className="flex-1" justify="center" space="2xl">
        <Stack space="xs">
          <Text variant="display">Create account</Text>
          <Text color="secondary">
            This screen now uses the shared tokens, typography, and form
            primitives without touching auth behavior.
          </Text>
        </Stack>

        <Card variant="elevated">
          <Stack space="lg">
            <Input
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="email-address"
              label="Email"
              onChangeText={setEmail}
              placeholder="you@capturely.app"
              value={email}
            />
            <Input
              label="Password"
              onChangeText={setPassword}
              placeholder="Choose a password"
              secureTextEntry
              value={password}
              helperText="The provider still creates a local development session."
            />
            <Button
              disabled={!email.trim()}
              onPress={() => signIn({ email, password })}
            >
              Create account
            </Button>
          </Stack>
        </Card>

        <Link asChild href="/(auth)/login">
          <Pressable>
            <Text align="center" color="accent" variant="bodySmall">
              Already have an account?
            </Text>
          </Pressable>
        </Link>
      </Stack>
    </Screen>
  );
}

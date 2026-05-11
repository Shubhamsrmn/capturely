import { Link } from 'expo-router';
import { Pressable } from 'react-native';
import { useState } from 'react';

import { useAuth } from '@/features/auth/hooks/useAuth';
import { Button, Card, Input, Screen, Stack, Text } from '@/shared/ui';

export function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('user@capturely.app');
  const [password, setPassword] = useState('');

  return (
    <Screen scroll>
      <Stack className="flex-1" justify="center" space="2xl">
        <Stack space="xs">
          <Text variant="display">Welcome back</Text>
          <Text color="secondary">
            Sign in with the existing auth flow, now sitting on the shared UI
            system.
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
              placeholder="••••••••"
              secureTextEntry
              value={password}
              helperText="The current development auth provider still resolves locally."
            />
            <Button
              disabled={!email.trim()}
              onPress={() => signIn({ email, password })}
            >
              Sign in
            </Button>
          </Stack>
        </Card>

        <Link asChild href="/(auth)/register">
          <Pressable>
            <Text align="center" color="accent" variant="bodySmall">
              Create an account
            </Text>
          </Pressable>
        </Link>
      </Stack>
    </Screen>
  );
}

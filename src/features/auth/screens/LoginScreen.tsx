import { Link, router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { Pressable } from 'react-native';

import { Button, Input, Stack, Text } from '@/shared/ui';

import { AuthErrorMessage } from '../components/AuthErrorMessage';
import { AuthFormShell } from '../components/AuthFormShell';
import { SocialAuthButtons } from '../components/SocialAuthButtons';
import { useAuth } from '../hooks/useAuth';
import { SignInCredentialsSchema } from '../schemas/auth-schemas';
import type { SignInCredentials } from '../types/auth';

export function LoginScreen() {
  const { error, signIn } = useAuth();
  const {
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
    setError,
  } = useForm<SignInCredentials>({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  async function onSubmit(values: SignInCredentials) {
    const parsed = SignInCredentialsSchema.safeParse(values);

    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];

        if (field === 'email' || field === 'password') {
          setError(field, { message: issue.message });
        }
      }

      return;
    }

    try {
      await signIn(parsed.data);
      router.replace('/(app)/(tabs)');
    } catch (authError) {
      setError('root', {
        message:
          authError instanceof Error
            ? authError.message
            : 'Unable to sign in. Try again.',
      });
    }
  }

  return (
    <AuthFormShell
      title="Welcome back"
      subtitle="Sign in to sync your Capturely workspace across devices."
      footer={
        <Link asChild href="/(auth)/register">
          <Pressable accessibilityRole="link">
            <Text align="center" color="accent" variant="bodySmall">
              Create an account
            </Text>
          </Pressable>
        </Link>
      }
    >
      <Stack space="lg">
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, value } }) => (
            <Input
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect={false}
              keyboardType="email-address"
              label="Email"
              onChangeText={onChange}
              placeholder="you@example.com"
              textContentType="emailAddress"
              value={value}
              error={errors.email?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, value } }) => (
            <Input
              autoComplete="password"
              label="Password"
              onChangeText={onChange}
              placeholder="Password"
              secureTextEntry
              textContentType="password"
              value={value}
              error={errors.password?.message}
            />
          )}
        />
        <AuthErrorMessage message={errors.root?.message ?? error} />
        <Button loading={isSubmitting} onPress={handleSubmit(onSubmit)}>
          Sign in
        </Button>
      </Stack>

      <SocialAuthButtons />
    </AuthFormShell>
  );
}

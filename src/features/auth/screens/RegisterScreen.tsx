import { Link, router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { Pressable } from 'react-native';

import { Button, Input, Stack, Text } from '@/components';

import { AuthErrorMessage } from '../components/AuthErrorMessage';
import { AuthFormShell } from '../components/AuthFormShell';
import { SocialAuthButtons } from '../components/SocialAuthButtons';
import { useAuth } from '../hooks/useAuth';
import { SignUpCredentialsSchema } from '../schemas/auth-schemas';
import type { SignUpCredentials } from '../types/auth';

export function RegisterScreen() {
  const { error, signUp } = useAuth();
  const {
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
    setError,
  } = useForm<SignUpCredentials>({
    defaultValues: {
      displayName: '',
      email: '',
      password: '',
    },
  });

  async function onSubmit(values: SignUpCredentials) {
    const parsed = SignUpCredentialsSchema.safeParse(values);

    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];

        if (
          field === 'displayName' ||
          field === 'email' ||
          field === 'password'
        ) {
          setError(field, { message: issue.message });
        }
      }

      return;
    }

    try {
      await signUp(parsed.data);
      router.replace('/(app)/(tabs)');
    } catch (authError) {
      setError('root', {
        message:
          authError instanceof Error
            ? authError.message
            : 'Unable to create your account. Try again.',
      });
    }
  }

  return (
    <AuthFormShell
      title="Create account"
      subtitle="Start with an email account or use a provider you can link later."
      footer={
        <Link asChild href="/(auth)/login">
          <Pressable accessibilityRole="link">
            <Text align="center" color="accent" variant="bodySmall">
              Already have an account?
            </Text>
          </Pressable>
        </Link>
      }
    >
      <Stack space="lg">
        <Controller
          control={control}
          name="displayName"
          render={({ field: { onChange, value } }) => (
            <Input
              autoComplete="name"
              label="Name"
              onChangeText={onChange}
              placeholder="Your name"
              textContentType="name"
              value={value}
              error={errors.displayName?.message}
            />
          )}
        />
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
              autoComplete="new-password"
              label="Password"
              onChangeText={onChange}
              placeholder="At least 8 characters"
              secureTextEntry
              textContentType="newPassword"
              value={value}
              error={errors.password?.message}
            />
          )}
        />
        <AuthErrorMessage message={errors.root?.message ?? error} />
        <Button loading={isSubmitting} onPress={handleSubmit(onSubmit)}>
          Create account
        </Button>
      </Stack>

      <SocialAuthButtons />
    </AuthFormShell>
  );
}

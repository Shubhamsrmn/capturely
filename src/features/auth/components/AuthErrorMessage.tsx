import { Text } from '@/components';

type AuthErrorMessageProps = {
  message?: string | null;
};

export function AuthErrorMessage({ message }: AuthErrorMessageProps) {
  if (!message) {
    return null;
  }

  return (
    <Text accessibilityRole="alert" color="danger" variant="bodySmall">
      {message}
    </Text>
  );
}

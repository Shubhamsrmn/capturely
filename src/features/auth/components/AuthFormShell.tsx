import type { PropsWithChildren } from 'react';

import { Card, Screen, Stack, Text } from '@/components';

type AuthFormShellProps = PropsWithChildren<{
  footer: React.ReactNode;
  subtitle: string;
  title: string;
}>;

export function AuthFormShell({
  children,
  footer,
  subtitle,
  title,
}: AuthFormShellProps) {
  return (
    <Screen scroll>
      <Stack className="flex-1" justify="center" space="2xl">
        <Stack space="xs">
          <Text variant="display">{title}</Text>
          <Text color="secondary">{subtitle}</Text>
        </Stack>

        <Card variant="elevated">
          <Stack space="lg">{children}</Stack>
        </Card>

        {footer}
      </Stack>
    </Screen>
  );
}

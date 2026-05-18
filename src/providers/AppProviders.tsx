import type { PropsWithChildren } from 'react';

import { AuthProvider } from '@/features/auth';
import { AppBootstrap, ThemeProvider } from '@/shared/theme';

import { QueryProvider } from './QueryProvider';

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <AppBootstrap>
      <ThemeProvider>
        <QueryProvider>
          <AuthProvider>{children}</AuthProvider>
        </QueryProvider>
      </ThemeProvider>
    </AppBootstrap>
  );
}

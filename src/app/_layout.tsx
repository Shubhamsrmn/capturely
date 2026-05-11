import '../../global.css';

import { Slot } from 'expo-router';

import { AuthProvider } from '@/features/auth/services/auth-context';
import { AppBootstrap, ThemeProvider } from '@/shared/theme';

export default function RootLayout() {
  return (
    <AppBootstrap>
      <ThemeProvider>
        <AuthProvider>
          <Slot />
        </AuthProvider>
      </ThemeProvider>
    </AppBootstrap>
  );
}

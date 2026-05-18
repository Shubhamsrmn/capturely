import '../../global.css';

import { Slot } from 'expo-router';

import { AppProviders } from '@/providers';
export { RouteErrorBoundary as ErrorBoundary } from '@/shared/ui';

export default function RootLayout() {
  return (
    <AppProviders>
      <Slot />
    </AppProviders>
  );
}

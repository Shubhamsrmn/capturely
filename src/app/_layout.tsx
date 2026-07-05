import '../../global.css';

import { Slot } from 'expo-router';

import { AppProviders } from '@/providers';
export { ErrorBoundary } from '@/components';

export default function RootLayout() {
  return (
    <AppProviders>
      <Slot />
    </AppProviders>
  );
}

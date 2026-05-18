import * as SecureStore from 'expo-secure-store';

import { useAuthStore } from './auth-store';

describe('auth store', () => {
  beforeEach(() => {
    useAuthStore.setState({ session: null, status: 'idle' });
    jest.clearAllMocks();
  });

  it('hydrates anonymous state when no stored session exists', async () => {
    jest.mocked(SecureStore.getItemAsync).mockResolvedValue(null);

    await useAuthStore.getState().hydrate();

    expect(useAuthStore.getState().status).toBe('anonymous');
    expect(useAuthStore.getState().session).toBeNull();
  });
});

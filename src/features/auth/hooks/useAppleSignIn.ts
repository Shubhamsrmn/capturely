import * as AppleAuthentication from 'expo-apple-authentication';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

import { useAuth } from './useAuth';

export function useAppleSignIn() {
  const { signInWithApple } = useAuth();
  const [isAvailable, setIsAvailable] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (Platform.OS !== 'ios') {
      setIsAvailable(false);
      return;
    }

    void AppleAuthentication.isAvailableAsync().then(setIsAvailable);
  }, []);

  return {
    isAvailable,
    isLoading,
    signIn: async () => {
      setIsLoading(true);

      try {
        await signInWithApple();
      } finally {
        setIsLoading(false);
      }
    },
  };
}

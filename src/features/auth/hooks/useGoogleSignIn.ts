import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { useEffect, useState } from 'react';

import { googleOAuthConfig } from '@/core';

import { useAuth } from './useAuth';

WebBrowser.maybeCompleteAuthSession();

const googleRequestConfig = {
  scopes: ['openid', 'profile', 'email'],
  ...(googleOAuthConfig.androidClientId
    ? { androidClientId: googleOAuthConfig.androidClientId }
    : {}),
  ...(googleOAuthConfig.iosClientId
    ? { iosClientId: googleOAuthConfig.iosClientId }
    : {}),
  ...(googleOAuthConfig.webClientId
    ? { webClientId: googleOAuthConfig.webClientId }
    : {}),
};

export function useGoogleSignIn() {
  const { signInWithGoogle } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [request, response, promptAsync] =
    Google.useIdTokenAuthRequest(googleRequestConfig);

  useEffect(() => {
    if (!response) {
      return;
    }

    async function completeGoogleSignIn() {
      if (response?.type !== 'success') {
        setIsLoading(false);
        return;
      }

      const idToken = response.params.id_token;
      const accessToken = response.authentication?.accessToken;

      if (!idToken) {
        setIsLoading(false);
        throw new Error('Google did not return an identity token.');
      }

      await signInWithGoogle(idToken, accessToken);
      setIsLoading(false);
    }

    void completeGoogleSignIn();
  }, [response, signInWithGoogle]);

  return {
    isAvailable: Boolean(googleOAuthConfig.webClientId),
    isLoading,
    signIn: async () => {
      setIsLoading(true);
      const result = await promptAsync();

      if (result.type !== 'success') {
        setIsLoading(false);
      }
    },
    signInDisabled: !request || isLoading,
  };
}

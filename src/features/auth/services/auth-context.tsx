import type { PropsWithChildren } from 'react';
import { createContext, useEffect, useMemo } from 'react';

import { useAuthStore } from '../state/auth-store';
import type { AuthContextValue } from '../types/auth';

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const hydrate = useAuthStore((state) => state.hydrate);
  const continueAsGuest = useAuthStore((state) => state.startGuestSession);
  const error = useAuthStore((state) => state.error);
  const session = useAuthStore((state) => state.session);
  const signIn = useAuthStore((state) => state.signIn);
  const signInWithApple = useAuthStore((state) => state.signInWithApple);
  const signInWithGoogle = useAuthStore((state) => state.signInWithGoogle);
  const signOut = useAuthStore((state) => state.signOut);
  const signUp = useAuthStore((state) => state.signUp);
  const status = useAuthStore((state) => state.status);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  const value = useMemo<AuthContextValue>(
    () => ({
      continueAsGuest,
      error,
      isAuthenticated: status === 'authenticated',
      isGuest: status === 'guest',
      isLoading: status === 'idle' || status === 'hydrating',
      session,
      signIn,
      signInWithApple,
      signInWithGoogle,
      signOut,
      signUp,
      user: session?.user ?? null,
    }),
    [
      continueAsGuest,
      error,
      session,
      signIn,
      signInWithApple,
      signInWithGoogle,
      signOut,
      signUp,
      status,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

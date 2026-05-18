import { create } from 'zustand';

import { queryClient, registerTokenProvider } from '@/core';

import {
  clearStoredAuthSession,
  getStoredAuthSession,
  storeAuthenticatedSession,
  storeGuestSession,
} from '../services/auth-session-service';
import {
  refreshCurrentFirebaseSession,
  signInWithApple,
  signInWithEmail,
  signInWithGoogleToken,
  signOutFromFirebase,
  signUpWithEmail,
  subscribeToFirebaseAuth,
} from '../services/firebase-auth-service';
import type {
  AuthSession,
  AuthStatus,
  GuestSession,
  SignInCredentials,
  SignUpCredentials,
} from '../types/auth';
import { normalizeAuthError } from '../utils/auth-errors';
import { mapFirebaseUserToSession } from '../utils/auth-mappers';

function createGuestId(): string {
  if (globalThis.crypto?.randomUUID) {
    return `guest_${globalThis.crypto.randomUUID()}`;
  }

  return `guest_${Date.now().toString(36)}_${Math.random()
    .toString(36)
    .slice(2)}`;
}

type AuthState = {
  error: string | null;
  hasAuthObserver: boolean;
  hydrate: () => Promise<void>;
  refreshSession: () => Promise<AuthSession | null>;
  session: AuthSession | null;
  signIn: (credentials: SignInCredentials) => Promise<void>;
  signInWithApple: () => Promise<void>;
  signInWithGoogle: (idToken: string, accessToken?: string) => Promise<void>;
  signOut: () => Promise<void>;
  signUp: (credentials: SignUpCredentials) => Promise<void>;
  startGuestSession: () => Promise<void>;
  status: AuthStatus;
};

function createGuestSession(): GuestSession {
  const createdAt = new Date().toISOString();
  const id = createGuestId();

  return {
    createdAt,
    kind: 'guest',
    upgradeIntent: false,
    user: {
      createdAt,
      displayName: 'Guest',
      id,
      isUpgradeable: true,
      kind: 'guest',
    },
  };
}

function resolveStatus(session: AuthSession | null): AuthStatus {
  if (!session) {
    return 'anonymous';
  }

  return session.kind === 'guest' ? 'guest' : 'authenticated';
}

async function persistSession(session: AuthSession): Promise<void> {
  if (session.kind === 'authenticated') {
    await storeAuthenticatedSession(session);
    return;
  }

  storeGuestSession(session);
}

async function setAuthenticatedSession(session: AuthSession): Promise<void> {
  await persistSession(session);
  useAuthStore.setState({
    error: null,
    session,
    status: resolveStatus(session),
  });
}

export const useAuthStore = create<AuthState>((set, get) => ({
  error: null,
  hasAuthObserver: false,
  hydrate: async () => {
    if (get().status === 'hydrating') {
      return;
    }

    set({ error: null, status: 'hydrating' });

    if (!get().hasAuthObserver) {
      subscribeToFirebaseAuth((user) => {
        if (!user) {
          return;
        }

        void mapFirebaseUserToSession(user, 'password')
          .then(setAuthenticatedSession)
          .catch((error: unknown) => {
            set({ error: normalizeAuthError(error) });
          });
      });
      set({ hasAuthObserver: true });
    }

    const session = await getStoredAuthSession();

    set({
      session,
      status: resolveStatus(session),
    });
  },
  refreshSession: async () => {
    const currentSession = get().session ?? (await getStoredAuthSession());

    if (!currentSession || currentSession.kind === 'guest') {
      return currentSession;
    }

    const refreshedSession = await refreshCurrentFirebaseSession();

    if (!refreshedSession) {
      return currentSession;
    }

    const nextSession = {
      ...refreshedSession,
      provider: currentSession.provider,
    };

    await storeAuthenticatedSession(nextSession);
    set({ error: null, session: nextSession, status: 'authenticated' });

    return nextSession;
  },
  session: null,
  signIn: async (credentials) => {
    set({ error: null });

    try {
      const session = await signInWithEmail(credentials);

      await storeAuthenticatedSession(session);
      set({ session, status: 'authenticated' });
    } catch (error) {
      const message = normalizeAuthError(error);

      set({ error: message });
      throw new Error(message);
    }
  },
  signInWithApple: async () => {
    set({ error: null });

    try {
      const session = await signInWithApple();

      await storeAuthenticatedSession(session);
      set({ session, status: 'authenticated' });
    } catch (error) {
      const message = normalizeAuthError(error);

      set({ error: message });
      throw new Error(message);
    }
  },
  signInWithGoogle: async (idToken, accessToken) => {
    set({ error: null });

    try {
      const session = await signInWithGoogleToken(idToken, accessToken);

      await storeAuthenticatedSession(session);
      set({ session, status: 'authenticated' });
    } catch (error) {
      const message = normalizeAuthError(error);

      set({ error: message });
      throw new Error(message);
    }
  },
  signOut: async () => {
    try {
      await signOutFromFirebase();
    } catch {
      // Local cleanup must win even when Firebase is unreachable.
    }

    await clearStoredAuthSession();
    queryClient.clear();
    set({ error: null, session: null, status: 'anonymous' });
  },
  signUp: async (credentials) => {
    set({ error: null });

    try {
      const session = await signUpWithEmail(credentials);

      await storeAuthenticatedSession(session);
      set({ session, status: 'authenticated' });
    } catch (error) {
      const message = normalizeAuthError(error);

      set({ error: message });
      throw new Error(message);
    }
  },
  startGuestSession: async () => {
    const session = createGuestSession();

    storeGuestSession(session);
    queryClient.clear();
    set({ error: null, session, status: 'guest' });
  },
  status: 'idle',
}));

registerTokenProvider({
  clearTokens: clearStoredAuthSession,
  getAccessToken: async () => {
    const session =
      useAuthStore.getState().session ?? (await getStoredAuthSession());

    return session?.kind === 'authenticated' ? session.accessToken : null;
  },
  getRefreshToken: async () => {
    const session =
      useAuthStore.getState().session ?? (await getStoredAuthSession());

    return session?.kind === 'authenticated'
      ? (session.refreshToken ?? null)
      : null;
  },
  refreshTokens: async () => {
    const session = await useAuthStore.getState().refreshSession();

    if (!session || session.kind === 'guest') {
      return null;
    }

    return {
      accessToken: session.accessToken,
      ...(session.refreshToken ? { refreshToken: session.refreshToken } : {}),
    };
  },
});

import {
  deleteSecureItem,
  deleteStorageItem,
  getSecureItem,
  getStorageItem,
  setSecureItem,
  setStorageItem,
} from '@/core';

import {
  AuthenticatedSessionSchema,
  GuestSessionSchema,
} from '../schemas/auth-schemas';
import type {
  AuthenticatedSession,
  AuthSession,
  GuestSession,
} from '../types/auth';

const AUTH_TOKENS_KEY = 'auth.tokens';
const AUTH_USER_KEY = 'auth.user';
const GUEST_SESSION_KEY = 'auth.guest-session';

const TokenStorageSchema = AuthenticatedSessionSchema.pick({
  accessToken: true,
  expiresAt: true,
  provider: true,
  refreshToken: true,
});

export async function getStoredAuthenticatedSession(): Promise<AuthenticatedSession | null> {
  const tokens = await getSecureItem(AUTH_TOKENS_KEY, TokenStorageSchema);
  const user = getStorageItem(
    AUTH_USER_KEY,
    AuthenticatedSessionSchema.shape.user,
  );

  if (!tokens || !user) {
    return null;
  }

  return AuthenticatedSessionSchema.parse({
    ...tokens,
    kind: 'authenticated',
    user,
  });
}

export function getStoredGuestSession(): GuestSession | null {
  return getStorageItem(GUEST_SESSION_KEY, GuestSessionSchema);
}

export async function getStoredAuthSession(): Promise<AuthSession | null> {
  return getStoredGuestSession() ?? (await getStoredAuthenticatedSession());
}

export async function storeAuthenticatedSession(
  session: AuthenticatedSession,
): Promise<void> {
  await setSecureItem(AUTH_TOKENS_KEY, {
    accessToken: session.accessToken,
    expiresAt: session.expiresAt,
    provider: session.provider,
    refreshToken: session.refreshToken,
  });
  setStorageItem(AUTH_USER_KEY, session.user);
  deleteStorageItem(GUEST_SESSION_KEY);
}

export function storeGuestSession(session: GuestSession): void {
  deleteStorageItem(AUTH_USER_KEY);
  setStorageItem(GUEST_SESSION_KEY, session);
}

export async function clearStoredAuthSession(): Promise<void> {
  await deleteSecureItem(AUTH_TOKENS_KEY);
  deleteStorageItem(AUTH_USER_KEY);
  deleteStorageItem(GUEST_SESSION_KEY);
}

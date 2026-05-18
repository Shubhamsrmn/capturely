import type { User } from 'firebase/auth';

import type {
  AuthenticatedSession,
  AuthenticatedUser,
  AuthProvider,
  AuthResponseDto,
  RefreshTokenResponseDto,
} from '../types/auth';

export function mapFirebaseUserToDomainUser(user: User): AuthenticatedUser {
  const email = user.email;

  if (!email) {
    throw new Error('Firebase account is missing an email address.');
  }

  return {
    avatarUrl: user.photoURL,
    displayName: user.displayName,
    email,
    emailVerified: user.emailVerified,
    id: user.uid,
    kind: 'authenticated',
    providerIds: user.providerData.map((provider) => provider.providerId),
    roles: ['user'],
  };
}

export async function mapFirebaseUserToSession(
  user: User,
  provider: AuthProvider,
): Promise<AuthenticatedSession> {
  const tokenResult = await user.getIdTokenResult();

  return {
    accessToken: tokenResult.token,
    expiresAt: tokenResult.expirationTime
      ? new Date(tokenResult.expirationTime).toISOString()
      : null,
    kind: 'authenticated',
    provider,
    refreshToken: user.refreshToken,
    user: mapFirebaseUserToDomainUser(user),
  };
}

export function mapAuthResponseToSession(
  dto: AuthResponseDto,
): AuthenticatedSession {
  return {
    accessToken: dto.access_token,
    expiresAt: null,
    kind: 'authenticated',
    provider: 'password',
    refreshToken: dto.refresh_token,
    user: dto.user,
  };
}

export function mapRefreshResponseToTokens(dto: RefreshTokenResponseDto) {
  return {
    accessToken: dto.access_token,
    refreshToken: dto.refresh_token,
  };
}

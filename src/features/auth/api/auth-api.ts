import { z } from 'zod';

import { apiClient } from '@/core';

import {
  AuthResponseDtoSchema,
  RefreshTokenResponseDtoSchema,
} from '../schemas/auth-schemas';
import type { SignInCredentials } from '../types/auth';

export async function signInRequest(credentials: SignInCredentials) {
  return apiClient.post('/auth/login', credentials, AuthResponseDtoSchema, {
    auth: false,
  });
}

export async function refreshTokenRequest(refreshToken: string) {
  return apiClient.post(
    '/auth/refresh',
    { refreshToken },
    RefreshTokenResponseDtoSchema,
    { auth: false },
  );
}

export async function revokeSessionRequest(refreshToken?: string) {
  return apiClient.post(
    '/auth/logout',
    { refreshToken },
    z.object({ success: z.boolean() }),
    { auth: true },
  );
}

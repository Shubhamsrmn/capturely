import type { z } from 'zod';

import type {
  AuthenticatedSessionSchema,
  AuthenticatedUserSchema,
  AuthProviderSchema,
  AuthResponseDtoSchema,
  AuthRoleSchema,
  AuthSessionSchema,
  AuthUserSchema,
  GuestSessionSchema,
  GuestUserSchema,
  RefreshTokenResponseDtoSchema,
  SignInCredentialsSchema,
  SignUpCredentialsSchema,
} from '../schemas/auth-schemas';

export type AuthRole = z.infer<typeof AuthRoleSchema>;
export type AuthProvider = z.infer<typeof AuthProviderSchema>;
export type AuthenticatedUser = z.infer<typeof AuthenticatedUserSchema>;
export type GuestUser = z.infer<typeof GuestUserSchema>;
export type AuthUser = z.infer<typeof AuthUserSchema>;
export type AuthenticatedSession = z.infer<typeof AuthenticatedSessionSchema>;
export type GuestSession = z.infer<typeof GuestSessionSchema>;
export type AuthSession = z.infer<typeof AuthSessionSchema>;
export type SignInCredentials = z.infer<typeof SignInCredentialsSchema>;
export type SignUpCredentials = z.infer<typeof SignUpCredentialsSchema>;
export type AuthResponseDto = z.infer<typeof AuthResponseDtoSchema>;
export type RefreshTokenResponseDto = z.infer<
  typeof RefreshTokenResponseDtoSchema
>;

export type AuthStatus =
  | 'idle'
  | 'hydrating'
  | 'authenticated'
  | 'guest'
  | 'anonymous';

export type AuthContextValue = {
  continueAsGuest: () => Promise<void>;
  error: string | null;
  isAuthenticated: boolean;
  isGuest: boolean;
  isLoading: boolean;
  session: AuthSession | null;
  signIn: (credentials: SignInCredentials) => Promise<void>;
  signInWithApple: () => Promise<void>;
  signInWithGoogle: (idToken: string, accessToken?: string) => Promise<void>;
  signOut: () => Promise<void>;
  signUp: (credentials: SignUpCredentials) => Promise<void>;
  user: AuthUser | null;
};

import { z } from 'zod';

export const AuthRoleSchema = z.enum(['user', 'admin']);
export const AuthProviderSchema = z.enum(['password', 'google', 'apple']);

export const AuthenticatedUserSchema = z.object({
  avatarUrl: z.string().url().nullable(),
  displayName: z.string().nullable(),
  email: z.string().email(),
  emailVerified: z.boolean(),
  id: z.string().min(1),
  kind: z.literal('authenticated'),
  providerIds: z.array(z.string().min(1)),
  roles: z.array(AuthRoleSchema),
});

export const GuestUserSchema = z.object({
  createdAt: z.string().datetime(),
  displayName: z.string(),
  id: z.string().min(1),
  isUpgradeable: z.literal(true),
  kind: z.literal('guest'),
});

export const AuthUserSchema = z.discriminatedUnion('kind', [
  AuthenticatedUserSchema,
  GuestUserSchema,
]);

export const AuthenticatedSessionSchema = z.object({
  accessToken: z.string().min(1),
  expiresAt: z.string().datetime().nullable(),
  kind: z.literal('authenticated'),
  provider: AuthProviderSchema,
  refreshToken: z.string().min(1).optional(),
  user: AuthenticatedUserSchema,
});

export const GuestSessionSchema = z.object({
  createdAt: z.string().datetime(),
  kind: z.literal('guest'),
  upgradeIntent: z.boolean(),
  user: GuestUserSchema,
});

export const AuthSessionSchema = z.discriminatedUnion('kind', [
  AuthenticatedSessionSchema,
  GuestSessionSchema,
]);

export const SignInCredentialsSchema = z.object({
  email: z.string().trim().toLowerCase().email('Enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
});

export const SignUpCredentialsSchema = SignInCredentialsSchema.extend({
  displayName: z.string().trim().min(2, 'Enter your name.').optional(),
});

export const AuthResponseDtoSchema = z.object({
  access_token: z.string().min(1),
  refresh_token: z.string().min(1).optional(),
  user: AuthenticatedUserSchema,
});

export const RefreshTokenResponseDtoSchema = z.object({
  access_token: z.string().min(1),
  refresh_token: z.string().min(1).optional(),
});

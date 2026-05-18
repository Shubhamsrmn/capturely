import { mapAuthResponseToSession } from './auth-mappers';

describe('auth mappers', () => {
  it('maps API token casing into app session casing', () => {
    expect(
      mapAuthResponseToSession({
        access_token: 'access-token',
        refresh_token: 'refresh-token',
        user: {
          avatarUrl: null,
          displayName: null,
          email: 'user@capturely.app',
          emailVerified: true,
          id: 'user-id',
          kind: 'authenticated',
          providerIds: ['password'],
          roles: ['user'],
        },
      }),
    ).toEqual({
      accessToken: 'access-token',
      expiresAt: null,
      kind: 'authenticated',
      provider: 'password',
      refreshToken: 'refresh-token',
      user: {
        avatarUrl: null,
        displayName: null,
        email: 'user@capturely.app',
        emailVerified: true,
        id: 'user-id',
        kind: 'authenticated',
        providerIds: ['password'],
        roles: ['user'],
      },
    });
  });
});

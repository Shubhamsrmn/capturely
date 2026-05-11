export type AuthRole = 'user' | 'admin';

export type AuthUser = {
  email: string;
  id: string;
  roles: AuthRole[];
};

export type AuthSession = {
  accessToken: string;
  refreshToken?: string;
  user: AuthUser;
};

export type SignInCredentials = {
  email: string;
  password?: string;
};

export type AuthContextValue = {
  isAuthenticated: boolean;
  isLoading: boolean;
  session: AuthSession | null;
  signIn: (credentials: SignInCredentials) => Promise<void>;
  signOut: () => Promise<void>;
  user: AuthUser | null;
};

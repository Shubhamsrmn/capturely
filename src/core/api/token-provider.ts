export type TokenPair = {
  accessToken: string;
  refreshToken?: string | undefined;
};

export type TokenProvider = {
  clearTokens: () => Promise<void>;
  getAccessToken: () => Promise<string | null>;
  getRefreshToken: () => Promise<string | null>;
  refreshTokens: () => Promise<TokenPair | null>;
};

let tokenProvider: TokenProvider | null = null;

export function registerTokenProvider(provider: TokenProvider) {
  tokenProvider = provider;
}

export function getTokenProvider() {
  return tokenProvider;
}

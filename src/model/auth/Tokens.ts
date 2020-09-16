export interface Tokens {
  accessToken: string | null;
  refreshToken: string | null;
  lastUpdate: Date | null;
  accessTokenExpiresIn: Date | null;
  refreshTokenExpiresIn: Date | null;
}

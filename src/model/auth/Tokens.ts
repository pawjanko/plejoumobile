export interface Tokens {
  accessToken: string | null;
  refreshToken: string | null;
  lastUpdate: Date | null;
  accessTokenExpiresIn: number | null;
  refreshTokenExpiresIn: number | null;
}

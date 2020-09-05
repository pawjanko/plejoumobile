import { Tokens } from "../../../model/auth/Tokens";

export interface AuthsState {
  tokens: Tokens;
}

export const STORE_TOKENS = "STORE_TOKENS";
export const REGISTER_USER = "REGISTER_USER";
export const OBTAIN_TOKENS = "OBTAIN_TOKENS";
export const REFRESH_TOKENS = "REFRESH_TOKENS";
export const LOGIN_USER = "LOGIN_USER";

interface OBTAIN_TOKENS {
  type: typeof OBTAIN_TOKENS;
}

interface REFRESH_TOKENS {
  type: typeof REFRESH_TOKENS;
}

interface STORE_TOKENS {
  type: typeof STORE_TOKENS;
  tokens: Tokens;
}

interface REGISTER_USER {
  type: typeof REGISTER_USER;
}

interface LOGIN_USER {
  type: typeof LOGIN_USER;
}

export type AuthActionTypes =
  | STORE_TOKENS
  | REFRESH_TOKENS
  | REGISTER_USER
  | OBTAIN_TOKENS
  | LOGIN_USER;

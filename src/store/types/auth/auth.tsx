import { Tokens } from "../../../model/auth/Tokens";

export interface AuthsState {
  userId: string | null;
  tokens: Tokens;
  isFetchingTokenFromStorage: boolean;
}

export const STORE_TOKENS = "STORE_TOKENS";
export const REGISTER_USER = "REGISTER_USER";
export const REGISTER_USER_FAILED = "REGISTER_USER_FAILED";
export const OBTAIN_TOKENS = "OBTAIN_TOKENS";
export const OBTAIN_TOKENS_FAILED = "OBTAIN_TOKENS_FAILED";
export const REFRESH_TOKENS = "REFRESH_TOKENS";
export const LOGIN_USER = "LOGIN_USER";
export const FETCH_TOKENS_FROM_STORAGE = "FETCH_TOKENS_FROM_STORAGE ";
export const EMPTY_STORAGE = "EMPTY_STORAGE";
export const STORED_TOKENS_EXPIRED = "STORED_TOKENS_EXPIRED";
export const RESET_PASSWORD = "RESET_PASSWORD";
export const RESET_PASSWORD_FAILED = "RESET_PASSWORD_FAILED";
export const CHANGE_PASSWORD = "CHANGE_PASSWORD";
export const CHANGE_PASSWORD_FAILED = "CHANGE_PASSWORD_FAILED";
export const LOGOUT = "LOGOUT";

interface OBTAIN_TOKENS {
  type: typeof OBTAIN_TOKENS;
}

interface OBTAIN_TOKENS_FAILED {
  type: typeof OBTAIN_TOKENS_FAILED;
}

interface REFRESH_TOKENS {
  type: typeof REFRESH_TOKENS;
}

interface STORE_TOKENS {
  type: typeof STORE_TOKENS;
  userId: string | null;
  tokens: Tokens;
  isFetchingTokenFromStorage: boolean;
}

interface REGISTER_USER {
  type: typeof REGISTER_USER;
}

interface REGISTER_USER_FAILED {
  type: typeof REGISTER_USER_FAILED;
}

interface LOGIN_USER {
  type: typeof LOGIN_USER;
}

interface FETCH_TOKENS_FROM_STORAGE {
  type: typeof FETCH_TOKENS_FROM_STORAGE;
}

interface EMPTY_STORAGE {
  type: typeof EMPTY_STORAGE;
  isFetchingTokenFromStorage: boolean;
}

interface STORED_TOKENS_EXPIRED {
  type: typeof STORED_TOKENS_EXPIRED;
  isFetchingTokenFromStorage: boolean;
}

interface RESET_PASSWORD {
  type: typeof RESET_PASSWORD;
}

interface RESET_PASSWORD_FAILED {
  type: typeof RESET_PASSWORD_FAILED;
}

interface CHANGE_PASSWORD {
  type: typeof CHANGE_PASSWORD;
}

interface CHANGE_PASSWORD_FAILED {
  type: typeof CHANGE_PASSWORD_FAILED;
}

interface LOGOUT {
  type: typeof LOGOUT;
}

export type AuthActionTypes =
  | STORE_TOKENS
  | REFRESH_TOKENS
  | REGISTER_USER
  | REGISTER_USER_FAILED
  | OBTAIN_TOKENS
  | OBTAIN_TOKENS_FAILED
  | LOGIN_USER
  | FETCH_TOKENS_FROM_STORAGE
  | EMPTY_STORAGE
  | STORED_TOKENS_EXPIRED
  | RESET_PASSWORD
  | RESET_PASSWORD_FAILED
  | CHANGE_PASSWORD
  | CHANGE_PASSWORD_FAILED
  | LOGOUT;

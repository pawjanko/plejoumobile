import { User } from "../../../model/user/User";

export interface UserState {
  user: User;
  error: boolean;
}

export const FETCH_USER = "FETCH_USER";
export const STORE_USER = "STORE_USER";
export const FETCH_USER_FAILED = "FETCH_USER_FAILED";
export const CHANGE_USER_DATA = "CHANGE_USER_DATA";
export const CHANGE_USER_DATA_FAILED = "CHANGE_USER_DATA_FAILED";

interface FETCH_USER {
  type: typeof FETCH_USER;
}

interface STORE_USER {
  type: typeof STORE_USER;
  user: User;
}
interface FETCH_USER_FAILED {
  type: typeof FETCH_USER_FAILED;
}
interface CHANGE_USER_DATA {
  type: typeof CHANGE_USER_DATA;
}
interface CHANGE_USER_DATA_FAILED {
  type: typeof CHANGE_USER_DATA_FAILED;
}

export type UserActionTypes =
  | FETCH_USER
  | FETCH_USER_FAILED
  | STORE_USER
  | CHANGE_USER_DATA
  | CHANGE_USER_DATA_FAILED;

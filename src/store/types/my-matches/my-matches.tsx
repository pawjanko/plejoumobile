import { Match } from "../../../model/match/Match";

export interface MyMatchesState {
  activeMatches: Match[];
  finishedMatches: Match[];
  error: boolean;
}

export const FETCH_USER_MATCHES = "FETCH_USER_MATCHES";
export const STORE_USER_MATCHES = "STORE_USER_MATCHES";
export const FETCH_USER_MATCHES_FAILED = "FETCH_USER_MATCHES_FAILED";

interface FETCH_USER_MATCHES {
  type: typeof FETCH_USER_MATCHES;
}

interface STORE_USER_MATCHES {
  type: typeof STORE_USER_MATCHES;
  matches: Match[];
}

interface FETCH_USER_MATCHES_FAILED {
  type: typeof FETCH_USER_MATCHES_FAILED;
}

export type MyMatchesActionTypes =
  | STORE_USER_MATCHES
  | FETCH_USER_MATCHES
  | FETCH_USER_MATCHES_FAILED;

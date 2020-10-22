import { SortingOption } from "../../../model/match/SortingOption";
import { Match } from "../../../model/match/Match";
import { Coordinates } from "../../../model/user/Coordinates";

export interface MatchesState {
  matches: Match[]; // TODO should not we use MatchDto here?
  userLocation: Coordinates;
  error: boolean;
}

export const FETCH_MATCHES = "FETCH_MATCHES";
export const SORT_MATCHES = "SORT_MATCHES";
export const STORE_MATCHES = "STORE_MATCHES";
export const FETCH_MATCHES_FAILED = "FETCH_MATCHES_FAILED";
export const STORE_USER_LOCATION = "STORE_USER_LOCATION";
export const FETCH_USER_LOCATION_FAILED = "FETCH_USER_LOCATION_FAILED";
export const VERIFY_LOCATION_PERMISSION = "VERIFY_LOCATION_PERMISSION";
export const CREATE_MATCH = "CREATE_MATCH";
export const CREATE_MATCH_FAILED = "CREATE_MATCH_FAILED";

interface FETCH_MATCHES {
  type: typeof FETCH_MATCHES;
}

interface SORT_MATCHES {
  type: typeof SORT_MATCHES;
  sortingOption: SortingOption;
}

interface STORE_MATCHES {
  type: typeof STORE_MATCHES;
  matches: Match[];
}

interface FETCH_MATCHES_FAILED {
  type: typeof FETCH_MATCHES_FAILED;
}

interface STORE_USER_LOCATION {
  type: typeof STORE_USER_LOCATION;
  userLocation: Coordinates;
}

interface FETCH_USER_LOCATION_FAILED {
  type: typeof FETCH_USER_LOCATION_FAILED;
}

interface VERIFY_LOCATION_PERMISSION {
  type: typeof VERIFY_LOCATION_PERMISSION;
}

interface CREATE_MATCH {
  type: typeof CREATE_MATCH;
}

interface CREATE_MATCH_FAILED {
  type: typeof CREATE_MATCH_FAILED;
}

export type MatchesActionTypes =
  | SORT_MATCHES
  | STORE_MATCHES
  | FETCH_MATCHES_FAILED
  | FETCH_MATCHES
  | STORE_USER_LOCATION
  | FETCH_USER_LOCATION_FAILED
  | VERIFY_LOCATION_PERMISSION
  | CREATE_MATCH
  | CREATE_MATCH_FAILED;

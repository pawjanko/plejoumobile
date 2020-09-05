import { SortingOption } from "../../../model/match/SortingOption";
import { Match } from "../../../model/match/Match";

export interface MatchesState {
  matches: Match[]; // TODO should not we use MatchDto here?
  error: boolean;
}

export const FETCH_MATCHES = "FETCH_MATCHES";
export const SORT_MATCHES = "SORT_MATCHES";
export const STORE_MATCHES = "STORE_MATCHES";
export const FETCH_MATCHES_FAILED = "FETCH_MATCHES_FAILED";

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

export type MatchesActionTypes =
  | SORT_MATCHES
  | STORE_MATCHES
  | FETCH_MATCHES_FAILED
  | FETCH_MATCHES;

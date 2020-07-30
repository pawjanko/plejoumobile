import { SortingOption } from "../../model/match/SortingOption";
import { Match } from "../../model/match/Match";

export interface MatchesState {
  matches: Match[];
  error: boolean;
}

export const SORT_MATCHES = "SORT_MATCHES";
export const FETCH_MATCHES = "FETCH_MATCHES";
export const FETCH_MATCHES_FAILED = "FETCH_MATCHES_FAILED";

interface SORT_MATCHES {
  type: typeof SORT_MATCHES;
  sortingOption: SortingOption;
}

interface FETCH_MATCHES {
  type: typeof FETCH_MATCHES;
  matches: Match[];
}

interface FETCH_MATCHES_FAILED {
  type: typeof FETCH_MATCHES_FAILED;
}

export type MatchesActionTypes =
  | SORT_MATCHES
  | FETCH_MATCHES
  | FETCH_MATCHES_FAILED;

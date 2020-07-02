import { SortingOption } from "../../model/match/SortingOption";
import { Match } from "../../model/match/Match";

export interface MatchesState {
  matches: Match[];
}

export const SORT_MATCHES = "SORT_MATCHES";

interface SORT_MATCHES {
  type: typeof SORT_MATCHES;
  sortingOption: SortingOption;
}

export type MatchesActionTypes = SORT_MATCHES;

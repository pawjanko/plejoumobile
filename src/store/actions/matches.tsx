import { SortingOption } from "../../model/match/SortingOption";
import { SORT_MATCHES, MatchesActionTypes } from "../types/matches";

export const sortMatches = (
  sortingOption: SortingOption
): MatchesActionTypes => {
  return {
    type: SORT_MATCHES,
    sortingOption: sortingOption,
  };
};

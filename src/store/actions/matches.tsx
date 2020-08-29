import { SortingOption } from "../../model/match/SortingOption";
import {
  STORE_MATCHES,
  FETCH_MATCHES_FAILED,
  MatchesActionTypes,
  SORT_MATCHES,
  FETCH_MATCHES,
} from "../types/matches";
import { execWithTimeout } from "../../transport/utils";
import { getMatches } from "../../transport/api";

export const fetchMatches = () => {
  //TODO define types of ThunkActions
  return async (dispatch: any) => {
    dispatch({ type: FETCH_MATCHES });
    try {
      //TODO for development purpose, host will be our server's address probably dynamic variable
      const response = await execWithTimeout(getMatches);
      if (!response.ok) {
        throw new Error("Not a valid response");
      }
      const responseData = await response.json();
      dispatch({
        type: STORE_MATCHES,
        matches: responseData,
      });
    } catch (error) {
      dispatch({
        type: FETCH_MATCHES_FAILED,
      });
    }
  };
};

export const sortMatches = (
  sortingOption: SortingOption
): MatchesActionTypes => {
  return {
    type: SORT_MATCHES,
    sortingOption: sortingOption,
  };
};

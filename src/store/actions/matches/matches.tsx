import { SortingOption } from "../../../model/match/SortingOption";
import {
  FETCH_MATCHES,
  FETCH_MATCHES_FAILED,
  MatchesActionTypes,
  SORT_MATCHES,
  STORE_MATCHES,
} from "../../types/matches/matches";
import { getMatches } from "../../../transport/api/matchApi";

export const fetchMatches = () => {
  //TODO define types of ThunkActions
  return async (dispatch: any) => {
    dispatch({ type: FETCH_MATCHES });
    try {
      //TODO for development purpose, host will be our server's address probably dynamic variable
      const response = await getMatches();
      if (response.status !== 200) {
        throw new Error("Not a valid response");
      }
      const responseData = await response.data;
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

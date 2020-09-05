import {
  FETCH_MATCH_DETAILS,
  FETCH_MATCH_DETAILS_FAILED,
  STORE_MATCH_DETAILS,
} from "../../types/match-details/match-details";
import { getMatchDetails } from "../../../transport/api/matchApi";

export const fetchMatchDetails = (id: string) => {
  return async (dispatch: any) => {
    dispatch({
      type: FETCH_MATCH_DETAILS,
    });
    try {
      const response = await getMatchDetails(id);
      if (response.status !== 200) {
        throw new Error("Not a valid response");
      }
      const responseData = await response.data;
      dispatch({
        type: STORE_MATCH_DETAILS,
        matchDetails: responseData,
      });
    } catch (error) {
      dispatch({
        type: FETCH_MATCH_DETAILS_FAILED,
      });
    }
  };
};

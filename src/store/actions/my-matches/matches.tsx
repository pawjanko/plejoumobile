import { getUserMatches } from "../../../transport/api/matchApi";
import {
  FETCH_USER_MATCHES,
  FETCH_USER_MATCHES_FAILED,
  STORE_USER_MATCHES,
} from "../../types/my-matches/my-matches";

export const fetchUserMatches = (id: string) => {
  return async (dispatch: any) => {
    dispatch({ type: FETCH_USER_MATCHES });
    try {
      const response = await getUserMatches(id);
      if (response.status !== 200) {
        throw new Error("Not a valid response");
      }
      const responseData = await response.data;
      dispatch({
        type: STORE_USER_MATCHES,
        matches: responseData,
      });
    } catch (error) {
      dispatch({
        type: FETCH_USER_MATCHES_FAILED,
      });
    }
  };
};

import { SortingOption } from "../../model/match/SortingOption";
import {
  FETCH_MATCHES,
  FETCH_MATCHES_FAILED,
  MatchesActionTypes,
  SORT_MATCHES,
} from "../types/matches";
import { Platform } from "react-native";
import { androidLocalHost, iosLocalHost } from "../../data/constants";

const timeout = (ms: number, promise: Promise<Response>): Promise<Response> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => reject(new Error("Server is not responding")), ms);
    promise.then(resolve, reject);
  });
};

export const fetchMatches = () => {
  //TODO define types of ThunkActions
  return async (dispatch: any) => {
    try {
      //TODO for development purpose, host will be our server's address probably dynamic variable
      const localhost =
        Platform.OS === "android" ? androidLocalHost : iosLocalHost;
      const response = await timeout(
        1000,
        fetch("http://" + localhost + "/v1/matches", {
          method: "GET",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        })
      );

      if (!response.ok) {
        throw new Error("Not a valid response");
      }
      const responseData = await response.json();
      dispatch({
        type: FETCH_MATCHES,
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

import {
  FETCH_USER_MATCHES_FAILED,
  MyMatchesActionTypes,
  MyMatchesState,
  STORE_USER_MATCHES,
} from "../../types/my-matches/my-matches";
import { Match } from "../../../model/match/Match";

//TODO maybe we should get dto with 2 list already from backend
const initialState: MyMatchesState = {
  // @ts-ignore
  activeMatches: [],
  finishedMatches: [],
  error: false,
};

const extractActiveMatches = (matches: Match[]) => {
  return matches.filter(
    (match) => Date.parse(match.startDate) >= new Date().setHours(0, 0, 0, 0)
  );
};

const extractFinishedMatches = (matches: Match[]) => {
  return matches.filter(
    (match) => Date.parse(match.endDate) < new Date().setHours(0, 0, 0, 0)
  );
};

const myMatchesReducer = (
  state = initialState,
  action: MyMatchesActionTypes
): MyMatchesState => {
  switch (action.type) {
    case STORE_USER_MATCHES:
      return {
        ...state,
        activeMatches: extractActiveMatches(action.matches),
        finishedMatches: extractFinishedMatches(action.matches),
        error: false,
      };
    case FETCH_USER_MATCHES_FAILED:
      return {
        ...state,
        error: true,
      };
    default:
      return state;
  }
};

export default myMatchesReducer;

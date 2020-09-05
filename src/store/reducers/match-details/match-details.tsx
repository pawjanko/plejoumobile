import {
  FETCH_MATCH_DETAILS_FAILED,
  MatchDetailsActionTypes,
  MatchDetailsState,
  STORE_MATCH_DETAILS,
} from "../../types/match-details/match-details";

const initialState: MatchDetailsState = {
  matchDetails: null as any,
  error: false,
};

const matchDetailsReducer = (
  state = initialState,
  action: MatchDetailsActionTypes
): MatchDetailsState => {
  switch (action.type) {
    case STORE_MATCH_DETAILS:
      return {
        ...state,
        matchDetails: action.matchDetails,
      };
    case FETCH_MATCH_DETAILS_FAILED:
      return {
        ...state,
        error: true,
      };
    default:
      return state;
  }
};

export default matchDetailsReducer;

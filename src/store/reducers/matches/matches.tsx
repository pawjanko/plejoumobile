import { Match } from "../../../model/match/Match";
import {
  FETCH_MATCHES_FAILED,
  MatchesActionTypes,
  MatchesState,
  SORT_MATCHES,
  STORE_MATCHES,
  STORE_USER_LOCATION,
} from "../../types/matches/matches";
import { SortingOption } from "../../../model/match/SortingOption";

const initialState: MatchesState = {
  matches: [],
  // @ts-ignore
  userLocation: null,
  error: false,
};

const compareBySortingOption = (
  match: Match,
  secondMatch: Match,
  sortingOption: SortingOption
) => {
  switch (sortingOption) {
    case SortingOption.DISTANCE: {
      //TODO alphabetical, ofc will be handled properly
      if (match.location.street > secondMatch.location.street) return 1;
      if (match.location.street < secondMatch.location.street) return -1;
      return 0;
    }
    case SortingOption.DATE: {
      return (
        new Date(match.startDate).getTime() -
        new Date(secondMatch.startDate).getTime()
      );
    }
    case SortingOption.PRICE: {
      if (match.price === null || match.price.amount === null) {
        return -1;
      } else if (secondMatch.price === null) {
        return 1;
      }
      return match.price.amount - secondMatch.price.amount;
    }
    case SortingOption.PARTICIPANTS: {
      if (match.participants === null) {
        return 1;
      } else if (secondMatch.participants === null) {
        return -1;
      }
      return secondMatch.participants.length - match.participants.length;
    }
    default: {
      return 1;
    }
  }
};

const matchesReducer = (
  state = initialState,
  action: MatchesActionTypes
): MatchesState => {
  switch (action.type) {
    case SORT_MATCHES:
      return {
        ...state,
        matches: state.matches.sort((match, secondMatch) =>
          compareBySortingOption(match, secondMatch, action.sortingOption)
        ),
      };
    case STORE_MATCHES:
      return {
        ...state,
        matches: action.matches,
        error: false,
      };
    case FETCH_MATCHES_FAILED:
      return {
        ...state,
        error: true,
      };
    case STORE_USER_LOCATION:
      return {
        ...state,
        userLocation: action.userLocation,
      };
    default:
      return state;
  }
};

export default matchesReducer;

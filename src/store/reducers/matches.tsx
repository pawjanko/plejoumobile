import { Match } from "../../model/match/Match";
import {
  SORT_MATCHES,
  MatchesActionTypes,
  MatchesState,
} from "../types/matches";
import { SortingOption } from "../../model/match/SortingOption";
import { createStore } from "redux";

const MATCHES: Match[] = require("../../data/matches.json");

const initialState: MatchesState = {
  matches: MATCHES,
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
      if (match.price === null) {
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
    default:
      return state;
  }
};

export default matchesReducer;

export function createMatchesStore(initialStore = initialState) {
  return createStore(matchesReducer, initialStore);
}

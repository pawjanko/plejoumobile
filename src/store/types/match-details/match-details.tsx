import { MatchDetails } from "../../../model/match-details/MatchDetails";

export interface MatchDetailsState {
  matchDetails: MatchDetails;
  error: boolean;
}

export const STORE_MATCH_DETAILS = "STORE_MATCH_DETAILS";
export const FETCH_MATCH_DETAILS = "FETCH_MATCH_DETAILS";
export const FETCH_MATCH_DETAILS_FAILED = "FETCH_MATCH_DETAILS_FAILED";

interface STORE_MATCH_DETAILS {
  type: typeof STORE_MATCH_DETAILS;
  matchDetails: MatchDetails;
}

interface FETCH_MATCH_DETAILS {
  type: typeof FETCH_MATCH_DETAILS;
}

interface FETCH_MATCH_DETAILS_FAILED {
  type: typeof FETCH_MATCH_DETAILS_FAILED;
}

export type MatchDetailsActionTypes =
  | STORE_MATCH_DETAILS
  | FETCH_MATCH_DETAILS
  | FETCH_MATCH_DETAILS_FAILED;

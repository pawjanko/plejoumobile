import { SortingOption } from "../../../model/match/SortingOption";
import {
  CREATE_MATCH,
  CREATE_MATCH_FAILED,
  FETCH_MATCHES,
  FETCH_MATCHES_FAILED,
  FETCH_USER_LOCATION_FAILED,
  MatchesActionTypes,
  SORT_MATCHES,
  STORE_MATCHES,
  STORE_USER_LOCATION,
  VERIFY_LOCATION_PERMISSION,
} from "../../types/matches/matches";
import { createMatch, getMatches } from "../../../transport/api/matchApi";
import { Coordinates } from "../../../model/user/Coordinates";
import * as Permissions from "expo-permissions";
import * as Location from "expo-location";
import { CreateMatchDto } from "../../../transport/dtos/CreateMatchDto";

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

const verifyPermissions = async () => {
  const result = await Permissions.askAsync(Permissions.LOCATION);
  return result.status === "granted";
};

export const storeUserLocation = () => {
  return async (dispatch: any) => {
    dispatch({ type: VERIFY_LOCATION_PERMISSION });
    const hasPermission = await verifyPermissions();
    if (!hasPermission) {
      return;
    }
    try {
      const location = await Location.getCurrentPositionAsync({
        timeout: 5000,
      });
      let userLocation: Coordinates = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      };
      dispatch({
        type: STORE_USER_LOCATION,
        userLocation: userLocation,
      });
    } catch (err) {
      dispatch({ type: FETCH_USER_LOCATION_FAILED });
    }
  };
};

export const addNewMatch = (match: CreateMatchDto) => {
  return async (dispatch: any) => {
    dispatch({ type: CREATE_MATCH });
    try {
      let response = await createMatch(match);
      if (response.status !== 200) {
        throw new Error("Something went wrong");
      }
      dispatch(fetchMatches());
    } catch (exception) {
      dispatch({ type: CREATE_MATCH_FAILED });
    }
  };
};

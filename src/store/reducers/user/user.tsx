import {
  FETCH_USER_FAILED,
  STORE_USER,
  UserActionTypes,
  UserState,
} from "../../types/user/user";

const initialState: UserState = {
  user: null as any,
  error: false,
};

export const userReducer = (
  state = initialState,
  action: UserActionTypes
): UserState => {
  switch (action.type) {
    case STORE_USER:
      return {
        ...state,
        user: action.user,
        error: false,
      };
    case FETCH_USER_FAILED:
      return {
        ...state,
        error: true,
      };
    default:
      return state;
  }
};

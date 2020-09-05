import {
  AuthActionTypes,
  AuthsState,
  STORE_TOKENS,
} from "../../types/auth/auth";

const initialState: AuthsState = {
  tokens: {
    accessToken: null,
    accessTokenExpiresIn: null,
    refreshToken: null,
    refreshTokenExpiresIn: null,
    lastUpdate: null,
  },
};

const authReducer = (
  state = initialState,
  action: AuthActionTypes
): AuthsState => {
  switch (action.type) {
    case STORE_TOKENS:
      return {
        ...state,
        tokens: action.tokens,
      };
    default:
      return state;
  }
};

export default authReducer;

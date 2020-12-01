import {
  AuthActionTypes,
  AuthsState,
  EMPTY_STORAGE,
  LOGOUT,
  STORE_TOKENS,
  STORED_TOKENS_EXPIRED,
} from "../../types/auth/auth";

const initialState: AuthsState = {
  userId: null,
  tokens: {
    accessToken: null,
    accessTokenExpiresIn: null,
    refreshToken: null,
    refreshTokenExpiresIn: null,
    lastUpdate: null,
  },
  isFetchingTokenFromStorage: true,
};

const authReducer = (
  state = initialState,
  action: AuthActionTypes
): AuthsState => {
  switch (action.type) {
    case STORE_TOKENS:
      return {
        ...state,
        userId: action.userId,
        tokens: action.tokens,
        isFetchingTokenFromStorage: action.isFetchingTokenFromStorage,
      };
    case EMPTY_STORAGE:
    case STORED_TOKENS_EXPIRED:
      return {
        ...state,
        isFetchingTokenFromStorage: action.isFetchingTokenFromStorage,
      };
    case LOGOUT:
      return initialState;
    default:
      return state;
  }
};

export default authReducer;

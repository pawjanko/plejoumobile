import {
  CHANGE_PASSWORD,
  CHANGE_PASSWORD_FAILED,
  EMPTY_STORAGE,
  FETCH_TOKENS_FROM_STORAGE,
  LOGIN_USER,
  LOGOUT,
  OBTAIN_TOKENS,
  OBTAIN_TOKENS_FAILED,
  REFRESH_TOKENS,
  REGISTER_USER,
  REGISTER_USER_FAILED,
  RESET_PASSWORD,
  RESET_PASSWORD_FAILED,
  STORE_TOKENS,
  STORED_TOKENS_EXPIRED,
} from "../../types/auth/auth";
import {changePassword, createUser, getTokens, refreshToken, resetPassword,} from "../../../transport/api/authApi";
import {store} from "../../store";
import AsyncStorage from "@react-native-community/async-storage";
import {CreateUserDto} from "../../../transport/dtos/CreateUserDto";
import {getUserId} from "../../../util/jwt";
import {PasswordChangeLinkRequestDto} from "../../../transport/dtos/PasswordChangeLinkRequestDto";
import {YellowBox} from "react-native";
import {ChangePasswordDto} from "../../../transport/dtos/ChangePasswordDto";

export const registerUser = (dto: CreateUserDto) => {
  return async (dispatch: any) => {
    dispatch({ type: REGISTER_USER });
    try {
      let response = await createUser(dto);

      if (response.status !== 201) {
        throw new Error("Not a valid response");
      }

      dispatch(obtainTokens(dto.email, dto.password));
    } catch (e) {
      dispatch({ type: REGISTER_USER_FAILED });
      console.log(e);
    }
  };
};

export const loginUser = (email: string, password: string) => {
  return async (dispatch: any) => {
    dispatch({ type: LOGIN_USER });
    dispatch(obtainTokens(email, password));
  };
};

export const obtainTokens = (email: string, password: string) => {
  return async (dispatch: any) => {
    dispatch({ type: OBTAIN_TOKENS });
    try {
      let formData = new URLSearchParams(); // TODO move to api?
      formData.append("username", email);
      formData.append("password", password);
      formData.append("grant_type", "password");
      formData.append("client_id", "ligazo-mobile");

      let response = await getTokens(formData);

      if (response.status !== 200) {
        throw new Error("Not a valid response");
      }
      const responseData = await response.data;
      const tokenExpirationDate = convertMsToDate(responseData.expires_in);
      const refreshTokenExpiration = convertMsToDate(
        responseData.refresh_expires_in
      );
      saveAuthDataToStorage(responseData.refresh_token, refreshTokenExpiration);
      dispatch(
        authenticate(
          responseData.access_token,
          responseData.refresh_token,
          tokenExpirationDate,
          refreshTokenExpiration,
          false
        )
      );
      dispatch(setLogoutTimer(responseData.refresh_expires_in));
    } catch (e) {
      dispatch({ type: OBTAIN_TOKENS_FAILED });
      console.log(e);
    }
  };
};

//TODO sooner or later we have to fix this action by wrapping with middleware like we do everywhere else (error appear)
export const getRefreshedAccessToken = async (tokenToRefresh: string) => {
  store.dispatch({ type: REFRESH_TOKENS });
  let response = await refreshToken(tokenToRefresh);

  if (response.status !== 200) {
    throw new Error("Not a valid response");
  }
  const responseData = await response.data;

  const tokenExpirationDate = convertMsToDate(responseData.expires_in);
  const refreshTokenExpiration = convertMsToDate(
    responseData.refresh_expires_in
  );

  saveAuthDataToStorage(responseData.refresh_token, refreshTokenExpiration);
  await store.dispatch(
    // @ts-ignore
    authenticate(
      responseData.access_token,
      responseData.refresh_token,
      tokenExpirationDate,
      refreshTokenExpiration,
      false
    )
  );

  // @ts-ignore
  store.dispatch(setLogoutTimer(responseData.refresh_expires_in));

  return Promise.resolve(responseData.access_token);
};

export const emptyStorage = () => {
  return async (dispatch: any) => {
    try {
      dispatch({
        type: EMPTY_STORAGE,
        isFetchingTokenFromStorage: false,
      });
    } catch (e) {
      console.log(e);
    }
  };
};

export const storedTokensExpired = () => {
  return async (dispatch: any) => {
    try {
      dispatch({
        type: STORED_TOKENS_EXPIRED,
        isFetchingTokenFromStorage: false,
      });
    } catch (e) {
      console.log(e);
    }
  };
};

export const fetchTokensFromStorage = () => {
  return async (dispatch: any) => {
    try {
      dispatch({ type: FETCH_TOKENS_FROM_STORAGE });
    } catch (e) {
      console.log(e);
    }
  };
};

export const forgotPassword = (dto: PasswordChangeLinkRequestDto) => {
  return async (dispatch: any) => {
    dispatch({ type: RESET_PASSWORD });
    try {
      let response = await resetPassword(dto);

      if (response.status !== 201) {
        throw new Error("Not a valid response");
      }
    } catch (e) {
      dispatch({ type: RESET_PASSWORD_FAILED });
      console.log(e);
    }
  };
};

export const setNewPassword = (dto: ChangePasswordDto) => {
  return async (dispatch: any) => {
    dispatch({ type: CHANGE_PASSWORD });
    try {
      let response = await changePassword(dto);

      if (response.status !== 200) {
        throw new Error("Not a valid response");
      }
    } catch (e) {
      dispatch({ type: CHANGE_PASSWORD_FAILED });
      console.log(e);
    }
  };
};

export const logout = () => {
  return async (dispatch: any) => {
    clearLogoutTimer();
    await AsyncStorage.removeItem("authData");
    dispatch({ type: LOGOUT });
  };
};

const authenticate = (
  token: string,
  refreshToken: string,
  tokenExpirationDate: Date,
  refreshTokenExpirationDate: Date,
  isFetchingTokenFromStorage: boolean
) => {
  return async (dispatch: any) => {
    try {
      dispatch({
        type: STORE_TOKENS,
        userId: getUserId(token),
        tokens: {
          accessToken: token,
          refreshToken: refreshToken,
          lastUpdate: Date.now(),
          accessTokenExpiresIn: tokenExpirationDate,
          refreshTokenExpiresIn: refreshTokenExpirationDate,
        },
        isFetchingTokenFromStorage: isFetchingTokenFromStorage,
      });
    } catch (e) {
      console.log(e);
    }
  };
};

const saveAuthDataToStorage = (
  refreshToken: string,
  refreshTokenExpirationDate: Date
) => {
  AsyncStorage.setItem(
    "authData",
    JSON.stringify({
      refreshToken: refreshToken,
      refreshTokenExpiryDate: refreshTokenExpirationDate.toISOString(),
    })
  );
};

const convertMsToDate = (milliseconds: string) => {
  return new Date(new Date().getTime() + parseInt(milliseconds) * 1000);
};

YellowBox.ignoreWarnings(["Setting a timer"]); //https://github.com/facebook/react-native/issues/12981#issuecomment-652745831

let timer: any;
const setLogoutTimer = (expirationTime: number) => {
  return (dispatch: any) => {
    const expirationTimeInSeconds = expirationTime * 1000;
    timer = setTimeout(() => {
      dispatch(logout());
    }, expirationTimeInSeconds);
  };
};

const clearLogoutTimer = () => {
  if (timer) {
    clearTimeout(timer);
  }
};

import {
  LOGIN_USER,
  OBTAIN_TOKENS,
  REFRESH_TOKENS,
  REGISTER_USER,
  STORE_TOKENS,
} from "../../types/auth/auth";
import {
  createUser,
  getTokens,
  refreshToken,
} from "../../../transport/api/authApi";
import { store } from "../../store";

export const registerUser = (dto: CreateUserDto) => {
  return async (dispatch: any) => {
    dispatch({ type: REGISTER_USER });
    try {
      let response = await createUser(dto);

      if (response.status !== 200) {
        throw new Error("Not a valid response");
      }

      dispatch(obtainTokens(dto.email, dto.password));
    } catch (e) {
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
      dispatch({
        type: STORE_TOKENS,
        tokens: {
          accessToken: responseData.access_token,
          refreshToken: responseData.refresh_token,
          lastUpdate: Date.now(),
          accessTokenExpiresIn: responseData.expires_in,
          refreshTokenExpiresIn: responseData.refresh_expires_in,
        },
      });
    } catch (e) {
      console.log(e);
    }
  };
};

export const getRefreshedAccessToken = async (tokenToRefresh: string) => {
  store.dispatch({ type: REFRESH_TOKENS });
  let response = await refreshToken(tokenToRefresh);

  if (response.status !== 200) {
    throw new Error("Not a valid response");
  }
  const responseData = await response.data;
  store.dispatch({
    type: STORE_TOKENS,
    tokens: {
      accessToken: responseData.access_token,
      refreshToken: responseData.refresh_token,
      lastUpdate: new Date(),
      accessTokenExpiresIn: responseData.expires_in,
      refreshTokenExpiresIn: responseData.refresh_expires_in,
    },
  });

  return Promise.resolve(responseData.access_token);
};

import {
  LOGIN_USER,
  OBTAIN_TOKENS,
  REGISTER_USER,
  STORE_TOKENS,
} from "../types/auth";
import { createUser, getTokens } from "../../transport/api";
import { execWithTimeout } from "../../transport/utils";

export const registerUser = (dto: CreateUserDto) => {
  return async (dispatch: any) => {
    dispatch({ type: REGISTER_USER });
    try {
      let response = await execWithTimeout(createUser(dto));

      if (!response.ok) {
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
      let formData = new URLSearchParams();
      formData.append("username", email);
      formData.append("password", password);
      formData.append("grant_type", "password");
      formData.append("client_id", "ligazo-mobile");

      let response = await execWithTimeout(getTokens(formData));

      if (!response.ok) {
        throw new Error("Not a valid response");
      }
      const responseData = await response.json();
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

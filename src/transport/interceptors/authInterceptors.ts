// Use interceptor to inject the token to requests
import axios from "axios";
import { getRefreshedAccessToken } from "../../store/actions/auth/auth";
import { store } from "../../store/store";

// attach access token to each request
axios.interceptors.request.use((request) => {
  let accessToken = store.getState().auth.tokens.accessToken;
  if (accessToken !== null) {
    request.headers["Authorization"] = `Bearer ${accessToken}`;
  }
  return request;
});

export const refreshTokenAuthLogic = async (failedRequest: any) => {
  let refreshToken = store.getState().auth.tokens.refreshToken;

  return getRefreshedAccessToken(refreshToken as string).then(
    (newAccessToken: string) => {
      failedRequest.response.config.headers["Authorization"] =
        "Bearer " + newAccessToken;
    }
  );
};

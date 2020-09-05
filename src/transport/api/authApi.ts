import { Platform } from "react-native";
import { androidLocalHost, iosLocalHost } from "../../constants/host";
import axios from "axios";

const localhost = Platform.OS === "android" ? androidLocalHost : iosLocalHost; // TODO do we need this?

export const getTokens = (formData: URLSearchParams) => {
  return axios.post(
    "http://localhost:8888/auth/realms/ligazo/protocol/openid-connect/token",
    formData,
    {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/x-www-form-urlencoded",
      },
    }
  );
};

export const refreshToken = (tokenToRefresh: string) => {
  let formData = new URLSearchParams();
  formData.append("refresh_token", tokenToRefresh);
  formData.append("grant_type", "refresh_token");
  formData.append("grant_type", "password");
  formData.append("client_id", "ligazo-mobile");
  return axios.post(
    "http://localhost:8888/auth/realms/ligazo/protocol/openid-connect/token",
    formData,
    {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/x-www-form-urlencoded",
      },
    }
  );
};

export const createUser = (dto: CreateUserDto) => {
  return axios.post("http://" + localhost + "/v1/users", JSON.stringify(dto), {
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });
};

import { Platform } from "react-native";
import { androidLocalHost, iosLocalHost } from "../data/constants";
import "isomorphic-fetch";

const localhost = Platform.OS === "android" ? androidLocalHost : iosLocalHost;

export const getMatches = fetch("http://" + localhost + "/v1/matches", {
  method: "GET",
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

export const getTokens = (formData: URLSearchParams) => {
  return fetch(
    "http://localhost:8888/auth/realms/ligazo/protocol/openid-connect/token",
    {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData,
    }
  );
};

export const createUser = (dto: CreateUserDto) => {
  return fetch("http://" + localhost + "/v1/users", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dto),
  });
};

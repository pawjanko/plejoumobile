import axios from "axios";
import { CreateUserDto } from "../dtos/CreateUserDto";
import { PasswordChangeLinkRequestDto } from "../dtos/PasswordChangeLinkRequestDto";
import { ChangePasswordDto } from "../dtos/ChangePasswordDto";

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
  return axios.post("http://localhost:8080/v1/users", JSON.stringify(dto), {
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });
};

export const resetPassword = (dto: PasswordChangeLinkRequestDto) => {
  return axios.post(
    "http://localhost:8080/v1/passwords/links",
    JSON.stringify(dto),
    {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    }
  );
};

export const changePassword = (dto: ChangePasswordDto) => {
  return axios.put("http://localhost:8080/v1/passwords", JSON.stringify(dto), {
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });
};

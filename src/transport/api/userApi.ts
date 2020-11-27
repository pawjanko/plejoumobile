import axios from "axios";
import { ModifyUserDto } from "../dtos/ModifyUserDto";

export const modifyUser = (id: string, modifiedData: ModifyUserDto) => {
  return axios.patch(`http://localhost:8080/v1/users/${id}`, modifiedData, {
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });
};

export const getUser = (id: string) => {
  return axios.get(`http://localhost:8080/v1/users/${id}`, {
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });
};

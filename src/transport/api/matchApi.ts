import axios from "axios";
import { CreateMatchDto } from "../dtos/CreateMatchDto";

export const getMatches = () => {
  return axios.get("http://localhost:8080/v1/matches", {
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });
};

export const getMatchDetails = (id: string) => {
  return axios.get(`http://localhost:8080/v1/matches/${id}`, {
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });
};

export const createMatch = (match: CreateMatchDto) => {
  return axios.post(`http://localhost:8080/v1/matches`, match, {
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });
};

export const getUserMatches = (userId:string) => {
  return axios.get(`http://localhost:8080/v1/matches/user/${userId}`, {
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });
};
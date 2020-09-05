import { Platform } from "react-native";
import { androidLocalHost, iosLocalHost } from "../../constants/host";
import axios from "axios";

const localhost = Platform.OS === "android" ? androidLocalHost : iosLocalHost; // TODO do we need this?

export const getMatches = () => {
  return axios.get("http://" + localhost + "/v1/matches", {
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });
};

export const getMatchDetails = (id: string) => {
  return axios.get(`http://${localhost}/v1/matches/${id}`, {
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  });
};

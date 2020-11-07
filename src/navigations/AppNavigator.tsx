import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { AuthNavigator } from "./AuthNavigator";
import { MatchNavigator } from "./MatchNavigator";
import AsyncStorage from "@react-native-community/async-storage";
import { SplashScreen } from "../screens/splash/SplashScreen";
import { RootState } from "../store/store";
import { useDispatch, useSelector } from "react-redux";
import {
  emptyStorage,
  fetchTokensFromStorage,
  getRefreshedAccessToken,
  storedTokensExpired,
} from "../store/actions/auth/auth";
import {BottomTabNavigator} from "./BottomTabNavigator";

export const AppNavigator = () => {
  const hasValidAccessToken = useSelector(
    (state: RootState) => !!state.auth.tokens.accessToken
  );
  const isFetchingTokenFromStorage = useSelector(
    (state: RootState) => state.auth.isFetchingTokenFromStorage
  );
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchTokensFromStorage());
    const tryLogin = async () => {
      const storedAuthData = await AsyncStorage.getItem("authData");
      if (storedAuthData === null) {
        dispatch(emptyStorage());
      } else {
        const parsedAuthData = JSON.parse(storedAuthData);
        const { refreshToken, refreshTokenExpiryDate } = parsedAuthData;
        const refreshTokenExpirationDate = new Date(refreshTokenExpiryDate);
        if (refreshToken && refreshTokenExpirationDate > new Date()) {
          await dispatch(
            getRefreshedAccessToken(refreshToken)
          ).catch((reason) =>
            console.log(
              "Reason returned by getting refreshed access token " + reason
            )
          );
        } else {
          dispatch(storedTokensExpired());
        }
      }
    };
    tryLogin().catch((reason) =>
      console.log("Reason returned when trying to login " + reason)
    );
  }, [dispatch]);

  if (isFetchingTokenFromStorage) {
    return <SplashScreen />;
  }
  return (
    <NavigationContainer>
      {hasValidAccessToken && <BottomTabNavigator />}
      {!hasValidAccessToken && <AuthNavigator />}
    </NavigationContainer>
  );
};

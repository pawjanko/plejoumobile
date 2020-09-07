import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { AuthNavigator } from "./AuthNavigator";
import { useSelector } from "react-redux";
import { RootState } from "../store/store";
import { MainNavigator } from "./MainNavigator";

export const AppNavigator = () => {
  const isAuthorized  = useSelector(
    (state: RootState) => !!state.auth.tokens.accessToken
  );
  return (
    <NavigationContainer>
      {isAuthorized  && <MainNavigator />}
      {!isAuthorized  && <AuthNavigator />}
    </NavigationContainer>
  );
};

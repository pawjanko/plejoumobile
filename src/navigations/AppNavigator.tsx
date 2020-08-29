import React from "react";
import { NavigationContainer } from "@react-navigation/native";
// import { MainNavigator } from "./MainNavigator";
import { AuthNavigator } from "./AuthNavigator";

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      {/*<MainNavigator />*/}
      <AuthNavigator />
    </NavigationContainer>
  );
};

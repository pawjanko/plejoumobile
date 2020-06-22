import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { HomeNavigator } from "./HomeNavigator";

export const MainNavigator = () => {
  return (
    <NavigationContainer>
      <HomeNavigator />
    </NavigationContainer>
  );
};

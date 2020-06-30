import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { MatchScreen } from "../screens/match/MatchScreen";
import { MatchSearchScreen } from "../screens/match-search/MatchSearchScreen";

export type MatchStackParamList = {
  MatchSearch: undefined;
  Match: { textToDisplay: string; title: string };
};

const Stack = createStackNavigator<MatchStackParamList>();

export const MainNavigator = () => {
  return (
    <Stack.Navigator initialRouteName={"MatchSearch"}>
      <Stack.Screen
        name={"MatchSearch"}
        component={MatchSearchScreen}
        options={{ headerShown: false, title: "App title" }}
      />
      <Stack.Screen
        name={"Match"}
        component={MatchScreen}
        options={({ route }) => ({ title: route.params.title })}
      />
    </Stack.Navigator>
  );
};

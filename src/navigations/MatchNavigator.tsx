import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { StyleSheet } from "react-native";
import { MatchScreen } from "../screens/match/MatchScreen";
import { MatchSearchScreen } from "../screens/match-search/MatchSearchScreen";
import { BackIcon } from "../../assets/icons/back/BackIcon";

export type MatchStackParamList = {
  MatchSearch: undefined;
  Match: { id: string };
};

const Stack = createStackNavigator<MatchStackParamList>();

export const MatchNavigator = () => {
  return (
    <Stack.Navigator initialRouteName={"MatchSearch"}>
      <Stack.Screen
        name={"MatchSearch"}
        component={MatchSearchScreen}
        options={{ headerShown: false, title: "App title" }}
      />
      {/*TODO style of button has to be changed + Report button*/}
      <Stack.Screen
        name={"Match"}
        component={MatchScreen}
        options={{
          title: "",
          headerStyle: styles.matchHeader,
          headerBackImage: () => <BackIcon />,
        }}
      />
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  matchHeader: {
    elevation: 0,
  },
});

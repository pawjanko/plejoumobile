import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { StyleSheet } from "react-native";
import { MatchScreen } from "../screens/match/MatchScreen";
import { MatchSearchScreen } from "../screens/match-search/MatchSearchScreen";
import { User } from "../model/user/User";
import { ParticipantsScreen } from "../screens/match/participants/ParticipantsScreen";
import { BackIcon } from "../../assets/icons/back/BackIcon";
import { MapScreen } from "../screens/match/map/MapScreen";
import { Location } from "../model/match/Location";

export type MatchStackParamList = {
  MatchSearch: undefined;
  Match: { id: string };
  Participants: { participants: User[] };
  Map: { location: Location; readonly: boolean };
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
          headerStyle: styles.transparentHeader,
          headerBackImage: () => <BackIcon />,
        }}
      />
      {/*TODO style of button has to be changed + Report button*/}
      <Stack.Screen
        name={"Participants"}
        component={ParticipantsScreen}
        options={{
          title: "",
          headerStyle: styles.transparentHeader,
          headerBackImage: () => <BackIcon />,
        }}
      />
      <Stack.Screen
        name={"Map"}
        component={MapScreen}
        options={{
          title: "",
          headerStyle: styles.transparentHeader,
          headerBackImage: () => <BackIcon />,
        }}
      />
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  transparentHeader: {
    elevation: 0,
  },
});

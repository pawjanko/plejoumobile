import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { StyleSheet } from "react-native";
import { MatchScreen } from "../screens/match/MatchScreen";
import { MatchSearchScreen } from "../screens/match-search/MatchSearchScreen";
import { User } from "../model/user/User";
import { ParticipantsScreen } from "../screens/match/participants/ParticipantsScreen";
import { BackIcon } from "../../assets/icons/back/BackIcon";
import { MapScreen } from "../screens/match/map/MapScreen";
import { AddEditMatchScreen } from "../screens/add-edit-match/AddEditMatchScreen";
import { Coordinates } from "../model/user/Coordinates";

export type MatchSearchStackParamList = {
  MatchSearch: undefined;
  Match: { id: string };
  Participants: { participants: User[] };
  Map: { coordinates: Coordinates; readonly: boolean };
  AddEditMatch: { coordinates: Coordinates };
};

const Stack = createStackNavigator<MatchSearchStackParamList>();

export const MatchSearchNavigator = () => {
  return (
    <Stack.Navigator initialRouteName={"MatchSearch"}>
      <Stack.Screen
        name={"MatchSearch"}
        component={MatchSearchScreen}
        options={{ headerShown: false, title: "App title" }}
      />
      {/*TODO extract MatchNavigator used here and in MatchSearchNavigator*/}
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
      <Stack.Screen
        name={"AddEditMatch"}
        component={AddEditMatchScreen}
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

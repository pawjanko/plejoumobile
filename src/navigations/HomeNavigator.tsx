import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { ChildScreen } from "../screens/child-screen/ChildScreen";
import { HomeScreen } from "../screens/home-screen/HomeScreen";

export type StackParamList = {
  Home: undefined;
  Child: { textToDisplay: string; title: string };
};

const Stack = createStackNavigator<StackParamList>();

export const HomeNavigator = () => {
  return (
    <Stack.Navigator initialRouteName={"Home"}>
      <Stack.Screen
        name={"Home"}
        component={HomeScreen}
        options={{ title: "App title" }}
      />
      <Stack.Screen
        name={"Child"}
        component={ChildScreen}
        options={({ route }) => ({ title: route.params.title })}
      />
    </Stack.Navigator>
  );
};

import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { StyleSheet } from "react-native";
import { BackIcon } from "../../assets/icons/back/BackIcon";
import { UserProfileScreen } from "../screens/user/UserProfileScreen";
import { SettingsScreen } from "../screens/user/SettingsScreen";

export type UserStackParamList = {
  UserProfile: undefined;
  Settings: undefined;
};

const Stack = createStackNavigator<UserStackParamList>();

export const UserNavigator = () => {
  return (
    <Stack.Navigator initialRouteName={"UserProfile"}>
      <Stack.Screen
        name={"UserProfile"}
        component={UserProfileScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={"Settings"}
        component={SettingsScreen}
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

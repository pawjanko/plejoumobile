import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { RegisterScreen } from "../screens/auth/register/RegisterScreen";
import { LoginScreen } from "../screens/auth/login/LoginScreen";

export type StackParamList = {
  Register: undefined;
  Login: undefined;
};

const Stack = createStackNavigator<StackParamList>();

export const AuthNavigator = () => {
  return (
    <Stack.Navigator initialRouteName={"Register"} headerMode={"none"}>
      <Stack.Screen name={"Register"} component={RegisterScreen} />
      <Stack.Screen name={"Login"} component={LoginScreen} />
    </Stack.Navigator>
  );
};

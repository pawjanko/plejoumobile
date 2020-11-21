import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { RegisterScreen } from "../screens/auth/register/RegisterScreen";
import { LoginScreen } from "../screens/auth/login/LoginScreen";
import { ForgotPasswordScreen } from "../screens/auth/forgot-password/ForgotPasswordScreen";

export type StackParamList = {
  Register: undefined;
  Login: undefined;
  ForgotPassword: undefined;
};

const Stack = createStackNavigator<StackParamList>();

export const AuthNavigator = () => {
  return (
    <Stack.Navigator initialRouteName={"Login"} headerMode={"none"}>
      <Stack.Screen name={"Register"} component={RegisterScreen} />
      <Stack.Screen name={"Login"} component={LoginScreen} />
      <Stack.Screen name={"ForgotPassword"} component={ForgotPasswordScreen} />
    </Stack.Navigator>
  );
};

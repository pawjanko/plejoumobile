import React, { useState } from "react";
import { View } from "react-native";
import {
  Button,
  Input,
  StyleService,
  Text,
  useStyleSheet,
} from "@ui-kitten/components";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { keyboardAvoidingViewDefaultProps } from "../../../components/shared/KeyboardAvoidingView";

import { StackParamList } from "../../../navigations/AuthNavigator";
import { StackNavigationProp } from "@react-navigation/stack";

type LoginScreenNavigationProp = StackNavigationProp<StackParamList, "Login">;

type LoginScreenProps = {
  navigation: LoginScreenNavigationProp;
};

export const LoginScreen = (props: LoginScreenProps): React.ReactElement => {
  const [email, setEmail] = useState<string>();
  const [password, setPassword] = useState<string>();

  const styles = useStyleSheet(themedStyles);

  const onLoginButtonPress = (): void => {
    console.log(email);
    console.log(password);
  };

  function onRegisterTap() {
    props.navigation.navigate("Register");
  }

  return (
    <KeyboardAwareScrollView {...keyboardAvoidingViewDefaultProps}>
      <View style={styles.brandContainer}>
        <Text category="h5">Ligazo</Text>
      </View>
      <View style={styles.loginLabelContainer}>
        <Text category="h2">Zaloguj się</Text>
      </View>
      <View style={styles.formsContainer}>
        <Input
          label="Email"
          placeholder="Wpisz swój email"
          style={styles.formInput}
          value={email}
          onChangeText={setEmail}
        />
        <Input
          label="Hasło"
          placeholder="Wpisz swoje hasło"
          style={styles.formInput}
          secureTextEntry={true}
          value={password}
          onChangeText={setPassword}
        />
      </View>
      <Button
        style={styles.loginButton}
        size="medium"
        onPress={onLoginButtonPress}
      >
        Zaloguj się
      </Button>
      <View style={styles.forgottenPasswordContainer}>
        <Text>Zapomniałeś hasło?</Text>
      </View>
      <View style={styles.registerContainer}>
        <Text>
          <Text>Nie masz konta? </Text>
          <Text style={styles.boldText} onPress={() => onRegisterTap()}>
            Zarejestruj się!
          </Text>
        </Text>
      </View>
    </KeyboardAwareScrollView>
  );
};

const themedStyles = StyleService.create({
  brandContainer: {
    minHeight: 160,
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 1,
  },
  loginLabelContainer: {
    paddingHorizontal: 16,
    paddingBottom: 5,
  },
  formsContainer: {
    marginTop: 48,
    paddingHorizontal: 16,
  },
  loginButton: {
    marginVertical: 24,
    marginHorizontal: 17,
  },
  formInput: {
    marginTop: 16,
  },
  boldText: {
    fontWeight: "bold",
  },
  forgottenPasswordContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 50,
  },
  registerContainer: {
    flex: 1,
    alignItems: "center",
    marginBottom: 30,
    justifyContent: "flex-end",
  },
});

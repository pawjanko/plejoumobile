import React, { useState } from "react";
import { View } from "react-native";
import {
  Button,
  CheckBox,
  Input,
  StyleService,
  Text,
  useStyleSheet,
} from "@ui-kitten/components";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { keyboardAvoidingViewDefaultProps } from "../../../components/shared/KeyboardAvoidingView";

import { StackParamList } from "../../../navigations/AuthNavigator";
import { StackNavigationProp } from "@react-navigation/stack";

type RegisterScreenNavigationProp = StackNavigationProp<
  StackParamList,
  "Register"
>;

type RegisterScreenProps = {
  navigation: RegisterScreenNavigationProp;
};

export const RegisterScreen = (
  props: RegisterScreenProps
): React.ReactElement => {
  const [name, setName] = useState<string>();
  const [email, setEmail] = useState<string>();
  const [password, setPassword] = useState<string>();
  const [termsAccepted, setTermsAccepted] = useState<boolean>(false);

  const styles = useStyleSheet(themedStyles);

  const termsText: string = "Tworząc konto akceptujesz nasz regulamin";

  const onRegisterButtonPress = (): void => {
    console.log(name);
    console.log(email);
    console.log(password);
    console.log(termsAccepted);
  };

  function onLoginTap() {
    props.navigation.navigate("Login");
  }

  return (
    <KeyboardAwareScrollView {...keyboardAvoidingViewDefaultProps}>
      <View style={styles.brandContainer}>
        <Text category="h5">Ligazo</Text>
      </View>
      <View style={styles.registerLabelContainer}>
        <Text category="h2">Zarejestruj się</Text>
      </View>
      <View style={styles.formsContainer}>
        <Input
          label="Imię i nazwisko"
          placeholder="Wpisz swoje imię i nazwisko"
          value={name}
          onChangeText={setName}
        />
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
        <CheckBox
          style={styles.termsCheckBox}
          checked={termsAccepted}
          onChange={(checked: boolean) => setTermsAccepted(checked)}
        >
          {termsText}
        </CheckBox>
      </View>
      <Button
        style={styles.registerButton}
        size="medium"
        onPress={onRegisterButtonPress}
      >
        Zarejestruj się
      </Button>
      <View style={styles.loginContainer}>
        <Text>
          <Text>Masz już konto? </Text>
          <Text style={styles.boldText} onPress={() => onLoginTap()}>
            Zaloguj się!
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
  registerLabelContainer: {
    paddingHorizontal: 16,
    paddingBottom: 5,
  },
  formsContainer: {
    marginTop: 48,
    paddingHorizontal: 16,
  },
  registerButton: {
    marginVertical: 24,
    marginHorizontal: 16,
    color: "#841584",
  },
  formInput: {
    marginTop: 16,
  },
  boldText: {
    fontWeight: "bold",
  },
  termsCheckBox: {
    marginTop: 20,
  },
  loginContainer: {
    flex: 1,
    alignItems: "center",
    marginBottom: 30,
    justifyContent: "flex-end",
  },
});

import React, { useCallback, useState } from "react";
import { View } from "react-native";
import {
  Button,
  Input,
  StyleService,
  Text,
  useStyleSheet,
} from "@ui-kitten/components";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { keyboardAvoidingViewDefaultProps } from "../../../components/ui/KeyboardAvoidingView";

import { StackParamList } from "../../../navigations/AuthNavigator";
import { StackNavigationProp } from "@react-navigation/stack";
import { WRONG_EMAIL_PASSWORD } from "../../../services/validation/ValidationMessages";
import { translate } from "../../../services/translation/Translate";
import { loginUser } from "../../../store/actions/auth/auth";
import { useDispatch } from "react-redux";

type LoginScreenNavigationProp = StackNavigationProp<StackParamList, "Login">;

type LoginScreenProps = {
  navigation: LoginScreenNavigationProp;
};

export const LoginScreen = (props: LoginScreenProps): React.ReactElement => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState<string>();
  const [password, setPassword] = useState<string>();
  const [loginFailed, setLoginFailed] = useState<boolean>(false);

  const styles = useStyleSheet(themedStyles);

  const login = useCallback(
    async (email: string | undefined, password: string | undefined) => {
      await dispatch(loginUser(email || "", password || ""));
    },
    [dispatch]
  );

  const onLoginButtonPressHandler = (): void => {
    login(email, password);
    props.navigation.navigate("Register");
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
        <Text category="h2">{translate("translation:login:header")}</Text>
      </View>
      <View style={styles.formsContainer}>
        <Input
          label={translate("translation:auth:mail")}
          placeholder={translate("translation:auth:mailPlaceholder")}
          style={styles.formInput}
          value={email}
          status={loginFailed ? "danger" : undefined}
          onChangeText={(text) => {
            setEmail(text);
            setLoginFailed(false);
          }}
        />
        <Input
          label={translate("translation:auth:password")}
          placeholder={translate("translation:auth:passwordPlaceholder")}
          style={styles.formInput}
          secureTextEntry={true}
          value={password}
          status={loginFailed ? "danger" : undefined}
          onChangeText={(text) => {
            setPassword(text);
            setLoginFailed(false);
          }}
        />
        <View style={styles.loginFailedContainer}>
          {loginFailed ? (
            <Text style={styles.loginFailed} category="p2" status="danger">
              {WRONG_EMAIL_PASSWORD}
            </Text>
          ) : undefined}
        </View>
      </View>
      <Button
        style={styles.loginButton}
        size="medium"
        onPress={onLoginButtonPressHandler}
      >
        {translate("translation:login:header")}
      </Button>
      <View style={styles.forgottenPasswordContainer}>
        <Text>{translate("translation:login:forgotPassword")}</Text>
      </View>
      <View style={styles.registerContainer}>
        <Text>
          <Text>{translate("translation:login:notRegistered")}</Text>
          <Text style={styles.boldText} onPress={() => onRegisterTap()}>
            {translate("translation:login:register")}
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
  loginFailed: {
    marginTop: 5,
  },
  forgottenPasswordContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 50,
  },
  loginFailedContainer: {
    flex: 1,
    alignItems: "center",
    marginBottom: 30,
    justifyContent: "flex-end",
  },
  registerContainer: {
    flex: 1,
    alignItems: "center",
    marginBottom: 30,
    justifyContent: "flex-end",
  },
});

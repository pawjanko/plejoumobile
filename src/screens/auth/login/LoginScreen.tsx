import { StackNavigationProp } from "@react-navigation/stack";
import React, { useCallback, useState } from "react";
import { StatusBar, StyleSheet, Text, View } from "react-native";
import { useDispatch } from "react-redux";
import {
  EmailInput,
  EmailInputValue,
} from "../../../components/auth/EmailInput";
import {
  PasswordInput,
  PasswordInputValue,
} from "../../../components/auth/PasswordInput";
import { FilledButton } from "../../../components/ui/FilledButton";
import { PRIMARY_TEXT, RED, WHITE } from "../../../constants/colors";
import { StackParamList } from "../../../navigations/AuthNavigator";
import { translate } from "../../../services/translation/Translate";
import { loginUser } from "../../../store/actions/auth/auth";
import { isValueEmpty } from "../../../services/validation/Validation";

type LoginScreenNavigationProp = StackNavigationProp<StackParamList, "Login">;

type LoginScreenProps = {
  navigation: LoginScreenNavigationProp;
};

export const LoginScreen = (props: LoginScreenProps): React.ReactElement => {
  const header = translate("translation:login:header");
  const forgotPassword = translate("translation:login:forgotPassword");
  const notRegistered = translate("translation:login:notRegistered");
  const registered = translate("translation:login:register");
  const passwordInputHeader = translate("translation:auth:password");
  const passwordInputPlaceholder = translate(
    "translation:auth:passwordPlaceholder"
  );

  const dispatch = useDispatch();
  const [email, setEmail] = useState<EmailInputValue>({
    value: "",
    isValid: true,
    hasEditingEnded: false,
  });
  const [password, setPassword] = useState<PasswordInputValue>({
    value: "",
    isValid: true,
  });

  const login = useCallback(
    async (email: string | undefined, password: string | undefined) => {
      await dispatch(loginUser(email || "", password || ""));
    },
    [dispatch]
  );

  const onLoginButtonPressHandler = (): void => {
    let isEmailFilled = !isValueEmpty(email.value);
    let isPasswordFilled = !isValueEmpty(password.value);
    if (
      email.isValid &&
      isEmailFilled &&
      password.isValid &&
      isPasswordFilled
    ) {
      login(email.value, password.value);
    } else {
      if (!isEmailFilled) {
        setEmail({
          ...email,
          isValid: false,
        });
      }
      if (!isPasswordFilled) {
        setPassword({
          ...password,
          isValid: false,
        });
      }
    }
  };

  function onRegisterTap() {
    props.navigation.navigate("Register");
    setPassword({ isValid: true, value: "" });
    setEmail({ isValid: true, value: "" });
  }

  return (
    <View style={styles.separatorContainer}>
      <View style={styles.mainCenteredContainer}>
        <View>
          <View style={styles.headerContainer}>
            <Text style={styles.headerText}>{header}</Text>
          </View>
          <View style={styles.inputContainer}>
            <EmailInput
              input={email}
              onChangeText={(value) => {
                setEmail(value);
              }}
              validate={true}
            />
          </View>
          <View style={styles.inputContainer}>
            <PasswordInput
              input={password}
              validate={false}
              onChangeText={(value) => {
                setPassword(value);
              }}
              inputHeader={passwordInputHeader}
              inputPlaceholder={passwordInputPlaceholder}
            />
          </View>
          <View style={styles.buttonContainer}>
            <FilledButton title={header} onPress={onLoginButtonPressHandler} />
          </View>
          <View style={styles.forgottenPasswordContainer}>
            <Text
              style={styles.forgottenPasswordLabel}
              onPress={() => props.navigation.navigate("ForgotPassword")}
            >
              {forgotPassword}
            </Text>
          </View>
        </View>
      </View>
      <View style={styles.registerContainer}>
        <Text>
          <Text style={styles.noAccountText}>{notRegistered}</Text>
          <Text> </Text>
          <Text style={styles.registerText} onPress={() => onRegisterTap()}>
            {registered}
          </Text>
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  separatorContainer: {
    marginTop: StatusBar.currentHeight,
    flex: 1,
    flexDirection: "column",
    flexGrow: 2,
    justifyContent: "space-between",
    backgroundColor: WHITE,
  },
  mainCenteredContainer: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    backgroundColor: WHITE,
    flexGrow: 20,
    alignItems: "stretch",
    paddingHorizontal: 16,
  },
  headerContainer: {
    marginBottom: 8,
  },
  headerText: {
    fontSize: 23,
    fontFamily: "extraBold800",
    fontStyle: "normal",
    lineHeight: 29,
    color: PRIMARY_TEXT,
  },
  inputContainer: {
    marginTop: 16,
  },
  loginFailedContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  loginFailed: {
    marginTop: 5,
  },
  buttonContainer: {
    marginTop: 24,
  },
  forgottenPasswordContainer: {
    marginTop: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  forgottenPasswordLabel: {
    fontSize: 14,
    fontFamily: "bold700",
    fontStyle: "normal",
    lineHeight: 18,
    color: RED,
  },
  registerContainer: {
    flex: 1,
    alignItems: "center",
    marginBottom: 24,
    justifyContent: "flex-end",
  },
  noAccountText: {
    fontSize: 14,
    fontFamily: "regular400",
    fontStyle: "normal",
    lineHeight: 18,
    color: PRIMARY_TEXT,
  },
  registerText: {
    fontSize: 14,
    fontFamily: "bold700",
    fontStyle: "normal",
    lineHeight: 18,
    color: RED,
  },
});

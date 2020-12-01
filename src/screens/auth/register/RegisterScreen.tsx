import React, { useCallback, useState } from "react";
import { StatusBar, StyleSheet, Text, View } from "react-native";

import { StackParamList } from "../../../navigations/AuthNavigator";
import { StackNavigationProp } from "@react-navigation/stack";
import { isValueEmpty } from "../../../services/validation/Validation";
import { TermsAccepted } from "./RegisterInputTypes";
import { translate } from "../../../services/translation/Translate";
import { useDispatch } from "react-redux";
import { registerUser } from "../../../store/actions/auth/auth";
import { FilledButton } from "../../../components/ui/FilledButton";
import {
  EmailInput,
  EmailInputValue,
} from "../../../components/auth/EmailInput";
import {
  PasswordInput,
  PasswordInputValue,
} from "../../../components/auth/PasswordInput";
import { NameInput, NameInputValue } from "../../../components/auth/NameInput";
import {
  BLUE,
  INDICATOR,
  PRIMARY_TEXT,
  RED,
  RED_ERROR,
  WHITE,
} from "../../../constants/colors";
import { CreateUserDto } from "../../../transport/dtos/CreateUserDto";
import { CheckBox } from "react-native-elements";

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
  const termsNeedToBeChecked: string = translate(
    "translation:auth:inputErrors:termsNeedToBeChecked"
  );
  const header = translate("translation:register:header");
  const alreadyRegistered = translate("translation:register:alreadyRegistered");
  const login = translate("translation:register:login");
  const passwordInputHeader = translate("translation:auth:password");
  const passwordInputPlaceholder = translate(
    "translation:auth:passwordPlaceholder"
  );

  const dispatch = useDispatch();
  const [name, setName] = useState<NameInputValue>({
    value: "",
    isValid: true,
  });
  const [email, setEmail] = useState<EmailInputValue>({
    value: "",
    isValid: true,
    hasEditingEnded: false,
  });
  const [password, setPassword] = useState<PasswordInputValue>({
    value: "",
    isValid: true,
  });
  const [termsAccepted, setTermsAccepted] = useState<TermsAccepted>({
    value: false,
    correct: true,
    errorMessage: "",
  });

  const register = useCallback(
    async (registrationData: CreateUserDto) => {
      await dispatch(registerUser(registrationData));
    },
    [dispatch]
  );

  function checkTermsAccepted() {
    if (termsAccepted.value) {
      setTermsAccepted({
        ...termsAccepted,
        correct: true,
      });
    } else {
      setTermsAccepted({
        ...termsAccepted,
        correct: false,
        errorMessage: termsNeedToBeChecked,
      });
    }
  }

  const onRegisterButtonPressHandler = () => {
    checkTermsAccepted();
    let isEmailFilled = !isValueEmpty(email.value);
    let isPasswordFilled = !isValueEmpty(password.value);
    let isNameFilled = !isValueEmpty(name.value);

    if (
      email.isValid &&
      isEmailFilled &&
      name.isValid &&
      isNameFilled &&
      password.isValid &&
      isPasswordFilled &&
      termsAccepted.correct &&
      termsAccepted.value
    ) {
      register({
        firstLastName: name.value,
        email: email.value,
        password: password.value,
      });
      props.navigation.navigate("Login");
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
      if (!isNameFilled) {
        setName({
          ...name,
          isValid: false,
        });
      }
    }
  };

  function onLoginPressHandler() {
    setPassword({ isValid: true, value: "" });
    setEmail({ isValid: true, value: "" });
    setName({ isValid: true, value: "" });
    setTermsAccepted({
      correct: true,
      value: false,
      errorMessage: "",
    });
    props.navigation.navigate("Login");
  }

  return (
    <View style={styles.separatorContainer}>
      <View style={styles.mainCenteredContainer}>
        <View>
          <View style={styles.headerContainer}>
            <Text style={styles.registerLabel}>{header}</Text>
          </View>

          <View style={styles.formContainer}>
            <NameInput
              input={name}
              onChangeText={(value) => {
                setName(value);
              }}
              validate={true}
            />
          </View>

          <View style={styles.formContainer}>
            <EmailInput
              input={email}
              onChangeText={(value) => {
                setEmail(value);
              }}
              validate={true}
            />
          </View>

          <View style={styles.formContainer}>
            <PasswordInput
              input={password}
              validate={true}
              onChangeText={(value) => {
                setPassword(value);
              }}
              inputHeader={passwordInputHeader}
              inputPlaceholder={passwordInputPlaceholder}
            />
          </View>
          <CheckBox
            uncheckedColor={termsAccepted.correct ? INDICATOR : RED_ERROR}
            textStyle={styles.termsCheckboxText}
            containerStyle={styles.termsCheckBoxContainer}
            title={translate("translation:register:terms")}
            iconType={"material"}
            checkedIcon={"check-box"}
            uncheckedIcon={"check-box-outline-blank"}
            checkedColor={BLUE}
            size={28}
            checked={termsAccepted.value}
            onPress={() =>
              setTermsAccepted({
                ...termsAccepted,
                value: !termsAccepted.value,
                correct: !termsAccepted.value,
              })
            }
          />
          {termsAccepted.correct ? undefined : (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{termsNeedToBeChecked}</Text>
            </View>
          )}

          <View style={styles.buttonContainer}>
            <FilledButton
              title={header}
              onPress={onRegisterButtonPressHandler}
            />
          </View>
        </View>
      </View>
      <View style={styles.loginContainer}>
        <Text>
          <Text style={styles.haveAccountText}>{alreadyRegistered}</Text>
          <Text> </Text>
          <Text style={styles.loginText} onPress={() => onLoginPressHandler()}>
            {login}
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
  registerLabel: {
    fontSize: 23,
    fontFamily: "extraBold800",
    fontWeight: "normal",
    lineHeight: 29,
    color: PRIMARY_TEXT,
  },
  formContainer: {
    marginTop: 16,
  },
  termsCheckboxText: {
    fontSize: 14,
    fontFamily: "regular400",
    fontStyle: "normal",
    fontWeight: "normal",
    lineHeight: 18,
    color: PRIMARY_TEXT,
  },
  termsCheckBoxContainer: {
    backgroundColor: WHITE,
    marginTop: 16,
    borderColor: WHITE,
    marginLeft: 0,
    padding: 0,
  },
  buttonContainer: {
    marginTop: 24,
  },
  haveAccountText: {
    fontSize: 14,
    fontFamily: "regular400",
    fontStyle: "normal",
    lineHeight: 18,
    color: PRIMARY_TEXT,
  },
  loginContainer: {
    flex: 1,
    alignItems: "center",
    marginBottom: 24,
    justifyContent: "flex-end",
  },
  loginText: {
    fontSize: 14,
    fontFamily: "bold700",
    fontStyle: "normal",
    lineHeight: 18,
    color: RED,
  },
  errorContainer: {
    marginTop: 12,
  },
  errorText: {
    fontFamily: "semiBold600",
    color: RED_ERROR,
    fontSize: 13,
    lineHeight: 16,
  },
});

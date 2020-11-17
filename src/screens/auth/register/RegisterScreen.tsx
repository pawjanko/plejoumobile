import React, { useCallback, useState } from "react";
import { StatusBar, View } from "react-native";
import {
  CheckBox,
  StyleService,
  Text,
  useStyleSheet,
} from "@ui-kitten/components";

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
} from "../../../components/auth/PasswrodInput";
import { NameInput, NameInputValue } from "../../../components/auth/NameInput";
import { PRIMARY_TEXT, RED, RED_ERROR, WHITE } from "../../../constants/colors";
import { CreateUserDto } from "../../../transport/dtos/CreateUserDto";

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

  const dispatch = useDispatch();
  const [name, setName] = useState<NameInputValue>({
    value: "",
    isValid: true,
  });
  const [email, setEmail] = useState<EmailInputValue>({
    value: "",
    isValid: true,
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

  const styles = useStyleSheet(themedStyles);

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

    if (
      email.isValid &&
      isEmailFilled &&
      name.isValid &&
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
            <Text style={styles.registerLabel}>
              {translate("translation:register:header")}
            </Text>
          </View>

          <View style={styles.formContainer}>
            <NameInput
              input={name}
              onChangeText={(value) => {
                setName(value);
              }}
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
            />
          </View>

          <CheckBox
            style={styles.termsCheckBox}
            checked={termsAccepted.value}
            status={termsAccepted.correct ? undefined : "danger"}
            onChange={(checked: boolean) =>
              setTermsAccepted({
                ...termsAccepted,
                correct: checked,
                value: checked,
              })
            }
          >
            {translate("translation:register:terms")}
          </CheckBox>
          {termsAccepted.correct ? undefined : (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{termsAccepted.errorMessage}</Text>
            </View>
          )}
          <View style={styles.buttonContainer}>
            <FilledButton
              title={translate("translation:register:header")}
              onPress={onRegisterButtonPressHandler}
            />
          </View>
        </View>
      </View>
      <View style={styles.loginContainer}>
        <Text>
          <Text style={styles.haveAccountText}>
            {translate("translation:register:alreadyRegistered")}
          </Text>
          <Text> </Text>
          <Text style={styles.loginText} onPress={() => onLoginPressHandler()}>
            {translate("translation:register:login")}
          </Text>
        </Text>
      </View>
    </View>
  );
};

const themedStyles = StyleService.create({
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
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "bold",
    lineHeight: 29,
    color: PRIMARY_TEXT,
  },
  formContainer: {
    marginTop: 16,
  },
  termsCheckBox: {
    marginTop: 24,
    fontSize: 14,
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "normal",
    lineHeight: 18,
    color: PRIMARY_TEXT,
  },
  buttonContainer: {
    marginTop: 24,
  },
  haveAccountText: {
    fontSize: 14,
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "500",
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
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "bold",
    lineHeight: 18,
    color: RED,
  },
  errorContainer: {
    marginTop: 12,
  },
  errorText: {
    fontFamily: "Muli",
    color: RED_ERROR,
    fontSize: 13,
    lineHeight: 16,
    fontWeight: "900",
  },
});

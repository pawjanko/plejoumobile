import React, { useCallback, useState } from "react";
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
import { keyboardAvoidingViewDefaultProps } from "../../../components/ui/KeyboardAvoidingView";

import { StackParamList } from "../../../navigations/AuthNavigator";
import { StackNavigationProp } from "@react-navigation/stack";
import {
  isValueEmpty,
  validateEmail,
  validateName,
  validatePassword,
  validateTermsAccepted,
} from "../../../services/validation/Validation";
import { EMPTY_MESSAGE } from "../../../services/validation/ValidationMessages";
import { Email, Name, Password, TermsAccepted } from "./RegisterInputTypes";
import { translate } from "../../../services/translation/Translate";
import { useDispatch } from "react-redux";
import { registerUser } from "../../../store/actions/auth/auth";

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
  const dispatch = useDispatch();
  const [name, setName] = useState<Name>({
    value: "",
    correct: true,
    errorMessage: EMPTY_MESSAGE,
  });
  const [email, setEmail] = useState<Email>({
    value: "",
    correct: true,
    errorMessage: EMPTY_MESSAGE,
  });
  const [password, setPassword] = useState<Password>({
    value: "",
    correct: true,
    errorMessage: EMPTY_MESSAGE,
  });
  const [termsAccepted, setTermsAccepted] = useState<TermsAccepted>({
    value: false,
    correct: true,
    errorMessage: EMPTY_MESSAGE,
  });

  const styles = useStyleSheet(themedStyles);

  const register = useCallback(
    async (registrationData: CreateUserDto) => {
      await dispatch(registerUser(registrationData));
    },
    [dispatch]
  );

  function checkEmail(email: Email) {
    try {
      validateEmail(email.value);
      setEmail({
        ...email,
        correct: true,
      });
    } catch (err) {
      setEmail({
        ...email,
        correct: false,
        errorMessage: err.errorMessage,
      });
    }
  }

  function checkName(name: Name) {
    try {
      validateName(name.value);
      setName({
        ...name,
        correct: true,
      });
    } catch (err) {
      setName({
        ...name,
        correct: false,
        errorMessage: err.errorMessage,
      });
    }
  }

  function checkPassword(password: Password) {
    try {
      validatePassword(password.value);
      setPassword({
        ...password,
        correct: true,
      });
    } catch (err) {
      setPassword({
        ...password,
        correct: false,
        errorMessage: err.errorMessage,
      });
    }
  }

  function checkTermsAccepted(termsAccepted: TermsAccepted) {
    try {
      validateTermsAccepted(termsAccepted.value);
      setTermsAccepted({
        ...termsAccepted,
        correct: true,
      });
    } catch (err) {
      setTermsAccepted({
        ...termsAccepted,
        correct: false,
        errorMessage: err.errorMessage,
      });
    }
  }

  const onRegisterButtonPressHandler = () => {
    checkEmail(email);
    checkName(name);
    checkPassword(password);
    checkTermsAccepted(termsAccepted);

    if (
      email.correct &&
      !isValueEmpty(email.value) &&
      name.correct &&
      !isValueEmpty(name.value) &&
      password.correct &&
      !isValueEmpty(password.value) &&
      termsAccepted.correct &&
      termsAccepted.value
    ) {
      register({
        firstLastName: name.value,
        email: email.value,
        password: password.value,
      });
      props.navigation.navigate("Login");
    }
  };

  function onLoginPressHandler() {
    props.navigation.navigate("Login");
  }

  return (
    <KeyboardAwareScrollView {...keyboardAvoidingViewDefaultProps}>
      <View style={styles.brandContainer}>
        <Text category="h5">Ligazo</Text>
      </View>
      <View style={styles.registerLabelContainer}>
        <Text category="h2">{translate("translation:register:header")}</Text>
      </View>
      <View style={styles.formsContainer}>
        <Input
          label={translate("translation:register:firstLastName")}
          placeholder={translate("translation:register:namePlaceholder")}
          value={name.value}
          caption={name.correct ? undefined : name.errorMessage}
          status={name.correct ? undefined : "danger"}
          onChangeText={(text) =>
            setName({ ...name, correct: true, value: text })
          }
          onEndEditing={() => checkName(name)}
        />
        <Input
          label={translate("translation:auth:mail")}
          placeholder={translate("translation:auth:mailPlaceholder")}
          style={styles.formInput}
          value={email.value}
          caption={email.correct ? undefined : email.errorMessage}
          status={email.correct ? undefined : "danger"}
          onChangeText={(text: string) =>
            setEmail({ ...email, correct: true, value: text.trim() })
          }
          onEndEditing={() => checkEmail(email)}
        />
        <Input
          label={translate("translation:auth:password")}
          placeholder={translate("translation:auth:passwordPlaceholder")}
          style={styles.formInput}
          secureTextEntry={true}
          value={password.value}
          caption={password.correct ? undefined : password.errorMessage}
          status={password.correct ? undefined : "danger"}
          onChangeText={(text) =>
            setPassword({ ...password, correct: true, value: text })
          }
          onEndEditing={() => checkPassword(password)}
        />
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
          <Text
            style={styles.termsValidationError}
            category="p2"
            status="danger"
          >
            {termsAccepted.errorMessage}
          </Text>
        )}
      </View>
      <Button
        style={styles.registerButton}
        size="medium"
        onPress={onRegisterButtonPressHandler}
      >
        {translate("translation:register:header")}
      </Button>
      <View style={styles.loginContainer}>
        <Text>
          <Text>{translate("translation:register:alreadyRegisterd")}</Text>
          <Text style={styles.boldText} onPress={() => onLoginPressHandler()}>
            {translate("translation:register:login")}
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
  termsValidationError: {
    marginTop: 5,
  },
  loginContainer: {
    flex: 1,
    alignItems: "center",
    marginBottom: 30,
    justifyContent: "flex-end",
  },
});

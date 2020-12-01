import React, { useEffect, useState } from "react";
import { StatusBar, StyleSheet, Text, View } from "react-native";
import { translate } from "../../../services/translation/Translate";
import { useDispatch, useSelector } from "react-redux";
import { FilledButton } from "../../../components/ui/FilledButton";
import { PRIMARY_TEXT, RED, RED_ERROR, WHITE } from "../../../constants/colors";
import {
  PasswordInput,
  PasswordInputValue,
} from "../../../components/auth/PasswordInput";
import { ChangePasswordDto } from "../../../transport/dtos/ChangePasswordDto";
import { RootState } from "../../../store/store";
import { isValueEmpty } from "../../../services/validation/Validation";
import { setNewPassword } from "../../../store/actions/auth/auth";
import { StackNavigationProp } from "@react-navigation/stack";
import { UserStackParamList } from "../../../navigations/UserNavigator";

type ChangePasswordNavigationProps = StackNavigationProp<
  UserStackParamList,
  "ChangePassword"
>;

type Props = {
  navigation: ChangePasswordNavigationProps;
};

export const ChangePasswordScreen = ({ navigation }: Props) => {
  const header = translate("translation:changePassword:header");
  const newPasswordHeader = translate("translation:changePassword:newPassword");
  const repeatNewPasswordHeader = translate(
    "translation:changePassword:repeatNewPassword"
  );
  const saveChanges = translate("translation:changePassword:saveChanges");
  const newPasswordPlaceholder = translate(
    "translation:changePassword:newPasswordPlaceholder"
  );
  const repeatNewPasswordPlaceholder = translate(
    "translation:changePassword:repeatNewPasswordPlaceholder"
  );
  const differentInputs = translate(
    "translation:changePassword:inputErrors:differentInputs"
  );
  const inputsAreEmpty = translate(
    "translation:changePassword:inputErrors:inputsAreEmpty"
  );
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.user);

  const [password, setPassword] = useState<PasswordInputValue>({
    value: "",
    isValid: true,
  });
  const [renewedPassword, setRenewedPassword] = useState<PasswordInputValue>({
    value: "",
    isValid: true,
  });
  const [inputAreIdentical, setInputsAreIdentical] = useState<boolean>(true);
  const [areInputsFilled, setAreInputsFilled] = useState<boolean>(true);

  useEffect(() => {
    setInputsAreIdentical(true);
    setAreInputsFilled(true);
  }, [password.value, renewedPassword.value]);

  const onResetPasswordHandler = async () => {
    if (isValueEmpty(password.value) && isValueEmpty(renewedPassword.value)) {
      setAreInputsFilled(false);
    } else if (password.value !== renewedPassword.value) {
      setInputsAreIdentical(false);
    } else if (
      password.isValid &&
      renewedPassword.isValid &&
      inputAreIdentical
    ) {
      const dto: ChangePasswordDto = {
        email: user.email,
        password: password.value,
      };
      await dispatch(setNewPassword(dto));
      navigation.goBack();
    }
  };

  return (
    <View style={styles.separatorContainer}>
      <View style={styles.mainCenteredContainer}>
        <View>
          <View style={styles.headerContainer}>
            <Text style={styles.headerText}>{header}</Text>
          </View>

          <View style={styles.passwordInputContainer}>
            <PasswordInput
              input={password}
              onChangeText={(value) => {
                setPassword(value);
              }}
              validate={true}
              inputHeader={newPasswordHeader}
              inputPlaceholder={newPasswordPlaceholder}
            />
          </View>
          <View style={styles.passwordInputContainer}>
            <PasswordInput
              input={renewedPassword}
              onChangeText={(value) => {
                setRenewedPassword(value);
              }}
              validate={true}
              inputHeader={repeatNewPasswordHeader}
              inputPlaceholder={repeatNewPasswordPlaceholder}
            />
          </View>
          {!inputAreIdentical && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{differentInputs}</Text>
            </View>
          )}
          {!areInputsFilled && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{inputsAreEmpty}</Text>
            </View>
          )}

          <View style={styles.buttonContainer}>
            <FilledButton
              title={saveChanges}
              onPress={onResetPasswordHandler}
            />
          </View>
        </View>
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
  passwordInputContainer: {
    marginTop: 16,
  },
  buttonContainer: {
    marginTop: 24,
  },
  forgottenPasswordContainer: {
    marginTop: 24,
    flex: 1,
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

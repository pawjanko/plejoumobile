import { StackNavigationProp } from "@react-navigation/stack";
import React, { useState } from "react";
import { StatusBar, StyleSheet, Text, View } from "react-native";
import { useDispatch } from "react-redux";
import {
  EmailInput,
  EmailInputValue,
} from "../../../components/auth/EmailInput";
import { FilledButton } from "../../../components/ui/FilledButton";
import { PRIMARY_TEXT, RED, WHITE } from "../../../constants/colors";
import { StackParamList } from "../../../navigations/AuthNavigator";
import { translate } from "../../../services/translation/Translate";
import { forgotPassword } from "../../../store/actions/auth/auth";
import { isValueEmpty } from "../../../services/validation/Validation";
import { PasswordChangeLinkRequestDto } from "../../../transport/dtos/PasswordChangeLinkRequestDto";

type ForgotPasswordScreenNavigationProp = StackNavigationProp<
  StackParamList,
  "ForgotPassword"
>;

type ForgotPasswordScreenProps = {
  navigation: ForgotPasswordScreenNavigationProp;
};

export const ForgotPasswordScreen = ({
  navigation,
}: ForgotPasswordScreenProps) => {
  const forgotPasswordHeader = translate("translation:forgotPassword:header");
  const resetPassword = translate("translation:forgotPassword:resetPassword");
  const information = translate("translation:forgotPassword:information");

  const dispatch = useDispatch();
  const [email, setEmail] = useState<EmailInputValue>({
    value: "",
    isValid: true,
  });

  const onResetPasswordHandler = async () => {
    let isEmailFilled = !isValueEmpty(email.value);
    if (email.isValid && isEmailFilled) {
      const dto: PasswordChangeLinkRequestDto = { email: email.value };
      await dispatch(forgotPassword(dto));
      navigation.goBack();
    } else {
      if (!isEmailFilled) {
        setEmail({
          ...email,
          isValid: false,
        });
      }
    }
  };

  return (
    <View style={styles.separatorContainer}>
      <View style={styles.mainCenteredContainer}>
        <View>
          <View style={styles.headerContainer}>
            <Text style={styles.headerText}>{forgotPasswordHeader}</Text>
          </View>
          <View style={styles.informationContainer}>
            <Text style={styles.informationText}>{information}</Text>
          </View>
          <View style={styles.mailInputContainer}>
            <EmailInput
              input={email}
              onChangeText={(value) => {
                setEmail(value);
              }}
              validate={true}
            />
          </View>
          <View style={styles.buttonContainer}>
            <FilledButton
              title={resetPassword}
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
  informationContainer: {
    marginTop: 16,
  },
  mailInputContainer: {
    marginTop: 24,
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
  informationText: {
    fontFamily: "regular400",
    fontSize: 14,
    color: PRIMARY_TEXT,
    lineHeight: 20,
  },
});

import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { INDICATOR, PRIMARY_TEXT, RED, WHITE } from "../../../constants/colors";
import {
  EmailInput,
  EmailInputValue,
} from "../../../components/auth/EmailInput";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../store/store";
import { translate } from "../../../services/translation/Translate";
import { UnfilledButton } from "../../../components/ui/UnfilledButton";
import { ModifyUserDto } from "../../../transport/dtos/ModifyUserDto";
import { changeUser } from "../../../store/actions/user/user";
import { logout } from "../../../store/actions/auth/auth";
import { StackNavigationProp } from "@react-navigation/stack";
import { UserStackParamList } from "../../../navigations/UserNavigator";

type SettingsNavigationProps = StackNavigationProp<
  UserStackParamList,
  "Settings"
>;

type Props = {
  navigation: SettingsNavigationProps;
};

export const SettingsScreen = ({ navigation }: Props) => {
  const settings = translate("translation:settings:settings");
  const general = translate("translation:settings:general");
  const resetPassword = translate("translation:settings:resetPassword");
  const logoutTitle = translate("translation:settings:logout");

  const { user } = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();
  const [email, setEmail] = useState<EmailInputValue>({
    value: user.email,
    isValid: true,
    hasEditingEnded: false,
  });

  useEffect(() => {
    if (email.hasEditingEnded) {
      const areDescriptionsDifferent = user.email.trim() !== email.value.trim();
      if (email.isValid && areDescriptionsDifferent) {
        const modifiedData: ModifyUserDto = {
          description: user.description,
          email: email.value,
        };
        dispatch(changeUser(user.id, modifiedData));
      }
    }
  }, [email.hasEditingEnded]);

  const logoutHandler = () => {
    dispatch(logout());
  };

  return (
    <View style={styles.screen}>
      <View>
        <Text style={styles.header}>{settings}</Text>
      </View>
      <View style={styles.generalContainer}>
        <Text style={styles.generalText}>{general}</Text>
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
      <View style={styles.resetPasswordContainer}>
        <Text
          style={styles.resetPasswordLabel}
          onPress={() => {
            navigation.navigate("ChangePassword");
          }}
        >
          {resetPassword}
        </Text>
      </View>
      <View style={styles.border} />
      <View style={styles.logoutButtonContainer}>
        <UnfilledButton title={logoutTitle} onPress={logoutHandler} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    backgroundColor: WHITE,
    height: "100%",
    width: "100%",
    paddingHorizontal: 16,
    flex: 1,
    flexDirection: "column",
  },
  header: {
    fontFamily: "extraBold800",
    fontStyle: "normal",
    fontSize: 23,
    lineHeight: 29,
    color: PRIMARY_TEXT,
  },
  generalContainer: {
    marginTop: 24,
  },
  generalText: {
    fontFamily: "extraBold800",
    fontStyle: "normal",
    fontSize: 16,
    lineHeight: 20,
    color: PRIMARY_TEXT,
  },
  mailInputContainer: {
    marginTop: 16,
  },
  resetPasswordContainer: {
    marginTop: 16,
  },
  resetPasswordLabel: {
    fontSize: 14,
    fontFamily: "bold700",
    fontStyle: "normal",
    lineHeight: 18,
    color: RED,
  },
  border: {
    marginTop: 24,
    borderBottomWidth: 1,
    borderStyle: "solid",
    borderBottomColor: INDICATOR,
  },
  logoutButtonContainer: {
    marginTop: 24,
    width: "50%",
  },
});

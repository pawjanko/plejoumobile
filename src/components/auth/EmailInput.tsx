import React from "react";
import { Input } from "../ui/Input";
import { translate } from "../../services/translation/Translate";
import { View } from "react-native";

export type EmailInputValue = {
  value: string;
  isValid: boolean;
  hasEditingEnded: boolean;
};

type Props = {
  input: EmailInputValue;
  validate: boolean;
  onChangeText: (value: EmailInputValue) => void;
};

export const EmailInput = (props: Props) => {
  const wrongEmail = translate("translation:auth:inputErrors:wrongEmail");

  const isEmailValid = (email: string): boolean => {
    let emailRegex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return emailRegex.test(email);
  };

  return (
    <View>
      <Input
        label={translate("translation:auth:mail")}
        placeholder={translate("translation:auth:mailPlaceholder")}
        value={props.input.value}
        errorCaption={
          props.validate && !props.input.isValid ? wrongEmail : null
        }
        onChangeText={(value) => {
          props.onChangeText({
            value: value,
            isValid: true,
            hasEditingEnded: false,
          });
        }}
        onEndEditing={() => {
          props.onChangeText({
            value: props.input.value,
            isValid: isEmailValid(props.input.value),
            hasEditingEnded: true,
          });
        }}
        shouldBeMasked={false}
      />
    </View>
  );
};

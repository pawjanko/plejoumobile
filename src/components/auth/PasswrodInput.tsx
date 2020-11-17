import React from "react";
import { Input } from "../ui/Input";
import { translate } from "../../services/translation/Translate";
import { View } from "react-native";
import { isValueEmpty } from "../../services/validation/Validation";

export type PasswordInputValue = {
  value: string;
  isValid: boolean;
};

type Props = {
  input: PasswordInputValue;
  validate: boolean;
  onChangeText: (value: PasswordInputValue) => void;
};

type ValidationResult = {
  valid: boolean;
  message: string | null;
};

export const PasswordInput = (props: Props) => {
  const emptyField: string = translate(
    "translation:auth:inputErrors:emptyField"
  );
  const fieldTooShort: string = translate(
    "translation:auth:inputErrors:fieldTooShort"
  );
  const fieldTooLong: string = translate(
    "translation:auth:inputErrors:fieldTooLong"
  );

  function validate(password: string): ValidationResult {
    if (isValueEmpty(password)) {
      return { valid: false, message: emptyField };
    } else if (password.length < 8) {
      return { valid: false, message: fieldTooShort };
    } else if (password.length > 20) {
      return { valid: false, message: fieldTooLong };
    }

    return { valid: true, message: null };
  }
  return (
    <View>
      <Input
        label={translate("translation:auth:password")}
        placeholder={translate("translation:auth:passwordPlaceholder")}
        value={props.input.value}
        errorCaption={
          props.validate && !props.input.isValid
            ? validate(props.input.value).message
            : null
        }
        onChangeText={(value) => {
          props.onChangeText({
            value: value,
            isValid: true,
          });
        }}
        onEndEditing={() => {
          props.onChangeText({
            value: props.input.value,
            isValid: validate(props.input.value).valid,
          });
        }}
        shouldBeMasked={true}
      />
    </View>
  );
};

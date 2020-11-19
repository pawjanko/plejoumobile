import React from "react";
import { Input } from "../ui/Input";
import { translate } from "../../services/translation/Translate";
import { View } from "react-native";
import { isValueEmpty } from "../../services/validation/Validation";

export type NameInputValue = {
  value: string;
  isValid: boolean;
};

type Props = {
  input: NameInputValue;
  validate: boolean;
  onChangeText: (value: NameInputValue) => void;
};

type ValidationResult = {
  valid: boolean;
  message: string | null;
};

export const NameInput = (props: Props) => {
  const emptyField: string = translate(
    "translation:auth:inputErrors:emptyField"
  );
  const fieldTooShort: string = translate(
    "translation:auth:inputErrors:fieldTooShort"
  );
  const fieldTooLong: string = translate(
    "translation:auth:inputErrors:fieldTooLong"
  );

  // TODO what with #!@#$%^ + whitespaces combinations ;)
  function validate(name: string): ValidationResult {
    if (isValueEmpty(name)) {
      return { valid: false, message: emptyField };
    } else if (name.length < 4) {
      return { valid: false, message: fieldTooShort };
    } else if (name.length > 20) {
      return { valid: false, message: fieldTooLong };
    }

    return { valid: true, message: null };
  }

  return (
    <View>
      <Input
        label={translate("translation:register:firstLastName")}
        placeholder={translate("translation:register:namePlaceholder")}
        value={props.input.value}
        errorCaption={
          !props.input.isValid ? validate(props.input.value).message : null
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
        shouldBeMasked={false}
      />
    </View>
  );
};

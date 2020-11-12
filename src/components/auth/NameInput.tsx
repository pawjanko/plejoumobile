import React from "react";
import { Input } from "../ui/Input";
import { translate } from "../../services/translation/Translate";
import {
  EMPTY_FIELD,
  FIELD_TOO_LONG,
  FIELD_TOO_SHORT,
} from "../../services/validation/ValidationMessages";
import { View } from "react-native";
import { isValueEmpty } from "../../services/validation/Validation";

export type NameInputValue = {
  value: string;
  isValid: boolean;
};

type Props = {
  input: NameInputValue;
  onChangeText: (value: NameInputValue) => void;
};

type ValidationResult = {
  valid: boolean;
  message: string | null;
};

export const NameInput = (props: Props) => {
  // TODO what with #!@#$%^ + whitespaces combinations ;)
  function validate(name: string): ValidationResult {
    if (isValueEmpty(name)) {
      return { valid: false, message: EMPTY_FIELD };
    } else if (name.length < 4) {
      return { valid: false, message: FIELD_TOO_SHORT };
    } else if (name.length > 20) {
      return { valid: false, message: FIELD_TOO_LONG };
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

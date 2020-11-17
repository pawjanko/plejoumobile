import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import {
  INDICATOR,
  PRIMARY_TEXT,
  RED_ERROR,
  SECONDARY_TEXT,
  TEXT_PLACEHOLDER,
  WHITE,
} from "../../constants/colors";
import { translate } from "../../services/translation/Translate";

type Props = {
  onChange: (inputValue: string, inputValidity: boolean) => void;
  validityAlert: boolean;
};

export const LocationInput = (props: Props) => {
  const locationName = translate("translation:addEditMatch:locationName");
  const enterLocationName = translate(
    "translation:addEditMatch:enterLocationName"
  );
  const errorMessage = translate(
    "translation:addEditMatch:inputErrors:location"
  );

  const [inputValue, setInputValue] = useState<string>("");
  const [isValid, setIsValid] = useState<boolean>(false);
  const [touched, setTouched] = useState<boolean>(false);

  useEffect(() => {
    setTouched(props.validityAlert);
  }, [props.validityAlert]);

  useEffect(() => {
    if (touched) {
      props.onChange(inputValue, isValid);
    }
  }, [touched, inputValue]);

  const textChangedHandler = (textInput: string) => {
    let isValid = true;
    if (
      textInput.trim().length === 0 ||
      +textInput.length < 3 ||
      +textInput.length > 30
    ) {
      isValid = false;
    }
    setIsValid(isValid);
    setInputValue(textInput);
  };

  const lostFocusHandler = () => {
    setTouched(true);
  };

  return (
    <View style={styles.descriptionContainer}>
      <View>
        <Text style={styles.descriptionText}>{locationName}</Text>
      </View>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputValue}
          onChangeText={textChangedHandler}
          onBlur={lostFocusHandler}
          placeholder={enterLocationName}
          placeholderTextColor={TEXT_PLACEHOLDER}
        />
      </View>
      {!isValid && touched && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{errorMessage}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  descriptionContainer: {
    marginTop: 16,
    width: "100%",
  },
  descriptionText: {
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "600",
    lineHeight: 16,
    fontSize: 13,
    color: SECONDARY_TEXT,
  },
  inputContainer: {
    flexDirection: "row",
    height: 42,
    borderRadius: 10,
    borderColor: INDICATOR,
    borderStyle: "solid",
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: WHITE,
    marginTop: 4,
  },
  input: {
    flex: 1,
    marginLeft: 16,
    marginRight: 16,
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "normal",
    fontSize: 14,
    lineHeight: 18,
    color: PRIMARY_TEXT,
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

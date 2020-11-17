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
};

export const DescriptionInput = (props: Props) => {
  const matchDescriptionHeader = translate(
    "translation:addEditMatch:matchDescription"
  );
  const enterMatchDescription = translate(
    "translation:addEditMatch:enterMatchDescription"
  );
  const errorMessage = translate(
    "translation:addEditMatch:inputErrors:description"
  );

  const [inputValue, setInputValue] = useState<string>("");
  const [isValid, setIsValid] = useState<boolean>(true);
  const [touched, setTouched] = useState<boolean>(false);

  useEffect(() => {
    props.onChange(inputValue, isValid);
  }, [inputValue]);

  const textChangedHandler = (textInput: string) => {
    let isValid = true;
    if (!textInput || textInput.length > 100) {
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
        <Text style={styles.descriptionText}>{matchDescriptionHeader}</Text>
      </View>
      <View style={styles.inputContainer}>
        <TextInput
          multiline={true}
          style={styles.input}
          value={inputValue}
          onChangeText={textChangedHandler}
          onBlur={lostFocusHandler}
          placeholder={enterMatchDescription}
          placeholderTextColor={TEXT_PLACEHOLDER}
          textAlignVertical={"top"}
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
    height: 84,
    borderRadius: 10,
    borderColor: INDICATOR,
    borderStyle: "solid",
    borderWidth: 1,
    alignItems: "baseline",
    justifyContent: "flex-start",
    backgroundColor: WHITE,
    marginTop: 4,
  },
  input: {
    flex: 1,
    marginLeft: 16,
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "normal",
    fontSize: 14,
    lineHeight: 18,
    color: PRIMARY_TEXT,
    marginTop: 12,
    marginRight: 16,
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

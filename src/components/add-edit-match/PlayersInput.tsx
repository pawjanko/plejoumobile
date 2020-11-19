import React, { useEffect, useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";
import {
  INDICATOR,
  PRIMARY_TEXT,
  TEXT_PLACEHOLDER,
  WHITE,
} from "../../constants/colors";

type Props = {
  onChange: (
    inputValue: string,
    inputValidity: boolean,
    isTouched: boolean
  ) => void;
  placeholder: string;
  validityAlert: boolean;
};

//TODO shouldnt allow values < 1
export const PlayersInput = (props: Props) => {
  const [inputValue, setInputValue] = useState<string>("");
  const [isValid, setIsValid] = useState<boolean>(false);
  const [touched, setTouched] = useState<boolean>(false);

  useEffect(() => {
    setTouched(props.validityAlert);
  }, [props.validityAlert]);

  useEffect(() => {
    props.onChange(inputValue, isValid, touched);
  }, [inputValue, isValid, touched]);

  const textChangedHandler = (textInput: string) => {
    if (textInput.trim().length === 0) {
      setTouched(true);
      setIsValid(false);
      setInputValue(textInput);
    } else {
      setTouched(true);
      setIsValid(true);
      setInputValue(textInput);
    }
  };

  const lostFocusHandler = () => {
    setTouched(true);
  };

  return (
    <View style={styles.localizationContainer}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputValue}
          onChangeText={textChangedHandler}
          onBlur={lostFocusHandler}
          placeholder={props.placeholder}
          placeholderTextColor={TEXT_PLACEHOLDER}
          keyboardType={"decimal-pad"}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  localizationContainer: {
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
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  input: {
    fontFamily: "regular400",
    fontStyle: "normal",
    fontSize: 14,
    lineHeight: 18,
    color: PRIMARY_TEXT,
    flex: 1,
    marginLeft: 16,
    marginRight: 16,
  },
});

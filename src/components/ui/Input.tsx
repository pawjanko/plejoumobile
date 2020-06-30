import React from "react";
import { StyleSheet, TextInput } from "react-native";

type Props = {
  inputValue: any;
  onChangeText: (arg: string) => void;
};

//TODO fix problem with keyboard
export const Input = (props: Props) => {
  return (
    <TextInput
      style={styles.input}
      value={props.inputValue}
      onChangeText={props.onChangeText}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    width: "90%",
  },
});

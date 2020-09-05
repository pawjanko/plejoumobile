import React from "react";
import { StyleSheet, TextInput } from "react-native";

type Props = {
  inputValue: any;
  onChangeText: (arg: string) => void;
  placeholder: string;
};

//TODO fix problem with keyboard
export const AddressInput = (props: Props) => {
  return (
    <TextInput
      style={styles.input}
      value={props.inputValue}
      onChangeText={props.onChangeText}
      placeholder={props.placeholder}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    width: "90%",
  },
});
